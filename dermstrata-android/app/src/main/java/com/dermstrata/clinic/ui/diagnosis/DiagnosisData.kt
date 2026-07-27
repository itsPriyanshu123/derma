package com.dermstrata.clinic.ui.diagnosis

import androidx.annotation.DrawableRes
import com.dermstrata.clinic.R

data class Option(
    val label: String,
    val value: String,
    @DrawableRes val icon: Int,
    /** Optional photo shown on the option tile. Falls back to [icon] when null. */
    val image: String? = null
)

data class Question(
    val id: String,
    val title: String,
    val subtitle: String?,
    val options: List<Option>,
    /** When true the user may pick more than one option. */
    val multiSelect: Boolean = false
)

/** Traya-style, one-question-per-step skin diagnosis flow with photo options. */
object DiagnosisData {

    // Reused, known-good imagery (same pool as the rest of the app).
    private const val IMG_SKIN = "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=400&q=70"
    private const val IMG_GLOW = "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=400&q=70"
    private const val IMG_FACIAL = "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=400&q=70"
    private const val IMG_LASER = "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=400&q=70"
    private const val IMG_HAIR = "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=400&q=70"
    private const val IMG_ROUTINE = "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=400&q=70"
    private const val IMG_PRP = "https://images.unsplash.com/photo-1608501078713-8e445a709b39?auto=format&fit=crop&w=400&q=70"
    private const val IMG_CLINIC = "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=400&q=70"
    private const val IMG_CALM = "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=400&q=70"

    /** Nice labels for building the WhatsApp summary / admin view. */
    val LABELS = linkedMapOf(
        "gender" to "Gender",
        "age" to "Age",
        "concern" to "Concerns",
        "skin_type" to "Skin type",
        "duration" to "Duration",
        "severity_self" to "Severity (self)",
        "occasion" to "Occasion",
        "current_care" to "Current care",
        "sun_exposure" to "Sun exposure",
        "sunscreen" to "Sunscreen use",
        "water_intake" to "Water intake",
        "sleep" to "Sleep",
        "diet" to "Diet",
        "lifestyle" to "Lifestyle",
        "allergies" to "Sensitive/allergic skin",
        "previous_treatments" to "Tried before"
    )

