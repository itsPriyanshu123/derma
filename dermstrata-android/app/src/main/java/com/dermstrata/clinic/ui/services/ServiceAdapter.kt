package com.dermstrata.clinic.ui.services

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.dermstrata.clinic.R
import com.dermstrata.clinic.data.model.Service
import com.dermstrata.clinic.databinding.ItemServiceBinding
import com.dermstrata.clinic.util.loadImage

class ServiceAdapter(
    private val onBook: (Service) -> Unit
) : ListAdapter<Service, ServiceAdapter.VH>(DIFF) {

    inner class VH(val binding: ItemServiceBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val binding = ItemServiceBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return VH(binding)
    }

    override fun onBindViewHolder(holder: VH, position: Int) {
        val service = getItem(position)
        val b = holder.binding
        b.serviceTitle.text = service.title
        b.serviceDesc.text = service.description
        b.serviceImage.loadImage(service.image)

        b.treatmentsContainer.removeAllViews()
        val inflater = LayoutInflater.from(b.root.context)
        service.treatments.forEach { treatment ->
            val row = inflater.inflate(
                R.layout.item_treatment_row, b.treatmentsContainer, false
            )
            row.findViewById<TextView>(R.id.treatmentText).text = treatment
            b.treatmentsContainer.addView(row)
        }

        b.bookButton.setOnClickListener { onBook(service) }
    }

    companion object {
        private val DIFF = object : DiffUtil.ItemCallback<Service>() {
            override fun areItemsTheSame(a: Service, b: Service) = a.id == b.id
            override fun areContentsTheSame(a: Service, b: Service) = a == b
        }
    }
}
