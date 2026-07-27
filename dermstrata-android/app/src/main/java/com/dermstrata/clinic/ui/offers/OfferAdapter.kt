package com.dermstrata.clinic.ui.offers

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.dermstrata.clinic.data.model.Offer
import com.dermstrata.clinic.databinding.ItemOfferBinding
import com.dermstrata.clinic.util.formatDate
import com.dermstrata.clinic.util.loadImage

class OfferAdapter(
    private val onClaim: (Offer) -> Unit
) : ListAdapter<Offer, OfferAdapter.VH>(DIFF) {

    inner class VH(val binding: ItemOfferBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val binding = ItemOfferBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return VH(binding)
    }

    override fun onBindViewHolder(holder: VH, position: Int) {
        val offer = getItem(position)
        val b = holder.binding
        b.offerTitle.text = offer.title
        b.offerDesc.text = offer.description

        if (offer.discount.isBlank()) {
            b.offerDiscount.visibility = View.GONE
        } else {
            b.offerDiscount.visibility = View.VISIBLE
            b.offerDiscount.text = offer.discount
        }

        if (offer.image.isBlank()) {
            b.offerImage.setImageDrawable(null)
        } else {
            b.offerImage.loadImage(offer.image)
        }

        if (offer.validUntil.isNullOrBlank()) {
            b.offerValid.visibility = View.GONE
        } else {
            b.offerValid.visibility = View.VISIBLE
            b.offerValid.text = "Valid till ${formatDate(offer.validUntil)}"
        }

        b.offerBook.setOnClickListener { onClaim(offer) }
    }

    companion object {
        private val DIFF = object : DiffUtil.ItemCallback<Offer>() {
            override fun areItemsTheSame(a: Offer, b: Offer) = a.id == b.id
            override fun areContentsTheSame(a: Offer, b: Offer) = a == b
        }
    }
}
