package com.dermstrata.clinic.util

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.ImageView
import android.widget.Toast
import com.bumptech.glide.Glide
import com.dermstrata.clinic.R
import java.text.SimpleDateFormat
import java.util.Locale

/** Digits only, for wa.me links. "+91 7045 120 092" -> "917045120092" */
fun String.toWaDigits(): String = filter { it.isDigit() }

/** tel: friendly number (keeps leading +). */
fun String.toTelNumber(): String = filter { it.isDigit() || it == '+' }

private fun Context.openUri(uri: String) {
    try {
        startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(uri)))
    } catch (e: Exception) {
        Toast.makeText(this, "No app found to handle this action", Toast.LENGTH_SHORT).show()
    }
}

fun Context.openWhatsApp(phone: String, message: String? = null) {
    val base = "https://wa.me/${phone.toWaDigits()}"
    val url = if (message.isNullOrBlank()) base else "$base?text=${Uri.encode(message)}"
    openUri(url)
}

fun Context.dialPhone(phone: String) {
    try {
        startActivity(Intent(Intent.ACTION_DIAL, Uri.parse("tel:${phone.toTelNumber()}")))
    } catch (e: Exception) {
        Toast.makeText(this, "Unable to open dialer", Toast.LENGTH_SHORT).show()
    }
}

fun Context.sendEmail(email: String) {
    try {
        startActivity(Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:$email")))
    } catch (e: Exception) {
        Toast.makeText(this, "No email app found", Toast.LENGTH_SHORT).show()
    }
}

fun Context.openUrl(url: String) = openUri(url)

/** Opens Google Maps with directions to the given address as the destination. */
fun Context.openMapsDestination(address: String) {
    openUri("https://www.google.com/maps/dir/?api=1&destination=${Uri.encode(address)}")
}

/** Loads a remote image into an ImageView with a soft placeholder. */
fun ImageView.loadImage(url: String?) {
    Glide.with(this)
        .load(url)
        .placeholder(R.drawable.bg_image_placeholder)
        .error(R.drawable.bg_image_placeholder)
        .centerCrop()
        .into(this)
}

/** Loads a local drawable resource into an ImageView. */
fun ImageView.loadImage(resId: Int) {
    Glide.with(this)
        .load(resId)
        .centerCrop()
        .into(this)
}

/** "2026-07-05" -> "July 5, 2026" (falls back to the raw value). */
fun formatDate(value: String): String {
    return try {
        val parser = SimpleDateFormat("yyyy-MM-dd", Locale.US)
        val formatter = SimpleDateFormat("MMMM d, yyyy", Locale.US)
        val date = parser.parse(value) ?: return value
        formatter.format(date)
    } catch (e: Exception) {
        value
    }
}
