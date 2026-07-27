package com.dermstrata.clinic.data.repository

import com.dermstrata.clinic.data.FallbackData
import com.dermstrata.clinic.data.model.AppointmentRequest
import com.dermstrata.clinic.data.model.AssessmentRequest
import com.dermstrata.clinic.data.model.BlogPost
import com.dermstrata.clinic.data.model.Offer
import com.dermstrata.clinic.data.model.Service
import com.dermstrata.clinic.data.model.Settings
import com.dermstrata.clinic.data.model.Testimonial
import com.dermstrata.clinic.data.remote.Network
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

/**
 * Single source of truth for content. Reads from Supabase when configured,
 * otherwise (or on any error) returns bundled fallback content — the same
 * resilience pattern used by the website's lib/content.ts.
 */
class ContentRepository {

    private val api = Network.api

    suspend fun getServices(): List<Service> = withContext(Dispatchers.IO) {
        runCatching { api?.getServices() }.getOrNull()
            ?.takeIf { it.isNotEmpty() } ?: FallbackData.services
    }

    suspend fun getTestimonials(): List<Testimonial> = withContext(Dispatchers.IO) {
        runCatching { api?.getTestimonials() }.getOrNull()
            ?.takeIf { it.isNotEmpty() } ?: FallbackData.testimonials
    }

    suspend fun getBlogPosts(): List<BlogPost> = withContext(Dispatchers.IO) {
        runCatching { api?.getBlogPosts() }.getOrNull()
            ?.takeIf { it.isNotEmpty() } ?: FallbackData.blogPosts
    }

    suspend fun getSettings(): Settings = withContext(Dispatchers.IO) {
        runCatching { api?.getSettings()?.firstOrNull() }.getOrNull() ?: FallbackData.settings
    }

    suspend fun getOffers(): List<Offer> = withContext(Dispatchers.IO) {
        runCatching { api?.getOffers() }.getOrNull() ?: emptyList()
    }

    /**
     * Submits an appointment. When Supabase isn't configured we treat it as a
     * success (there's no backend to store it) so the contact flow still works;
     * the UI also offers WhatsApp/call as direct alternatives.
     */
    suspend fun submitAppointment(request: AppointmentRequest): Result<Unit> =
        withContext(Dispatchers.IO) {
            val service = api ?: return@withContext Result.success(Unit)
            runCatching {
                val response = service.createAppointment(request)
                if (!response.isSuccessful) {
                    throw IllegalStateException("HTTP ${response.code()}")
                }
            }
        }

    suspend fun submitAssessment(request: AssessmentRequest): Result<Unit> =
        withContext(Dispatchers.IO) {
            val service = api ?: return@withContext Result.success(Unit)
            runCatching {
                val response = service.createAssessment(request)
                if (!response.isSuccessful) {
                    throw IllegalStateException("HTTP ${response.code()}")
                }
            }
        }
}
