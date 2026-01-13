document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.comparison-slider');
    const handle = document.querySelector('.slider-handle');
    const imgLeft = document.querySelector('.img-left');
    const imgRight = document.querySelector('.img-right');
    
    if (!slider || !handle || !imgLeft || !imgRight) {
        console.error('Comparison elements not found');
        return;
    }

    let isDragging = false;

    function updateSlider(e) {
        const rect = slider.getBoundingClientRect();
        let x = e.clientX || (e.touches && e.touches[0].clientX);
        
        if (!x) return;
        
        let position = ((x - rect.left) / rect.width) * 100;
        
        if (position < 0) position = 0;
        if (position > 100) position = 100;
        
        handle.style.left = position + '%';
        imgLeft.style.clipPath = `inset(0 ${100 - position}% 0 0)`;
    }

    handle.addEventListener('mousedown', function() {
        isDragging = true;
    });

    document.addEventListener('mousemove', function(e) {
        if (isDragging) {
            updateSlider(e);
        }
    });

    document.addEventListener('mouseup', function() {
        isDragging = false;
    });

    handle.addEventListener('touchstart', function(e) {
        isDragging = true;
        e.preventDefault();
    });

    document.addEventListener('touchmove', function(e) {
        if (isDragging) {
            updateSlider(e);
            e.preventDefault();
        }
    });

    document.addEventListener('touchend', function() {
        isDragging = false;
    });

    slider.addEventListener('click', function(e) {
        if (e.target !== handle) {
            updateSlider(e);
        }
    });

    const prevBtn = document.querySelector('.nav-btn.prev');
    const nextBtn = document.querySelector('.nav-btn.next');

    const comparisons = [
        {
            left: 'images/gunbatimiveinsanlar.jpg',
            right: 'images/d.jpg',
            leftTitle: 'Günbatımı',
            rightTitle: 'Günbatımı',
            leftLocation: 'İstanbul Boğazı',
            rightLocation: 'İstanbul Boğazı',
            leftTechnique: 'Natural Light, Golden Hour',
            rightTechnique: 'Long Exposure, Warm Tones',
            leftDesc: 'İnsanların siluetleriyle harmanlanan günbatımı atmosferi.',
            rightDesc: 'Boğazın sakin sularında yansıyan altın tonlar.'
        },
        {
            left: 'images/golveagac.jpg',
            right: 'images/r.jpg',
            leftTitle: 'Göl Manzarası',
            rightTitle: 'Göl Manzarası',
            leftLocation: 'Bolu',
            rightLocation: 'Karadeniz',
            leftTechnique: 'Natural Light',
            rightTechnique: 'Wide Angle',
            leftDesc: 'Huzurlu göl kenarında sakin anlar.',
            rightDesc: 'Sessiz göl ve yeşil doğa.'
        }
    ];

    let currentIndex = 0;

    function loadComparison(index) {
        const comp = comparisons[index];
        imgLeft.src = comp.left;
        imgRight.src = comp.right;
        
        handle.style.left = '50%';
        imgLeft.style.clipPath = 'inset(0 50% 0 0)';
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + comparisons.length) % comparisons.length;
            loadComparison(currentIndex);
        });

        nextBtn.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % comparisons.length;
            loadComparison(currentIndex);
        });
    }
});