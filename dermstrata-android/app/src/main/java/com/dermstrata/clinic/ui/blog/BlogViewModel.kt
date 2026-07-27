package com.dermstrata.clinic.ui.blog

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.viewModelScope
import com.dermstrata.clinic.DermstrataApp
import com.dermstrata.clinic.data.model.BlogPost
import kotlinx.coroutines.launch

class BlogViewModel(app: Application) : AndroidViewModel(app) {

    private val repo = (app as DermstrataApp).repository

    private val _posts = MutableLiveData<List<BlogPost>>()
    val posts: LiveData<List<BlogPost>> = _posts

    private val _loading = MutableLiveData(false)
    val loading: LiveData<Boolean> = _loading

    fun load() {
        viewModelScope.launch {
            _loading.value = true
            _posts.value = repo.getBlogPosts()
            _loading.value = false
        }
    }
}
