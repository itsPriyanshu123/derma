package com.dermstrata.clinic.ui.blog

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.dermstrata.clinic.data.model.BlogPost
import com.dermstrata.clinic.databinding.ItemBlogBinding
import com.dermstrata.clinic.util.formatDate
import com.dermstrata.clinic.util.loadImage

class BlogAdapter : ListAdapter<BlogPost, BlogAdapter.VH>(DIFF) {

    inner class VH(val binding: ItemBlogBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val binding = ItemBlogBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return VH(binding)
    }

    override fun onBindViewHolder(holder: VH, position: Int) {
        val post = getItem(position)
        val b = holder.binding
        b.blogCategory.text = post.category
        b.blogTitle.text = post.title
        b.blogExcerpt.text = post.excerpt
        b.blogMeta.text = "${formatDate(post.publishedDate)}  ·  ${post.author}"
        b.blogImage.loadImage(post.image)
    }

    companion object {
        private val DIFF = object : DiffUtil.ItemCallback<BlogPost>() {
            override fun areItemsTheSame(a: BlogPost, b: BlogPost) = a.id == b.id
            override fun areContentsTheSame(a: BlogPost, b: BlogPost) = a == b
        }
    }
}
