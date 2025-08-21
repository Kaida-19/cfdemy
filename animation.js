/**
 * Creator Flow Academy - Animations
 * Advanced animations and visual effects
 */

/**
 * Animation utilities and effects
 */
const AnimationUtils = {
    // Easing functions
    easing: {
        easeOutCubic: t => 1 - Math.pow(1 - t, 3),
        easeInOutCubic: t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
        easeOutElastic: t => {
            const c4 = (2 * Math.PI) / 3;
            return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
        },
        easeOutBounce: t => {
            const n1 = 7.5625;
            const d1 = 2.75;
            
            if (t < 1 / d1) {
                return n1 * t * t;
            } else if (t < 2 / d1) {
                return n1 * (t -= 1.5 / d1) * t + 0.75;
            } else if (t < 2.5 / d1) {
                return n1 * (t -= 2.25 / d1) * t + 0.9375;
            } else {
                return n1 * (t -= 2.625 / d1) * t + 0.984375;
            }
        }
    },

    // Generic animation function
    animate: function(element, properties, options = {}) {
        const {
            duration = 300,
            easing = this.easing.easeOutCubic,
            callback = null
        } = options;

        const startTime = performance.now();
        const startValues = {};
        const endValues = {};

        // Parse properties and get initial values
        Object.keys(properties).forEach(prop => {
            if (prop === 'transform') {
                startValues[prop] = element.style.transform || '';
                endValues[prop] = properties[prop];
            } else {
                const computedStyle = getComputedStyle(element);
                startValues[prop] = parseFloat(computedStyle[prop]) || 0;
                endValues[prop] = parseFloat(properties[prop]);
            }
        });

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easing(progress);

            Object.keys(properties).forEach(prop => {
                if (prop === 'transform') {
                    element.style[prop] = endValues[prop];
                } else {
                    const currentValue = startValues[prop] + (endValues[prop] - startValues[prop]) * easedProgress;
                    element.style[prop] = currentValue + (prop === 'opacity' ? '' : 'px');
                }
            });

            if (progress < 1) {
                requestAnimationFrame(update);
            } else if (callback) {
                callback();
            }
        }

        requestAnimationFrame(update);
    },

    // Fade in animation
    fadeIn: function(element, options = {}) {
        element.style.opacity = '0';
        element.style.display = options.display || 'block';
        
        this.animate(element, { opacity: 1 }, {
            duration: options.duration || 300,
            easing: this.easing.easeOutCubic,
            callback: options.callback
        });
    },

    // Fade out animation
    fadeOut: function(element, options = {}) {
        this.animate(element, { opacity: 0 }, {
            duration: options.duration || 300,
            easing: this.easing.easeOutCubic,
            callback: () => {
                if (options.hide !== false) {
                    element.style.display = 'none';
                }
                if (options.callback) {
                    options.callback();
                }
            }
        });
    },

    // Slide animations
    slideDown: function(element, options = {}) {
        const height = element.scrollHeight;
        element.style.height = '0px';
        element.style.overflow = 'hidden';
        element.style.display = options.display || 'block';

        this.animate(element, { height: height }, {
            duration: options.duration || 400,
            easing: this.easing.easeOutCubic,
            callback: () => {
                element.style.height = 'auto';
                element.style.overflow = '';
                if (options.callback) options.callback();
            }
        });
    },

    slideUp: function(element, options = {}) {
        const height = element.scrollHeight;
        element.style.height = height + 'px';
        element.style.overflow = 'hidden';

        this.animate(element, { height: 0 }, {
            duration: options.duration || 400,
            easing: this.easing.easeOutCubic,
            callback: () => {
                element.style.display = 'none';
                element.style.height = '';
                element.style.overflow = '';
                if (options.callback) options.callback();
            }
        });
    },

    // Scale animations
    scaleIn: function(element, options = {}) {
        element.style.transform = 'scale(0.8)';
        element.style.opacity = '0';
        element.style.display = options.display || 'block';

        setTimeout(() => {
            element.style.transition = `transform ${options.duration || 300}ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity ${options.duration || 300}ms ease`;
            element.style.transform = 'scale(1)';
            element.style.opacity = '1';

            if (options.callback) {
                setTimeout(options.callback, options.duration || 300);
            }
        }, 10);
    },

    scaleOut: function(element, options = {}) {
        element.style.transition = `transform ${options.duration || 300}ms ease, opacity ${options.duration || 300}ms ease`;
        element.style.transform = 'scale(0.8)';
        element.style.opacity = '0';

        setTimeout(() => {
            if (options.hide !== false) {
                element.style.display = 'none';
            }
            element.style.transition = '';
            element.style.transform = '';
            element.style.opacity = '';
            if (options.callback) options.callback();
        }, options.duration || 300);
    },

    // Bounce effect
    bounce: function(element, options = {}) {
        const originalTransform = element.style.transform;
        element.style.animation = `bounce ${options.duration || 600}ms ease-in-out`;
        
        setTimeout(() => {
            element.style.animation = '';
            element.style.transform = originalTransform;
            if (options.callback) options.callback();
        }, options.duration || 600);
    },

    // Shake effect
    shake: function(element, options = {}) {
        const originalTransform = element.style.transform;
        element.style.animation = `shake ${options.duration || 500}ms ease-in-out`;
        
        setTimeout(() => {
            element.style.animation = '';
            element.style.transform = originalTransform;
            if (options.callback) options.callback();
        }, options.duration || 500);
    },

    // Pulse effect
    pulse: function(element, options = {}) {
        const originalTransform = element.style.transform;
        element.style.animation = `pulse ${options.duration || 1000}ms ease-in-out`;
        
        setTimeout(() => {
            element.style.animation = '';
            element.style.transform = originalTransform;
            if (options.callback) options.callback();
        }, options.duration || 1000);
    }
};

