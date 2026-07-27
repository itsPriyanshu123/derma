package com.dermstrata.clinic.ui.diagnosis

import android.util.TypedValue
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.RecyclerView
import com.dermstrata.clinic.R
import com.dermstrata.clinic.databinding.ItemOptionBinding
import com.dermstrata.clinic.util.loadImage

class OptionAdapter(
    private val onSelected: (Option) -> Unit
) : RecyclerView.Adapter<OptionAdapter.VH>() {

    private var options: List<Option> = emptyList()
    private var selectedValues: Set<String> = emptySet()

    fun submit(options: List<Option>, selectedValues: Set<String>) {
        this.options = options
        this.selectedValues = selectedValues
        notifyDataSetChanged()
    }

    inner class VH(val binding: ItemOptionBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val binding = ItemOptionBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return VH(binding)
    }

    override fun getItemCount() = options.size

    override fun onBindViewHolder(holder: VH, position: Int) {
        val option = options[position]
        val b = holder.binding
        val ctx = b.root.context

        b.optionLabel.text = option.label

        if (option.image != null) {
            b.optionImage.visibility = View.VISIBLE
            b.optionIconBox.visibility = View.GONE
            b.optionImage.loadImage(option.image)
        } else {
            b.optionImage.visibility = View.GONE
            b.optionIconBox.visibility = View.VISIBLE
            b.optionIcon.setImageResource(option.icon)
        }

        val selected = selectedValues.contains(option.value)
        b.optionCheck.visibility = if (selected) View.VISIBLE else View.GONE
        b.optionCard.strokeColor = ContextCompat.getColor(
            ctx, if (selected) R.color.primary else R.color.hairline
        )
        b.optionCard.strokeWidth = dp(ctx, if (selected) 2 else 1)

        b.optionCard.setOnClickListener { onSelected(option) }
    }

    private fun dp(ctx: android.content.Context, value: Int): Int =
        TypedValue.applyDimension(
            TypedValue.COMPLEX_UNIT_DIP, value.toFloat(), ctx.resources.displayMetrics
        ).toInt()

    // No DiffUtil: options change wholesale per question via submit().
}
