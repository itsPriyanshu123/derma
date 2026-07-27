package com.dermstrata.clinic.data.remote

import com.dermstrata.clinic.data.model.AppointmentRequest
import com.dermstrata.clinic.data.model.AssessmentRequest
import com.dermstrata.clinic.data.model.BlogPost
import com.dermstrata.clinic.data.model.Offer
import com.dermstrata.clinic.data.model.Service
import com.dermstrata.clinic.data.model.Settings
import com.dermstrata.clinic.data.model.Testimonial
import retrofit2.Response
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.Headers
import retrofit2.http.POST
import retrofit2.http.Query

/**
 * Supabase PostgREST endpoints. Base URL is "<project-url>/rest/v1/".
 * Reads are permitted by the public RLS policies; appointment inserts are
 * allowed for anonymous users (same policies as the website).
 */
interface SupabaseApi {

    @GET("services")
    suspend fun getServices(
        @Query("select") select: String = "*",
        @Query("order") order: String = "sort_order.asc"
    ): List<Service>

    @GET("testimonials")
    suspend fun getTestimonials(
        @Query("select") select: String = "*",
        @Query("order") order: String = "created_at.asc"
    ): List<Testimonial>

    @GET("blog_posts")
    suspend fun getBlogPosts(
        @Query("select") select: String = "*",
        @Query("published") published: String = "eq.true",
        @Query("order") order: String = "published_date.desc"
    ): List<BlogPost>

    @GET("settings")
    suspend fun getSettings(
        @Query("select") select: String = "*",
        @Query("id") id: String = "eq.1"
    ): List<Settings>

    @GET("offers")
    suspend fun getOffers(
        @Query("select") select: String = "*",
        @Query("active") active: String = "eq.true",
        @Query("order") order: String = "created_at.desc"
    ): List<Offer>

    @Headers("Prefer: return=minimal")
    @POST("appointments")
    suspend fun createAppointment(@Body body: AppointmentRequest): Response<Unit>

    @Headers("Prefer: return=minimal")
    @POST("skin_assessments")
    suspend fun createAssessment(@Body body: AssessmentRequest): Response<Unit>
}
