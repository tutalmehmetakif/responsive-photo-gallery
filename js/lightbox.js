// ========================================
// LIGHTBOX.JS - PREMIUM IMAGE VIEWER
// Ultra Professional Enhancement
// CRITICAL FIX: Gallery Item Click Events
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // CREATE LIGHTBOX ELEMENT
    // ========================================
    
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close" title="Close (Esc)">&times;</span>
            <button class="lightbox-nav lightbox-prev" title="Previous (←)">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
            </button>
            <button class="lightbox-nav lightbox-next" title="Next (→)">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </button>
            <div class="lightbox-image-container">
                <img src="" alt="" class="lightbox-image">
                <div class="lightbox-loader">
                    <div class="loader-spinner"></div>
                </div>
            </div>
            <div class="lightbox-caption"></div>
            <div class="lightbox-counter"></div>
        </div>
    `;
    document.body.appendChild(lightbox);

    // Add premium lightbox styles
    const lightboxStyles = document.createElement('style');
    lightboxStyles.textContent = `
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.95);
            backdrop-filter: blur(20px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 99999;
            opacity: 0;
            visibility: hidden;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .lightbox.active {
            opacity: 1;
            visibility: visible;
        }
        
        .lightbox-content {
            position: relative;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .lightbox-close {
            position: absolute;
            top: 20px;
            right: 20px;
            font-size: 2.5rem;
            color: white;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border: 2px solid rgba(255, 255, 255, 0.2);
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 10002;
            line-height: 1;
        }
        
        .lightbox-close:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: rotate(90deg) scale(1.1);
        }
        
        .lightbox-nav {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: white;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10002;
        }
        
        .lightbox-nav:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: translateY(-50%) scale(1.1);
        }
        
        .lightbox-prev {
            left: 30px;
        }
        
        .lightbox-next {
            right: 30px;
        }
        
        .lightbox-image-container {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            max-width: 90%;
            max-height: 85vh;
        }
        
        .lightbox-image {
            max-width: 100%;
            max-height: 85vh;
            object-fit: contain;
            border-radius: 20px;
            box-shadow: 
                0 30px 100px rgba(0, 0, 0, 0.7),
                0 0 0 1px rgba(255, 255, 255, 0.1);
            transition: opacity 0.3s ease;
        }
        
        .lightbox-loader {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            display: none;
        }
        
        .lightbox-loader.active {
            display: block;
        }
        
        .loader-spinner {
            width: 60px;
            height: 60px;
            border: 4px solid rgba(255, 255, 255, 0.2);
            border-top-color: #3b82f6;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        .lightbox-caption {
            position: absolute;
            bottom: 60px;
            left: 50%;
            transform: translateX(-50%);
            color: white;
            font-size: 1.2rem;
            font-weight: 600;
            text-align: center;
            background: rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(10px);
            padding: 15px 30px;
            border-radius: 30px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            max-width: 80%;
        }
        
        .lightbox-counter {
            position: absolute;
            top: 20px;
            right: 100px;
            color: white;
            font-size: 1.1rem;
            font-weight: 600;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(10px);
            padding: 10px 20px;
            border-radius: 25px;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        @media (max-width: 768px) {
            .lightbox-nav {
                width: 50px;
                height: 50px;
            }
            
            .lightbox-close {
                width: 50px;
                height: 50px;
                font-size: 2rem;
            }
            
            .lightbox-prev { left: 15px; }
            .lightbox-next { right: 15px; }
            
            .lightbox-counter {
                font-size: 0.95rem;
                padding: 8px 16px;
                top: 15px;
                right: 80px;
            }
            
            .lightbox-caption {
                font-size: 1rem;
                padding: 12px 24px;
                bottom: 40px;
            }
        }
    `;
    document.head.appendChild(lightboxStyles);

    // ========================================
    // LIGHTBOX ELEMENTS & STATE
    // ========================================
    
    const lightboxImg = lightbox.querySelector('.lightbox-image');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxCounter = lightbox.querySelector('.lightbox-counter');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    const loader = lightbox.querySelector('.lightbox-loader');
    
    let currentIndex = 0;
    let allImages = [];
    let isZoomed = false;
    let isDragging = false;
    let startX, startY, translateX = 0, translateY = 0;

    // ========================================
    // DETERMINE PAGE TYPE
    // ========================================
    
    function isCollectionsMainPage() {
        // collections.html sayfasında birden fazla collection-card var
        return document.querySelectorAll('.collection-card').length > 1;
    }

    // ========================================
    // COLLECT ALL CLICKABLE IMAGES
    // ========================================
    
    function collectImages() {
        const isMainCollectionsPage = isCollectionsMainPage();
        
        // Önce tüm potansiyel resimleri topla
        const potentialImages = Array.from(document.querySelectorAll(
            '.gallery-item img, .gallery-grid img, .photo-card img, .location-card img'
        ));
        
        // Sadece collections.html sayfasında collection-card içindeki resimleri filtrele
        allImages = potentialImages.filter(img => {
            const collectionCard = img.closest('.collection-card');
            
            // Collections ana sayfasında collection-card'ları hariç tut
            if (isMainCollectionsPage && collectionCard) {
                return false;
            }
            
            return true;
        });
        
        allImages.forEach((img, index) => {
            img.dataset.lightboxIndex = index;
        });
        
        console.log(`📸 Lightbox: ${allImages.length} images ready for viewing`);
    }

    // ========================================
    // OPEN LIGHTBOX
    // ========================================
    
    function openLightbox(index) {
        if (index < 0 || index >= allImages.length) return;
        
        currentIndex = index;
        const img = allImages[currentIndex];
        const card = img.closest('.location-card, .gallery-item, .photo-card');
        
        // Show loader
        loader.classList.add('active');
        lightboxImg.style.opacity = '0';
        
        // Get image info
        let title = 'Photo';
        let photographer = '';
        
        if (card) {
            const galleryInfo = card.querySelector('.gallery-info');
            if (galleryInfo) {
                const titleElement = galleryInfo.querySelector('h3');
                const metaElement = galleryInfo.querySelector('.gallery-meta');
                
                if (titleElement) title = titleElement.textContent;
                if (metaElement) photographer = ' - ' + metaElement.textContent;
            } else {
                const nameElement = card.querySelector('.location-name, h3, .photo-info h3');
                const photoTag = card.querySelector('.photographer-tag, .photographer');
                
                if (nameElement) title = nameElement.textContent;
                if (photoTag) photographer = ' - ' + photoTag.textContent;
            }
        }
        
        // Load image
        const tempImg = new Image();
        tempImg.onload = function() {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt || title;
            lightboxCaption.textContent = title + photographer;
            
            setTimeout(() => {
                loader.classList.remove('active');
                lightboxImg.style.opacity = '1';
            }, 300);
        };
        tempImg.onerror = function() {
            loader.classList.remove('active');
            lightboxCaption.textContent = 'Error loading image';
            console.error('Failed to load image:', img.src);
        };
        tempImg.src = img.src;
        
        // Update counter
        lightboxCounter.textContent = `${currentIndex + 1} / ${allImages.length}`;
        
        // Show lightbox
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Update navigation buttons
        updateNavButtons();
        
        // Reset zoom state
        resetZoom();
    }

    // ========================================
    // CLOSE LIGHTBOX
    // ========================================
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        resetZoom();
        
        setTimeout(() => {
            lightboxImg.src = '';
            lightboxCaption.textContent = '';
        }, 400);
    }

    // ========================================
    // NAVIGATION
    // ========================================
    
    function showNext() {
        if (currentIndex < allImages.length - 1) {
            openLightbox(currentIndex + 1);
        }
    }

    function showPrev() {
        if (currentIndex > 0) {
            openLightbox(currentIndex - 1);
        }
    }

    function updateNavButtons() {
        prevBtn.style.display = currentIndex > 0 ? 'flex' : 'none';
        nextBtn.style.display = currentIndex < allImages.length - 1 ? 'flex' : 'none';
    }

    // ========================================
    // ZOOM FUNCTIONALITY
    // ========================================
    
    function resetZoom() {
        isZoomed = false;
        lightboxImg.style.transform = 'scale(1) translate(0, 0)';
        lightboxImg.style.cursor = 'zoom-in';
        translateX = 0;
        translateY = 0;
    }

    lightboxImg.addEventListener('click', function(e) {
        e.stopPropagation();
        if (!isZoomed) {
            const rect = lightboxImg.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;
            
            lightboxImg.style.transformOrigin = `${xPercent}% ${yPercent}%`;
            lightboxImg.style.transform = 'scale(2)';
            lightboxImg.style.cursor = 'zoom-out';
            isZoomed = true;
        } else {
            resetZoom();
        }
    });

    // ========================================
    // EVENT LISTENERS
    // ========================================
    
    closeBtn.addEventListener('click', closeLightbox);
    
    prevBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        showPrev();
    });
    
    nextBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        showNext();
    });
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    lightbox.querySelector('.lightbox-content').addEventListener('click', function(e) {
        e.stopPropagation();
    });

    // ========================================
    // KEYBOARD NAVIGATION
    // ========================================
    
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPrev();
                break;
            case 'ArrowRight':
                showNext();
                break;
        }
    });

    // ========================================
    // TOUCH SUPPORT FOR MOBILE
    // ========================================
    
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    lightbox.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, false);

    lightbox.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, false);

    function handleSwipe() {
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            if (Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    showPrev();
                } else {
                    showNext();
                }
            }
        } else if (deltaY > 100) {
            closeLightbox();
        }
    }

    // ========================================
    // SETUP CLICK HANDLERS FOR GALLERY ITEMS
    // ========================================
    
    function setupClickHandlers() {
        const isMainCollectionsPage = isCollectionsMainPage();
        
        // Gallery items - sadece koleksiyon sayfalarında değil, city.html gibi sayfalarda
        document.querySelectorAll('.gallery-item').forEach(item => {
            // Collections ana sayfasındaysa ve bu bir collection-card ise atla
            if (isMainCollectionsPage && item.classList.contains('collection-card')) {
                return;
            }
            
            // Click handler ekle
            item.addEventListener('click', function(e) {
                // Eğer link'e tıklanmışsa normal davranışı koru
                if (e.target.tagName === 'A' || e.target.closest('a')) {
                    return;
                }
                
                e.preventDefault();
                e.stopPropagation();
                
                const img = this.querySelector('img');
                if (img && img.dataset.lightboxIndex !== undefined) {
                    const index = parseInt(img.dataset.lightboxIndex);
                    openLightbox(index);
                }
            });
        });
        
        // Photo cards - index.html için
        document.querySelectorAll('.photo-card').forEach(card => {
            if (card.classList.contains('collection-card')) return;
            
            card.addEventListener('click', function(e) {
                if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('a')) {
                    return;
                }
                
                e.preventDefault();
                e.stopPropagation();
                
                const img = this.querySelector('img');
                if (img && img.dataset.lightboxIndex !== undefined) {
                    const index = parseInt(img.dataset.lightboxIndex);
                    openLightbox(index);
                }
            });
        });
    }

    // ========================================
    // INITIALIZE
    // ========================================
    
    collectImages();
    setupClickHandlers();
    
    // Make functions available globally
    window.collectImages = function() {
        collectImages();
        setupClickHandlers();
    };
    
    // Listen for gallery filter events
    document.addEventListener('galleryFiltered', function() {
        setTimeout(() => {
            collectImages();
            setupClickHandlers();
        }, 100);
    });
    
    // Recollect images when DOM changes
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.addedNodes.length) {
                setTimeout(() => {
                    collectImages();
                    setupClickHandlers();
                }, 100);
            }
        });
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    console.log('%c📸 Lightbox Ready', 'color: #3b82f6; font-weight: bold;');
    console.log(`%c✓ ${allImages.length} images available`, 'color: #10b981;');

});