package com.dermstrata.clinic.ui.gallery

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.dermstrata.clinic.data.model.GalleryItem
import com.dermstrata.clinic.databinding.ItemGalleryBinding
import com.dermstrata.clinic.util.loadImage

class GalleryAdapter : ListAdapter<GalleryItem, GalleryAdapter.VH>(DIFF) {

    inner class VH(val binding: ItemGalleryBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val binding = ItemGalleryBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return VH(binding)
    }

    override fun onBindViewHolder(holder: VH, position: Int) {
        val item = getItem(position)
        val b = holder.binding
        b.galleryTitle.text = item.title
        b.galleryDesc.text = item.description
        b.galleryImage.loadImage(item.image)
    }

    companion object {
        private val DIFF = object : DiffUtil.ItemCallback<GalleryItem>() {
            override fun areItemsTheSame(a: GalleryItem, b: GalleryItem) = a.title == b.title
            override fun areContentsTheSame(a: GalleryItem, b: GalleryItem) = a == b
        }
    }
}
