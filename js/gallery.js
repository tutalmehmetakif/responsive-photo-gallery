document.addEventListener('DOMContentLoaded', function() {
    const viewButtons = document.querySelectorAll('.view-btn');
    const galleryContainer = document.querySelector('.main-gallery .container');
    const filterSelect = document.getElementById('filter-photographer');
    const categorySelect = document.getElementById('filter-category');
    const searchInput = document.getElementById('search-input');
    const galleryItems = document.querySelectorAll('.gallery-item');
    let currentView = 'grid';
    
    if (viewButtons.length > 0) {
        viewButtons.forEach(button => {
            button.addEventListener('click', function() {
                viewButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                const view = this.dataset.view;
                currentView = view;
                updateGalleryView(view);
            });
        });
    }
    
    function updateGalleryView(view) {
        const gallery = document.querySelector('[class*="gallery-"]');
        if (!gallery) return;
        
        gallery.className = `gallery-${view}-view`;
        
        galleryItems.forEach(item => {
            item.style.animation = 'fadeIn 0.5s ease forwards';
        });
    }
    
    if (filterSelect) {
        filterSelect.addEventListener('change', filterGallery);
    }
    
    if (categorySelect) {
        categorySelect.addEventListener('change', filterGallery);
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce(filterGallery, 300));
    }
    
    function filterGallery() {
        const photographerFilter = filterSelect ? filterSelect.value : 'all';
        const categoryFilter = categorySelect ? categorySelect.value : 'all';
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        
        let visibleCount = 0;
        
        galleryItems.forEach(item => {
            const photographer = item.dataset.photographer || '';
            const category = item.dataset.category || '';
            const title = item.querySelector('h3')?.textContent.toLowerCase() || '';
            const description = item.querySelector('.item-description, .gallery-description')?.textContent.toLowerCase() || '';
            
            const matchesPhotographer = photographerFilter === 'all' || photographer === photographerFilter;
            const matchesCategory = categoryFilter === 'all' || category === categoryFilter;
            const matchesSearch = searchTerm === '' || title.includes(searchTerm) || description.includes(searchTerm);
            
            if (matchesPhotographer && matchesCategory && matchesSearch) {
                item.style.display = '';
                item.style.animation = 'fadeIn 0.5s ease forwards';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });
        
        updateStats(visibleCount);
        
        if (visibleCount === 0) {
            showEmptyState();
        } else {
            hideEmptyState();
        }
    }
    
    function updateStats(count) {
        const statNumber = document.querySelector('.stat-item .number');
        if (statNumber) {
            statNumber.textContent = count;
        }
    }
    
    function showEmptyState() {
        let emptyState = document.querySelector('.empty-state');
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.innerHTML = `
                <h3>Sonuç Bulunamadı</h3>
                <p>Arama kriterlerinize uygun fotoğraf bulunamadı. Lütfen filtreleri değiştirip tekrar deneyin.</p>
            `;
            galleryContainer.appendChild(emptyState);
        }
        emptyState.classList.add('active');
    }
    
    function hideEmptyState() {
        const emptyState = document.querySelector('.empty-state');
        if (emptyState) {
            emptyState.classList.remove('active');
        }
    }
    
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <button class="lightbox-close">&times;</button>
        <button class="lightbox-nav lightbox-prev">‹</button>
        <button class="lightbox-nav lightbox-next">›</button>
        <div class="lightbox-content">
            <img src="" alt="">
            <div class="lightbox-info"></div>
        </div>
    `;
    document.body.appendChild(lightbox);
    
    let currentImageIndex = 0;
    const galleryImages = Array.from(galleryItems);
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentImageIndex = index;
            openLightbox(this);
        });
    });
    
    function openLightbox(item) {
        const img = item.querySelector('img');
        const title = item.querySelector('h3')?.textContent || '';
        const meta = item.querySelector('.item-meta, .gallery-meta')?.textContent || '';
        const description = item.querySelector('.item-description, .gallery-description')?.textContent || '';
        
        lightbox.querySelector('img').src = img.src;
        lightbox.querySelector('.lightbox-info').innerHTML = `
            <h3>${title}</h3>
            <p>${meta}</p>
            <p>${description}</p>
        `;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            navigateLightbox(1);
        }
    });
    
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => navigateLightbox(-1));
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => navigateLightbox(1));
    
    function navigateLightbox(direction) {
        const visibleItems = galleryImages.filter(item => item.style.display !== 'none');
        const currentVisibleIndex = visibleItems.indexOf(galleryImages[currentImageIndex]);
        const newIndex = currentVisibleIndex + direction;
        
        if (newIndex >= 0 && newIndex < visibleItems.length) {
            currentImageIndex = galleryImages.indexOf(visibleItems[newIndex]);
            openLightbox(galleryImages[currentImageIndex]);
        }
    }
    
    let itemsToShow = 12;
    const loadMoreBtn = document.querySelector('.load-more-btn');
    
    if (loadMoreBtn) {
        hideExcessItems();
        
        loadMoreBtn.addEventListener('click', function() {
            itemsToShow += 12;
            showItems();
            
            if (itemsToShow >= galleryItems.length) {
                loadMoreBtn.style.display = 'none';
            }
        });
    }
    
    function hideExcessItems() {
        galleryItems.forEach((item, index) => {
            if (index >= itemsToShow) {
                item.style.display = 'none';
            }
        });
    }
    
    function showItems() {
        galleryItems.forEach((item, index) => {
            if (index < itemsToShow) {
                item.style.display = '';
            }
        });
    }
});

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}