    val QUESTIONS: List<Question> = listOf(
        Question(
            id = "gender",
            title = "What's your gender?",
            subtitle = "This helps us personalise your skin analysis.",
            options = listOf(
                Option("Female", "Female", R.drawable.ic_female),
                Option("Male", "Male", R.drawable.ic_male),
                Option("Prefer not to say", "Other", R.drawable.ic_people)
            )
        ),
        Question(
            id = "age",
            title = "Which age group are you in?",
            subtitle = null,
            options = listOf(
                Option("Under 20", "Under 20", R.drawable.ic_face),
                Option("20 – 29", "20-29", R.drawable.ic_face),
                Option("30 – 39", "30-39", R.drawable.ic_face),
                Option("40 – 49", "40-49", R.drawable.ic_face),
                Option("50 and above", "50+", R.drawable.ic_face)
            )
        ),
        Question(
            id = "concern",
            title = "What are your skin concerns?",
            subtitle = "Select all that apply.",
            multiSelect = true,
            options = listOf(
                Option("Acne & Pimples", "Acne & Pimples", R.drawable.ic_face, IMG_SKIN),
                Option("Pigmentation & Dark Spots", "Pigmentation", R.drawable.ic_sun, IMG_GLOW),
                Option("Dull & Tired Skin", "Dullness", R.drawable.ic_glow, IMG_ROUTINE),
                Option("Fine Lines & Wrinkles", "Ageing", R.drawable.ic_clock, IMG_FACIAL),
                Option("Open Pores", "Open Pores", R.drawable.ic_droplet, IMG_LASER),
                Option("Dark Circles", "Dark Circles", R.drawable.ic_people, IMG_CALM)
            )
        ),
        Question(
            id = "skin_type",
            title = "How would you describe your skin?",
            subtitle = null,
            options = listOf(
                Option("Oily", "Oily", R.drawable.ic_droplet, IMG_GLOW),
                Option("Dry", "Dry", R.drawable.ic_sun, IMG_ROUTINE),
                Option("Combination", "Combination", R.drawable.ic_spa, IMG_FACIAL),
                Option("Normal", "Normal", R.drawable.ic_check, IMG_SKIN),
                Option("Sensitive", "Sensitive", R.drawable.ic_shield, IMG_CALM)
            )
        ),
        Question(
            id = "duration",
            title = "How long have you had this concern?",
            subtitle = null,
            options = listOf(
                Option("Less than a month", "< 1 month", R.drawable.ic_clock),
                Option("1 – 6 months", "1-6 months", R.drawable.ic_clock),
                Option("6 – 12 months", "6-12 months", R.drawable.ic_clock),
                Option("Over a year", "> 1 year", R.drawable.ic_clock)
            )
        ),
        Question(
            id = "severity_self",
            title = "How much does it affect you?",
            subtitle = "Your honest take helps the doctor prioritise.",
            options = listOf(
                Option("Mild — barely notice it", "Mild", R.drawable.ic_check),
                Option("Moderate — bothers me often", "Moderate", R.drawable.ic_bolt),
                Option("Severe — affects my confidence", "Severe", R.drawable.ic_star)
            )
        ),
        Question(
            id = "occasion",
            title = "Any occasion you're preparing for?",
            subtitle = "So we can plan the right timeline.",
            options = listOf(
                Option("Just general skin health", "General", R.drawable.ic_spa, IMG_ROUTINE),
                Option("Wedding / Marriage", "Wedding", R.drawable.ic_ring, IMG_GLOW),
                Option("A special event / party", "Special event", R.drawable.ic_calendar, IMG_FACIAL),
                Option("Pre-bridal glow", "Pre-bridal", R.drawable.ic_glow, IMG_PRP),
                Option("Just exploring", "Exploring", R.drawable.ic_star, IMG_CLINIC)
            )
        ),
        Question(
            id = "current_care",
            title = "What's your current skincare like?",
            subtitle = "Select all that apply.",
            multiSelect = true,
            options = listOf(
                Option("Nothing regular", "None", R.drawable.ic_face),
                Option("Basic — cleanser & moisturiser", "Basic", R.drawable.ic_droplet, IMG_ROUTINE),
                Option("Active serums (Vit C, retinol...)", "Actives", R.drawable.ic_bolt, IMG_SKIN),
                Option("Professional treatments", "Professional", R.drawable.ic_spa, IMG_FACIAL)
            )
        ),
        Question(
            id = "sun_exposure",
            title = "How much sun exposure do you get?",
            subtitle = null,
            options = listOf(
                Option("Minimal — mostly indoors", "Minimal", R.drawable.ic_shield),
                Option("Moderate", "Moderate", R.drawable.ic_sun),
                Option("High — lots of outdoor time", "High", R.drawable.ic_sun)
            )
        ),
        Question(
            id = "sunscreen",
            title = "Do you use sunscreen?",
            subtitle = null,
            options = listOf(
                Option("Daily", "Daily", R.drawable.ic_check),
                Option("Sometimes", "Sometimes", R.drawable.ic_clock),
                Option("Never", "Never", R.drawable.ic_sun)
            )
        ),
        Question(
            id = "water_intake",
            title = "How much water do you drink daily?",
            subtitle = null,
            options = listOf(
                Option("Under 1 litre", "< 1L", R.drawable.ic_droplet),
                Option("1 – 2 litres", "1-2L", R.drawable.ic_droplet),
                Option("2 – 3 litres", "2-3L", R.drawable.ic_droplet),
                Option("More than 3 litres", "3L+", R.drawable.ic_droplet)
            )
        ),
        Question(
            id = "sleep",
            title = "How much do you sleep on average?",
            subtitle = null,
            options = listOf(
                Option("Under 5 hours", "< 5h", R.drawable.ic_clock),
                Option("5 – 7 hours", "5-7h", R.drawable.ic_clock),
                Option("7 – 8 hours", "7-8h", R.drawable.ic_clock),
                Option("More than 8 hours", "8h+", R.drawable.ic_clock)
            )
        ),
        Question(
            id = "diet",
            title = "How would you describe your diet?",
            subtitle = null,
            options = listOf(
                Option("Balanced & home-cooked", "Balanced", R.drawable.ic_check),
                Option("Mostly healthy", "Mostly healthy", R.drawable.ic_spa),
                Option("Oily & fried often", "Oily/fried", R.drawable.ic_bolt),
                Option("Irregular / skip meals", "Irregular", R.drawable.ic_clock)
            )
        ),
        Question(
            id = "lifestyle",
            title = "Do any of these apply to you?",
            subtitle = "Select all that apply.",
            multiSelect = true,
            options = listOf(
                Option("Smoking", "Smoking", R.drawable.ic_bolt),
                Option("Alcohol", "Alcohol", R.drawable.ic_droplet),
                Option("High stress", "High stress", R.drawable.ic_bolt),
                Option("None of these", "None", R.drawable.ic_check)
            )
        ),
        Question(
            id = "allergies",
            title = "Is your skin sensitive or allergic?",
            subtitle = "e.g. reacts to products, redness, itching.",
            options = listOf(
                Option("Yes", "Yes", R.drawable.ic_shield),
                Option("No", "No", R.drawable.ic_check),
                Option("Not sure", "Not sure", R.drawable.ic_face)
            )
        ),
        Question(
            id = "previous_treatments",
            title = "Have you tried anything before?",
            subtitle = "Select all that apply.",
            multiSelect = true,
            options = listOf(
                Option("Nothing yet", "None", R.drawable.ic_face),
                Option("OTC creams", "OTC creams", R.drawable.ic_droplet, IMG_ROUTINE),
                Option("Dermatologist visits", "Dermatologist", R.drawable.ic_people, IMG_CLINIC),
                Option("Facials / clean-ups", "Facials", R.drawable.ic_spa, IMG_FACIAL),
                Option("Laser / procedures", "Laser/procedures", R.drawable.ic_bolt, IMG_LASER)
            )
        )
    )
}
