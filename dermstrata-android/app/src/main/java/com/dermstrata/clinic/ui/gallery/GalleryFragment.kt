package com.dermstrata.clinic.ui.gallery

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.dermstrata.clinic.data.FallbackData
import com.dermstrata.clinic.databinding.FragmentGalleryBinding

class GalleryFragment : Fragment() {

    private var _binding: FragmentGalleryBinding? = null
    private val binding get() = _binding!!

    private val adapter = GalleryAdapter()

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
    ): View {
        _binding = FragmentGalleryBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        binding.galleryRecycler.adapter = adapter
        // Gallery is a curated local set (mirrors the website gallery).
        adapter.submitList(FallbackData.gallery)
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
