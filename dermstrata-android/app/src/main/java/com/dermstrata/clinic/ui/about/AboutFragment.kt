package com.dermstrata.clinic.ui.about

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.dermstrata.clinic.R
import com.dermstrata.clinic.databinding.FragmentAboutBinding
import com.dermstrata.clinic.util.loadImage

class AboutFragment : Fragment() {

    private var _binding: FragmentAboutBinding? = null
    private val binding get() = _binding!!

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?
    ): View {
        _binding = FragmentAboutBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        // Use the real doctor photo (res/drawable/dr_anushri.jpg) if it's been added,
        // otherwise fall back to a stock image so the build never breaks.
        val photoRes = resources.getIdentifier("dr_anushri", "drawable", requireContext().packageName)
        if (photoRes != 0) {
            binding.doctorImage.loadImage(photoRes)
        } else {
            binding.doctorImage.loadImage(
                "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80"
            )
        }

        binding.cred1.credIcon.setImageResource(R.drawable.ic_check)
        binding.cred1.credTitle.text = "Internationally Trained"
        binding.cred1.credDesc.text = "Advanced training in aesthetic dermatology"

        binding.cred2.credIcon.setImageResource(R.drawable.ic_star)
        binding.cred2.credTitle.text = "Award-Winning Dermatologist"
        binding.cred2.credDesc.text = "Recognized for excellence in patient care"

        binding.cred3.credIcon.setImageResource(R.drawable.ic_people)
        binding.cred3.credTitle.text = "Patient-Centric Approach"
        binding.cred3.credDesc.text = "Holistic dermatology and cosmetic solutions"
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
