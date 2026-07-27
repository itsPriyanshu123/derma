package com.dermstrata.clinic.data.remote

import com.google.gson.annotations.SerializedName
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.Header
import retrofit2.http.POST
import retrofit2.http.Query

/** GoTrue (Supabase Auth) endpoints used for the browser PKCE OAuth flow. */
interface AuthApi {

    /** Exchanges a PKCE auth code (from the redirect) for a session. */
    @POST("token")
    suspend fun exchangePkce(
        @Query("grant_type") grantType: String = "pkce",
        @Body body: PkceRequest
    ): AuthSession

    /** Returns the authenticated user for a given access token (implicit fallback). */
    @GET("user")
    suspend fun getUser(@Header("Authorization") bearer: String): AuthUser
}

data class PkceRequest(
    @SerializedName("auth_code") val authCode: String,
    @SerializedName("code_verifier") val codeVerifier: String
)

data class AuthSession(
    @SerializedName("access_token") val accessToken: String,
    @SerializedName("refresh_token") val refreshToken: String,
    val user: AuthUser
)

data class AuthUser(
    val id: String,
    val email: String? = null,
    @SerializedName("user_metadata") val userMetadata: Map<String, Any?>? = null
)
