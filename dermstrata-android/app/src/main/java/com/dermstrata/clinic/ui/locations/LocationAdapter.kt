package com.dermstrata.clinic.ui.locations

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.dermstrata.clinic.data.model.ClinicLocation
import com.dermstrata.clinic.databinding.ItemLocationBinding

class LocationAdapter(
    private val onBook: (ClinicLocation) -> Unit,
    private val onDirections: (ClinicLocation) -> Unit
) : ListAdapter<ClinicLocation, LocationAdapter.VH>(DIFF) {

    inner class VH(val binding: ItemLocationBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val binding = ItemLocationBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return VH(binding)
    }

    override fun onBindViewHolder(holder: VH, position: Int) {
        val loc = getItem(position)
        val b = holder.binding
        b.locationName.text = loc.name
        b.locationAddress.text = loc.address
        b.locationHours.text = loc.hours
        b.bookButton.setOnClickListener { onBook(loc) }
        b.directionsButton.setOnClickListener { onDirections(loc) }
    }

    companion object {
        private val DIFF = object : DiffUtil.ItemCallback<ClinicLocation>() {
            override fun areItemsTheSame(a: ClinicLocation, b: ClinicLocation) = a.name == b.name
            override fun areContentsTheSame(a: ClinicLocation, b: ClinicLocation) = a == b
        }
    }
}
