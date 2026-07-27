package com.dermstrata.clinic.ui.home

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.dermstrata.clinic.data.model.Service
import com.dermstrata.clinic.databinding.ItemServiceHomeBinding
import com.dermstrata.clinic.util.loadImage

class ServiceHomeAdapter(
    private val onClick: () -> Unit
) : ListAdapter<Service, ServiceHomeAdapter.VH>(DIFF) {

    inner class VH(val binding: ItemServiceHomeBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val binding = ItemServiceHomeBinding.inflate(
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
        b.root.setOnClickListener { onClick() }
    }

    companion object {
        private val DIFF = object : DiffUtil.ItemCallback<Service>() {
            override fun areItemsTheSame(a: Service, b: Service) = a.id == b.id
            override fun areContentsTheSame(a: Service, b: Service) = a == b
        }
    }
}
