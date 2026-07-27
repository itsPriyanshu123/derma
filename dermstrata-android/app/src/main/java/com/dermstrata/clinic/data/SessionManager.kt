package com.dermstrata.clinic.data

import android.content.Context
import java.util.UUID

/**
 * Persists a stable per-device user session id (and last-used contact details)
 * so a user's assessments can be tied together across app launches.
 */
class SessionManager(context: Context) {

    private val prefs = context.applicationContext
        .getSharedPreferences("dermstrata_session", Context.MODE_PRIVATE)

    /**
     * The effective user id: the Supabase auth id when signed in, otherwise a
     * stable anonymous id generated once and reused for the install's lifetime.
     */
    val userId: String
        get() {
            authUserId?.let { return it }
            val existing = prefs.getString(KEY_USER_ID, null)
            if (existing != null) return existing
            val generated = UUID.randomUUID().toString()
            prefs.edit().putString(KEY_USER_ID, generated).apply()
            return generated
        }

    // ---- Auth (Google via Supabase) ----

    val isSignedIn: Boolean get() = !authUserId.isNullOrBlank()

    val authUserId: String? get() = prefs.getString(KEY_AUTH_USER_ID, null)
    val accessToken: String? get() = prefs.getString(KEY_ACCESS_TOKEN, null)
    val displayName: String get() = prefs.getString(KEY_DISPLAY_NAME, "") ?: ""

    /** PKCE code verifier held between opening the browser and the redirect. */
    var pkceVerifier: String?
        get() = prefs.getString(KEY_PKCE, null)
        set(value) { prefs.edit().putString(KEY_PKCE, value).apply() }

    fun saveAuth(
        accessToken: String,
        refreshToken: String,
        userId: String,
        email: String,
        displayName: String
    ) {
        prefs.edit()
            .putString(KEY_AUTH_USER_ID, userId)
            .putString(KEY_ACCESS_TOKEN, accessToken)
            .putString(KEY_REFRESH_TOKEN, refreshToken)
            .putString(KEY_DISPLAY_NAME, displayName)
            .apply()
        // Prefill contact fields for forms.
        if (displayName.isNotBlank()) name = displayName
        if (email.isNotBlank()) this.email = email
    }

    fun clearAuth() {
        prefs.edit()
            .remove(KEY_AUTH_USER_ID)
            .remove(KEY_ACCESS_TOKEN)
            .remove(KEY_REFRESH_TOKEN)
            .remove(KEY_DISPLAY_NAME)
            .apply()
    }

    var name: String
        get() = prefs.getString(KEY_NAME, "") ?: ""
        set(value) { prefs.edit().putString(KEY_NAME, value).apply() }

    var phone: String
        get() = prefs.getString(KEY_PHONE, "") ?: ""
        set(value) { prefs.edit().putString(KEY_PHONE, value).apply() }

    var email: String
        get() = prefs.getString(KEY_EMAIL, "") ?: ""
        set(value) { prefs.edit().putString(KEY_EMAIL, value).apply() }

    fun saveContact(name: String, phone: String, email: String) {
        this.name = name
        this.phone = phone
        this.email = email
    }

    // ---- Offer notifications ----

    /** Id of the most recent offer we've already notified about. */
    var lastSeenOfferId: String?
        get() = prefs.getString(KEY_LAST_OFFER, null)
        set(value) { prefs.edit().putString(KEY_LAST_OFFER, value).apply() }

    /** Prevents notifying for offers that already existed on first install. */
    var offersInitialized: Boolean
        get() = prefs.getBoolean(KEY_OFFERS_INIT, false)
        set(value) { prefs.edit().putBoolean(KEY_OFFERS_INIT, value).apply() }

    private companion object {
        const val KEY_USER_ID = "user_id"
        const val KEY_NAME = "name"
        const val KEY_PHONE = "phone"
        const val KEY_EMAIL = "email"
        const val KEY_AUTH_USER_ID = "auth_user_id"
        const val KEY_ACCESS_TOKEN = "access_token"
        const val KEY_REFRESH_TOKEN = "refresh_token"
        const val KEY_DISPLAY_NAME = "display_name"
        const val KEY_PKCE = "pkce_verifier"
        const val KEY_LAST_OFFER = "last_offer_id"
        const val KEY_OFFERS_INIT = "offers_initialized"
    }
}
