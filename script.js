document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Scroll Fade-in Animations
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // If it is the system block, trigger the bar animations
                if (entry.target.classList.contains('system-block')) {
                    animateSystemBars(entry.target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });

    // Also observe system blocks individually to trigger progress bar animations
    const systemBlocks = document.querySelectorAll('.system-block');
    systemBlocks.forEach(block => {
        animationObserver.observe(block);
    });

    // 2. Animate System Progress Bars
    function animateSystemBars(block) {
        const progressBar = block.querySelector('.progress-bar');
        if (!progressBar) return;

        if (progressBar.classList.contains('blue-bar')) {
            // 我壊値 (Gakyokuchi) starts at 100% (10/10) and fluctuates slightly
            progressBar.style.width = '100%';
            setTimeout(() => {
                // Simulate losing some sanity/identity
                progressBar.style.width = '70%'; 
                
                // Add fluctuating effect
                setInterval(() => {
                    const currentWidth = 70 + (Math.random() * 6 - 3); // Fluctuate +/- 3%
                    progressBar.style.width = `${Math.max(0, Math.min(100, currentWidth))}%`;
                }, 1500);
            }, 2000);
        } else if (progressBar.classList.contains('red-bar')) {
            // 怪異定着値 (Anomaly Level) starts at 20% (2.4/12) and rises
            progressBar.style.width = '20%';
            setTimeout(() => {
                progressBar.style.width = '58%'; // Rise to 7/12 (58.3%)
                
                // Add minor jitter to represent the instability of the anomaly
                setInterval(() => {
                    const currentWidth = 58 + (Math.random() * 4 - 2); // Jitter +/- 2%
                    progressBar.style.width = `${Math.max(0, Math.min(100, currentWidth))}%`;
                }, 1000);
            }, 2500);
        }
    }

    // 3. Jittery/Glitch Text Hover Effect on Features Cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Briefly add glitch effect to body or text for ambiance
            const title = card.querySelector('h3');
            if (title) {
                title.style.textShadow = '2px 0 #00fffa, -2px 0 #ff00c1';
                setTimeout(() => {
                    title.style.textShadow = 'none';
                }, 150);
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const title = card.querySelector('h3');
            if (title) {
                title.style.textShadow = 'none';
            }
        });
    });

    // 4. Subtle audio click effect simulator / Haptic illusion on buttons
    const primaryBtn = document.querySelector('.btn-primary');
    if (primaryBtn) {
        primaryBtn.addEventListener('mousedown', () => {
            primaryBtn.style.transform = 'scale(0.95)';
            // Simulate screen shake/distortion
            document.body.style.filter = 'contrast(1.5) brightness(0.8) blur(1px)';
            setTimeout(() => {
                document.body.style.filter = 'none';
            }, 100);
        });

        primaryBtn.addEventListener('mouseup', () => {
            primaryBtn.style.transform = 'translateY(-2px) scale(1)';
        });
    }

    // 5. Easter egg: Click on the copyright to trigger a "flicker"
    const copyright = document.querySelector('.footer-copyright');
    if (copyright) {
        copyright.style.cursor = 'pointer';
        copyright.addEventListener('click', () => {
            document.body.style.animation = 'none';
            // Force reflow
            void document.body.offsetWidth;
            
            // Apply a brief blackout / scare flicker
            let opacity = 1;
            const flickerInterval = setInterval(() => {
                document.body.style.opacity = Math.random() > 0.3 ? '1' : '0.1';
            }, 50);

            setTimeout(() => {
                clearInterval(flickerInterval);
                document.body.style.opacity = '1';
                alert('――そこに、だれかいる？');
            }, 1000);
        });
    }
});
