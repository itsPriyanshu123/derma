package com.dermstrata.clinic.data.remote

import com.dermstrata.clinic.BuildConfig
import okhttp3.OkHttpClient
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import java.util.concurrent.TimeUnit

/**
 * Builds the Supabase API client from BuildConfig values (injected from
 * gradle.properties). If the URL/key are blank, [api] is null and the
 * repository falls back to bundled content.
 */
object Network {

    val isConfigured: Boolean =
        BuildConfig.SUPABASE_URL.isNotBlank() && BuildConfig.SUPABASE_ANON_KEY.isNotBlank()

    val api: SupabaseApi? by lazy { if (isConfigured) buildApi() else null }
    val authApi: AuthApi? by lazy { if (isConfigured) buildAuthApi() else null }

    private fun buildApi(): SupabaseApi {
        val key = BuildConfig.SUPABASE_ANON_KEY

        val client = OkHttpClient.Builder()
            .connectTimeout(15, TimeUnit.SECONDS)
            .readTimeout(15, TimeUnit.SECONDS)
            .addInterceptor { chain ->
                val request = chain.request().newBuilder()
                    .addHeader("apikey", key)
                    .addHeader("Authorization", "Bearer $key")
                    .addHeader("Accept", "application/json")
                    .build()
                chain.proceed(request)
            }
            .build()

        val baseUrl = BuildConfig.SUPABASE_URL.trimEnd('/') + "/rest/v1/"

        return Retrofit.Builder()
            .baseUrl(baseUrl)
            .client(client)
            .addConverterFactory(GsonConverterFactory.create())
            .build()
            .create(SupabaseApi::class.java)
    }

    private fun buildAuthApi(): AuthApi {
        val key = BuildConfig.SUPABASE_ANON_KEY

        val client = OkHttpClient.Builder()
            .connectTimeout(15, TimeUnit.SECONDS)
            .readTimeout(15, TimeUnit.SECONDS)
            .addInterceptor { chain ->
                val request = chain.request().newBuilder()
                    .addHeader("apikey", key)
                    .addHeader("Content-Type", "application/json")
                    .build()
                chain.proceed(request)
            }
            .build()

        val baseUrl = BuildConfig.SUPABASE_URL.trimEnd('/') + "/auth/v1/"

        return Retrofit.Builder()
            .baseUrl(baseUrl)
            .client(client)
            .addConverterFactory(GsonConverterFactory.create())
            .build()
            .create(AuthApi::class.java)
    }
}
