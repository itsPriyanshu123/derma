package com.dermstrata.clinic.data.model

import com.google.gson.annotations.SerializedName

data class Service(
    val id: String = "",
    val title: String = "",
    val description: String = "",
    val icon: String = "sparkles",
    val image: String = "",
    val treatments: List<String> = emptyList(),
    @SerializedName("sort_order") val sortOrder: Int = 0
)

data class Testimonial(
    val id: String = "",
    val name: String = "",
    val role: String = "Patient",
    val text: String = "",
    val rating: Int = 5
)

data class BlogPost(
    val id: String = "",
    val title: String = "",
    val excerpt: String = "",
    val content: String = "",
    val author: String = "Dr. Anushri Pangam",
    val category: String = "Skin Care",
    val image: String = "",
    val published: Boolean = true,
    @SerializedName("published_date") val publishedDate: String = ""
)

data class Settings(
    val id: Int = 1,
    @SerializedName("clinic_name") val clinicName: String = "",
    val phone: String = "",
    val email: String = "",
    val address: String = "",
    val hours: String = ""
)

/** Payload for creating an appointment (contact form). DB fills id/status/created_at. */
data class AppointmentRequest(
    val name: String,
    val email: String,
    val phone: String,
    val subject: String,
    val message: String
)

data class Offer(
    val id: String = "",
    val title: String = "",
    val description: String = "",
    val discount: String = "",
    val image: String = "",
    @SerializedName("valid_until") val validUntil: String? = null,
    val active: Boolean = true,
    @SerializedName("created_at") val createdAt: String = ""
)

/** Payload for a skin diagnosis submission. Field names match DB columns. */
data class AssessmentRequest(
    @SerializedName("user_id") val userId: String?,
    val name: String,
    val phone: String,
    val email: String,
    val age: String?,
    val gender: String?,
    @SerializedName("primary_concern") val primaryConcern: String?,
    @SerializedName("skin_type") val skinType: String?,
    val duration: String?,
    @SerializedName("severity_self") val severitySelf: String?,
    val occasion: String?,
    @SerializedName("current_care") val currentCare: String?,
    val answers: Map<String, String>
)

/** Gallery items are curated locally (mirrors the website gallery). */
data class GalleryItem(
    val title: String,
    val description: String,
    val image: String,
    val category: String
)

/** Clinic branches (static, mirrors the website locations page). */
data class ClinicLocation(
    val name: String,
    val address: String,
    val phone: String,
    val email: String,
    val hours: String,
    val mapUrl: String
)
