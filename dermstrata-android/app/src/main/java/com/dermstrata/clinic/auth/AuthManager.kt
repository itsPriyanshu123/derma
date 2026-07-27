package com.dermstrata.clinic.auth

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.util.Base64
import android.util.Log
import androidx.browser.customtabs.CustomTabsIntent
import com.dermstrata.clinic.BuildConfig
import com.dermstrata.clinic.data.SessionManager
import com.dermstrata.clinic.data.remote.AuthSession
import com.dermstrata.clinic.data.remote.Network
import com.dermstrata.clinic.data.remote.PkceRequest
import java.security.MessageDigest
import java.security.SecureRandom

/**
 * Google sign-in via Supabase's browser OAuth flow using PKCE. Avoids
 * Credential Manager (and its device-account "reauth failed" issues). The auth
 * code is returned as a `?code=` query param — which survives custom-scheme
 * deep links, unlike the implicit flow's URL fragment.
 */
class AuthManager(private val session: SessionManager) {

    /** Opens the Google login page in a Custom Tab. Returns false if not configured. */
    fun startGoogleOAuth(context: Context): Boolean {
        if (!Network.isConfigured) return false

        val verifier = generateVerifier()
        session.pkceVerifier = verifier
        val challenge = codeChallenge(verifier)

        val authorizeUrl = BuildConfig.SUPABASE_URL.trimEnd('/') +
            "/auth/v1/authorize?provider=google" +
            "&redirect_to=" + Uri.encode(REDIRECT_URI) +
            "&code_challenge=" + Uri.encode(challenge) +
            "&code_challenge_method=S256"

        val uri = Uri.parse(authorizeUrl)
        return try {
            CustomTabsIntent.Builder().build().launchUrl(context, uri)
            true
        } catch (e: Exception) {
            try {
                context.startActivity(Intent(Intent.ACTION_VIEW, uri))
                true
            } catch (e2: Exception) {
                Log.e(TAG, "Could not open Google sign-in", e2)
                false
            }
        }
    }

    /** Completes sign-in from the redirect deep link. */
    suspend fun completeOAuth(uri: Uri): Result<String> {
        Log.d(TAG, "OAuth redirect: $uri")
        val authApi = Network.authApi
            ?: return Result.failure(IllegalStateException("Auth not configured"))

        // Surface provider errors if any.
        val error = uri.getQueryParameter("error_description") ?: uri.getQueryParameter("error")
        if (error != null) return Result.failure(IllegalStateException(error))

        // Preferred: PKCE auth code in the query.
        val code = uri.getQueryParameter("code")
        val verifier = session.pkceVerifier
        if (!code.isNullOrBlank() && !verifier.isNullOrBlank()) {
            return try {
                val authSession = authApi.exchangePkce(body = PkceRequest(code, verifier))
                session.pkceVerifier = null
                storeSession(authSession)
                Result.success(displayNameOf(authSession))
            } catch (e: Exception) {
                Log.e(TAG, "PKCE exchange failed", e)
                Result.failure(e)
            }
        }

        // Fallback: implicit tokens in the fragment.
        val fragment = uri.fragment
        if (!fragment.isNullOrBlank()) {
            val params = fragment.split("&").mapNotNull { p ->
                val kv = p.split("=", limit = 2)
                if (kv.size == 2) kv[0] to Uri.decode(kv[1]) else null
            }.toMap()
            val accessToken = params["access_token"]
            if (!accessToken.isNullOrBlank()) {
                return try {
                    val user = authApi.getUser("Bearer $accessToken")
                    val name = (user.userMetadata?.get("full_name")
                        ?: user.userMetadata?.get("name"))?.toString()
                        ?: user.email ?: "there"
                    session.saveAuth(accessToken, params["refresh_token"].orEmpty(), user.id, user.email ?: "", name)
                    Result.success(name)
                } catch (e: Exception) {
                    Log.e(TAG, "Implicit token handling failed", e)
                    Result.failure(e)
                }
            }
        }

        return Result.failure(IllegalStateException("Sign-in failed (no auth code)."))
    }

    fun signOut() = session.clearAuth()

    private fun storeSession(s: AuthSession) {
        val name = displayNameOf(s)
        session.saveAuth(s.accessToken, s.refreshToken, s.user.id, s.user.email ?: "", name)
    }

    private fun displayNameOf(s: AuthSession): String {
        val meta = s.user.userMetadata
        return (meta?.get("full_name") ?: meta?.get("name"))?.toString()
            ?: s.user.email ?: "there"
    }

    private fun generateVerifier(): String {
        val bytes = ByteArray(64)
        SecureRandom().nextBytes(bytes)
        return Base64.encodeToString(bytes, Base64.URL_SAFE or Base64.NO_PADDING or Base64.NO_WRAP)
    }

    private fun codeChallenge(verifier: String): String {
        val digest = MessageDigest.getInstance("SHA-256")
            .digest(verifier.toByteArray(Charsets.US_ASCII))
        return Base64.encodeToString(digest, Base64.URL_SAFE or Base64.NO_PADDING or Base64.NO_WRAP)
    }

    private companion object {
        const val TAG = "DermstrataAuth"
        const val REDIRECT_URI = "dermstrata://auth-callback"
    }
}
