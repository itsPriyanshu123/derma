package com.dermstrata.clinic.data

import com.dermstrata.clinic.data.model.BlogPost
import com.dermstrata.clinic.data.model.ClinicLocation
import com.dermstrata.clinic.data.model.GalleryItem
import com.dermstrata.clinic.data.model.Service
import com.dermstrata.clinic.data.model.Settings
import com.dermstrata.clinic.data.model.Testimonial

/** Built-in content used when Supabase isn't configured (mirrors the website). */
object FallbackData {

    val settings = Settings(
        id = 1,
        clinicName = "Dr. Anu's Dermstrata Aesthetics and Laser Clinic",
        phone = "+91 7045 120 092",
        email = "anupangam7@gmail.com",
        address = "Shop 13, Gokul Dham Society, Sector 35-I, Kharghar, Navi Mumbai 410210",
        hours = "Monday - Sunday, 9:00 AM - 11:00 PM"
    )

    val services = listOf(
        Service(
            id = "skin-care",
            title = "Skin Care",
            description = "Comprehensive dermatological care for all skin types and concerns, from stubborn acne to long-term skin health.",
            icon = "heart",
            image = "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80",
            treatments = listOf("Acne treatment", "Psoriasis management", "Eczema treatment", "Skin rejuvenation", "Anti-aging treatments"),
            sortOrder = 1
        ),
        Service(
            id = "aesthetics",
            title = "Aesthetics & Anti-Aging",
            description = "Advanced aesthetic procedures for natural-looking facial rejuvenation and a radiant, youthful glow.",
            icon = "sparkles",
            image = "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
            treatments = listOf("Anti-wrinkle injections", "Dermal fillers", "PRP therapy", "Skin threading", "Chemical peels"),
            sortOrder = 2
        ),
        Service(
            id = "laser",
            title = "Laser Treatments",
            description = "State-of-the-art laser technology delivering precise, comfortable results for a range of skin conditions.",
            icon = "zap",
            image = "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80",
            treatments = listOf("Laser hair removal", "Tattoo removal", "Acne scars treatment", "Skin resurfacing", "Pigmentation treatment"),
            sortOrder = 3
        ),
        Service(
            id = "hair",
            title = "Trichology & Hair",
            description = "Advanced hair care and restoration solutions to combat hair loss and restore your confidence.",
            icon = "scissors",
            image = "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80",
            treatments = listOf("Hair transplant", "Hair loss treatment", "Scalp treatment", "Hair rejuvenation", "PRP for hair"),
            sortOrder = 4
        )
    )

    val testimonials = listOf(
        Testimonial("t1", "Priya Sharma", "Skin Care Patient", "Dr. Anu is amazing! My skin has never looked better. Highly professional and genuinely caring throughout my treatment.", 5),
        Testimonial("t2", "Rajesh Patel", "Laser Treatment", "Outstanding results from the laser treatment. The staff is friendly and the clinic is spotlessly clean and modern.", 5),
        Testimonial("t3", "Anjali Verma", "Aesthetics Patient", "Best aesthetic clinic in Navi Mumbai. Dr. Anu explains everything clearly before treatment — I felt safe the whole time.", 5),
        Testimonial("t4", "Vikram Singh", "Hair Restoration", "Got my hair transplant done here and the results exceeded my expectations. Truly life-changing. Highly recommend!", 5)
    )

    val blogPosts = listOf(
        BlogPost("b1", "Ultimate Guide to Acne Treatment", "Learn about the latest acne treatment options and how to choose the right one for your skin type.", "", "Dr. Anushri Pangam", "Skin Care", "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80", true, "2026-07-05"),
        BlogPost("b2", "Anti-Aging Treatments Explained", "Discover the most effective anti-aging procedures and why they work to keep your skin youthful.", "", "Dr. Anushri Pangam", "Aesthetics", "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80", true, "2026-07-01"),
        BlogPost("b3", "Laser Hair Removal: Everything You Need to Know", "Get answers to common questions about laser hair removal and what to expect during the process.", "", "Dr. Anushri Pangam", "Laser", "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80", true, "2026-06-28"),
        BlogPost("b4", "Hair Loss Solutions: From Treatment to Transplant", "Explore different approaches to treating hair loss and regaining your confidence.", "", "Dr. Anushri Pangam", "Hair", "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80", true, "2026-06-24"),
        BlogPost("b5", "PRP Therapy: The Natural Way to Rejuvenate", "Learn how platelet-rich plasma therapy harnesses your body's healing power for skin and hair.", "", "Dr. Anushri Pangam", "Aesthetics", "https://images.unsplash.com/photo-1608501078713-8e445a709b39?auto=format&fit=crop&w=800&q=80", true, "2026-06-20"),
        BlogPost("b6", "Skincare Routine for Different Seasons", "Adjust your skincare routine based on the season to maintain healthy, glowing skin year-round.", "", "Dr. Anushri Pangam", "Skin Care", "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80", true, "2026-06-16")
    )

    val gallery = listOf(
        GalleryItem("Acne & Scar Treatment", "Clearer, smoother skin through targeted dermatology.", "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=700&q=80", "Skin Care"),
        GalleryItem("Anti-Wrinkle Treatment", "Smoother, refreshed skin with natural results.", "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80", "Aesthetics"),
        GalleryItem("Laser Hair Removal", "Precise, comfortable, long-lasting results.", "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=700&q=80", "Laser"),
        GalleryItem("Hair Restoration", "Fuller, healthier hair and renewed confidence.", "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=700&q=80", "Hair"),
        GalleryItem("Glow & Rejuvenation", "Radiant, hydrated skin from within.", "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=700&q=80", "Skin Care"),
        GalleryItem("PRP Therapy", "Natural rejuvenation using your body's own healing.", "https://images.unsplash.com/photo-1608501078713-8e445a709b39?auto=format&fit=crop&w=700&q=80", "Aesthetics")
    )

    val locations = listOf(
        ClinicLocation(
            name = "Kharghar Branch 1",
            address = "Shop No. 13, Gokul Dham Society, Opp. Baghban Restaurant, Sector 35-I, Kharghar, Navi Mumbai 410210",
            phone = "+91 7045 120 092",
            email = "anupangam7@gmail.com",
            hours = "9:00 AM - 11:00 PM",
            mapUrl = "https://maps.google.com/?q=Gokul+Dham+Society+Sector+35+Kharghar"
        ),
        ClinicLocation(
            name = "Kharghar Branch 2",
            address = "Shop No. 18, Prince Tower, Sector 20, Kharghar, Navi Mumbai 410210",
            phone = "+91 7045 120 092",
            email = "anupangam7@gmail.com",
            hours = "9:00 AM - 11:00 PM",
            mapUrl = "https://maps.google.com/?q=Prince+Tower+Sector+20+Kharghar"
        )
    )
}