/**
 * Page transition animations
 */
function animateScreenTransition(fromScreen, toScreen) {
    if (!fromScreen || !toScreen) return;

    // Slide out animation for current screen
    AnimationUtils.animate(fromScreen, {
        transform: 'translateX(-100%)',
        opacity: 0.5
    }, {
        duration: 300,
        easing: AnimationUtils.easing.easeInOutCubic
    });

    // Slide in animation for new screen
    toScreen.style.transform = 'translateX(100%)';
    toScreen.style.opacity = '0';
    toScreen.classList.add('active');

    setTimeout(() => {
        AnimationUtils.animate(toScreen, {
            transform: 'translateX(0)',
            opacity: 1
        }, {
            duration: 300,
            easing: AnimationUtils.easing.easeInOutCubic,
            callback: () => {
                fromScreen.classList.remove('active');
                fromScreen.style.transform = '';
                fromScreen.style.opacity = '';
            }
        });
    }, 50);
}

/**
 * Section transition animations
 */
function animateSectionTransition(fromSection, toSection) {
    if (!fromSection || !toSection) return;

    // Fade out current section
    AnimationUtils.fadeOut(fromSection, {
        duration: 200,
        hide: false,
        callback: () => {
            fromSection.classList.remove('active');
        }
    });

    // Fade in new section with slight delay
    setTimeout(() => {
        toSection.classList.add('active');
        AnimationUtils.fadeIn(toSection, {
            duration: 300,
            display: 'block'
        });
    }, 100);
}

/**
 * Modal animations
 */
function animateModalOpen(modal) {
    modal.style.display = 'flex';
    const modalContent = modal.querySelector('.modal-content');
    
    // Background fade in
    modal.style.opacity = '0';
    AnimationUtils.fadeIn(modal, {
        duration: 300,
        display: 'flex'
    });

    // Modal content scale in
    if (modalContent) {
        AnimationUtils.scaleIn(modalContent, {
            duration: 400,
            display: 'block'
        });
    }
}

function animateModalClose(modal) {
    const modalContent = modal.querySelector('.modal-content');
    
    // Modal content scale out
    if (modalContent) {
        AnimationUtils.scaleOut(modalContent, {
            duration: 300
        });
    }

    // Background fade out
    AnimationUtils.fadeOut(modal, {
        duration: 300,
        callback: () => {
            modal.style.display = 'none';
        }
    });
}

/**
 * Notification animations
 */
function animateNotificationPanel(panel, show = true) {
    if (show) {
        panel.style.right = '-400px';
        panel.style.display = 'block';
        
        AnimationUtils.animate(panel, {
            transform: 'translateX(-400px)'
        }, {
            duration: 400,
            easing: AnimationUtils.easing.easeOutCubic
        });
    } else {
        AnimationUtils.animate(panel, {
            transform: 'translateX(0)'
        }, {
            duration: 400,
            easing: AnimationUtils.easing.easeInOutCubic,
            callback: () => {
                panel.style.display = 'none';
            }
        });
    }
}

/**
 * Card animations
 */
function animateCardHover(card, isHovering) {
    if (isHovering) {
        AnimationUtils.animate(card, {
            transform: 'translateY(-4px) scale(1.02)'
        }, {
            duration: 200,
            easing: AnimationUtils.easing.easeOutCubic
        });
    } else {
        AnimationUtils.animate(card, {
            transform: 'translateY(0) scale(1)'
        }, {
            duration: 200,
            easing: AnimationUtils.easing.easeOutCubic
        });
    }
}

/**
 * Progress bar animations
 */
