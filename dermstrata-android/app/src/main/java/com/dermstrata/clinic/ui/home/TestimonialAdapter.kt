package com.dermstrata.clinic.ui.home

import android.view.LayoutInflater
import android.view.ViewGroup
import android.widget.ImageView
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.dermstrata.clinic.R
import com.dermstrata.clinic.data.model.Testimonial
import com.dermstrata.clinic.databinding.ItemTestimonialBinding

class TestimonialAdapter : ListAdapter<Testimonial, TestimonialAdapter.VH>(DIFF) {

    inner class VH(val binding: ItemTestimonialBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val binding = ItemTestimonialBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return VH(binding)
    }

    override fun onBindViewHolder(holder: VH, position: Int) {
        val t = getItem(position)
        val b = holder.binding
        b.testimonialText.text = "“${t.text}”"
        b.name.text = t.name
        b.role.text = t.role
        b.avatar.text = initials(t.name)

        b.starsRow.removeAllViews()
        repeat(t.rating.coerceIn(0, 5)) {
            val star = ImageView(b.root.context)
            val size = (16 * b.root.resources.displayMetrics.density).toInt()
            star.layoutParams = ViewGroup.MarginLayoutParams(size, size).apply { marginEnd = 4 }
            star.setImageResource(R.drawable.ic_star)
            b.starsRow.addView(star)
        }
    }

    private fun initials(name: String): String =
        name.trim().split(" ").filter { it.isNotBlank() }
            .take(2).joinToString("") { it.first().uppercase() }

    companion object {
        private val DIFF = object : DiffUtil.ItemCallback<Testimonial>() {
            override fun areItemsTheSame(a: Testimonial, b: Testimonial) = a.id == b.id
            override fun areContentsTheSame(a: Testimonial, b: Testimonial) = a == b
        }
    }
}
