/* ─── Navigation Bar Logic ─── */
(function () {
    const nav        = document.getElementById('main-nav');
    const hamburger  = document.getElementById('nav-hamburger');
    const mobileMenu = document.getElementById('nav-mobile-menu');
    const navLinks   = document.querySelectorAll('.nav-link');
    const sections   = ['features', 'benefits', 'locate'];

    // Toggle frosted-glass class once the user scrolls past the scroll animation
    const updateNavStyle = () => {
        const scrollTrack = document.querySelector('.scroll-track');
        const threshold = scrollTrack
            ? scrollTrack.offsetTop + scrollTrack.offsetHeight
            : window.innerHeight;
        if (window.scrollY >= threshold - window.innerHeight) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }
    };

    // Highlight the active section link
    const updateActiveLink = () => {
        let current = '';
        sections.forEach(id => {
            const el = document.getElementById(id);
            if (el && window.scrollY >= el.offsetTop - 100) {
                current = id;
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === current);
        });
    };

    // Smooth scroll for all anchor links in the nav
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu if open
                mobileMenu && mobileMenu.classList.remove('open');
                hamburger && hamburger.classList.remove('open');
                hamburger && hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Hamburger toggle
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('open');
            hamburger.classList.toggle('open', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Run on scroll
    window.addEventListener('scroll', () => {
        updateNavStyle();
        updateActiveLink();
    }, { passive: true });

    // Run on load
    updateNavStyle();
    updateActiveLink();
})();

/* ─── Canvas Scroll Animation ─── */
const canvas = document.getElementById("animation-canvas");
const context = canvas.getContext("2d");

const frameCount = 240;
const images = [];
const currentFrame = index => `frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

// Preload images
const preloadImages = () => {
    return new Promise((resolve) => {
        let loadedCount = 0;
        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    resolve();
                }
            };
            images.push(img);
        }
    });
};

// Fit/Cover image drawing logic
const drawImageProp = (ctx, img, x, y, w, h, offsetX = 0.5, offsetY = 0.5) => {
    const iw = img.width;
    const ih = img.height;
    const rCover = Math.max(w / iw, h / ih);
    
    let nw = iw * rCover;
    let nh = ih * rCover;
    let cx, cy, cw, ch;

    cw = iw * (w / nw);
    ch = ih * (h / nh);

    cx = (iw - cw) * offsetX;
    cy = (ih - ch) * offsetY;

    if (cx < 0) cx = 0;
    if (cy < 0) cy = 0;
    if (cw > iw) cw = iw;
    if (ch > ih) ch = ih;

    ctx.drawImage(img, cx, cy, cw, ch, x, y, w, h);
};

// Render function
const updateImage = (index) => {
    if (!images[index]) return;
    
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.scale(dpr, dpr);
    
    drawImageProp(context, images[index], 0, 0, window.innerWidth, window.innerHeight);
};

// Calculate scroll fraction clamped to the scroll track boundaries
const getScrollFraction = () => {
    const track = document.querySelector('.scroll-track');
    if (!track) return 0;
    const scrollTop = window.scrollY;
    const trackHeight = track.offsetHeight - window.innerHeight;
    if (trackHeight <= 0) return 0;
    return Math.max(0, Math.min(1, scrollTop / trackHeight));
};

// Initialize
preloadImages().then(() => {
    // Draw first frame
    updateImage(0);

    const overlayText = document.getElementById('scroll-overlay-text');

    // Update overlay opacity based on scroll fraction
    // Visible: 0–35%, fades out: 35–45%, hidden: 45%+
    const updateOverlay = (scrollFraction) => {
        if (!overlayText) return;
        const fadeStart = 0.35;
        const fadeEnd   = 0.45;
        if (scrollFraction <= fadeStart) {
            overlayText.style.opacity = '1';
        } else if (scrollFraction >= fadeEnd) {
            overlayText.style.opacity = '0';
        } else {
            const t = (scrollFraction - fadeStart) / (fadeEnd - fadeStart);
            overlayText.style.opacity = String(1 - t);
        }
    };

    let ticking = false;
    
    const handleScroll = () => {
        const scrollFraction = getScrollFraction();
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(scrollFraction * frameCount)
        );

        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateImage(frameIndex);
                updateOverlay(scrollFraction);
                ticking = false;
            });
            ticking = true;
        }
    };

    // Set initial overlay state
    updateOverlay(getScrollFraction());

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', () => {
        const scrollFraction = getScrollFraction();
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(scrollFraction * frameCount)
        );
        updateImage(frameIndex);
        updateOverlay(scrollFraction);
    });
});