function animateProgressBar(progressBar, targetWidth, duration = 1000) {
    const progressFill = progressBar.querySelector('.progress-fill');
    if (!progressFill) return;

    progressFill.style.width = '0%';
    
    AnimationUtils.animate(progressFill, {
        width: targetWidth
    }, {
        duration: duration,
        easing: AnimationUtils.easing.easeOutCubic
    });
}

/**
 * Number counter animation
 */
function animateCounter(element, start, end, duration = 1500, formatter = null) {
    const startTime = performance.now();
    const range = end - start;

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = AnimationUtils.easing.easeOutCubic(progress);
        const currentValue = start + (range * easedProgress);

        if (formatter) {
            element.textContent = formatter(currentValue);
        } else {
            element.textContent = Math.round(currentValue).toLocaleString();
        }

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }

    requestAnimationFrame(updateCounter);
}

/**
 * Loading animations
 */
function createLoadingSpinner(container, options = {}) {
    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner-custom';
    spinner.innerHTML = `
        <div class="spinner-ring"></div>
        <div class="spinner-ring"></div>
        <div class="spinner-ring"></div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .loading-spinner-custom {
            display: inline-block;
            position: relative;
            width: ${options.size || 40}px;
            height: ${options.size || 40}px;
        }
        .spinner-ring {
            box-sizing: border-box;
            display: block;
            position: absolute;
            width: ${options.size || 40}px;
            height: ${options.size || 40}px;
            margin: 2px;
            border: 3px solid ${options.color || 'var(--primary-color)'};
            border-radius: 50%;
            animation: spinner-ring 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
            border-color: ${options.color || 'var(--primary-color)'} transparent transparent transparent;
        }
        .spinner-ring:nth-child(1) { animation-delay: -0.45s; }
        .spinner-ring:nth-child(2) { animation-delay: -0.3s; }
        .spinner-ring:nth-child(3) { animation-delay: -0.15s; }
        @keyframes spinner-ring {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    
    if (!document.querySelector('style[data-spinner]')) {
        style.setAttribute('data-spinner', 'true');
        document.head.appendChild(style);
    }
    
    container.appendChild(spinner);
    return spinner;
}

/**
 * Parallax scrolling effect
 */
function initializeParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    function updateParallax() {
        const scrollY = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.dataset.parallax) || 0.5;
            const yPos = -(scrollY * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
    
    // Throttle scroll events
    let ticking = false;
    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', onScroll, { passive: true });
}

/**
 * Intersection Observer for scroll-based animations
 */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const animationType = element.dataset.scrollAnimation || 'fadeIn';
                const delay = parseInt(element.dataset.delay) || 0;
                
                setTimeout(() => {
                    element.classList.add('animate-in');
                    
                    switch (animationType) {
                        case 'fadeIn':
                            AnimationUtils.fadeIn(element);
                            break;
                        case 'slideUp':
                            element.style.transform = 'translateY(30px)';
                            AnimationUtils.animate(element, {
                                transform: 'translateY(0)',
                                opacity: 1
                            }, {
                                duration: 600,
                                easing: AnimationUtils.easing.easeOutCubic
                            });
                            break;
                        case 'scaleIn':
                            AnimationUtils.scaleIn(element);
                            break;
                    }
                }, delay);
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe all elements with scroll animation
    const animatedElements = document.querySelectorAll('[data-scroll-animation]');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

/**
 * Ripple effect for buttons
 */
function createRippleEffect(event) {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
    `;
    
    // Ensure button has relative positioning
    if (getComputedStyle(button).position === 'static') {
        button.style.position = 'relative';
    }
    
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

/**
 * Initialize all animations
 */
function initializeAnimations() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('button, .btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', createRippleEffect);
    });
    
    // Initialize scroll animations
    if ('IntersectionObserver' in window) {
        initializeScrollAnimations();
    }
    
    // Initialize parallax if elements exist
    if (document.querySelectorAll('[data-parallax]').length > 0) {
        initializeParallax();
    }
    
    // Add hover animations to cards
    const cards = document.querySelectorAll('.course-card, .student-card, .stat-card, .activity-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => animateCardHover(card, true));
        card.addEventListener('mouseleave', () => animateCardHover(card, false));
    });
    
    // Add CSS for ripple animation
    if (!document.querySelector('style[data-ripple]')) {
        const style = document.createElement('style');
        style.setAttribute('data-ripple', 'true');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', initializeAnimations);

// Export animation utilities for global access
window.AnimationUtils = AnimationUtils;
window.animateScreenTransition = animateScreenTransition;
window.animateSectionTransition = animateSectionTransition;
window.animateModalOpen = animateModalOpen;
window.animateModalClose = animateModalClose;
window.animateNotificationPanel = animateNotificationPanel;
window.animateCounter = animateCounter;
window.animateProgressBar = animateProgressBar;
window.createLoadingSpinner = createLoadingSpinner;

console.log('Creator Flow Academy animations.js loaded');
