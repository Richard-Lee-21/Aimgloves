// ProGrip E-commerce Website - Main JavaScript Functions

// Global variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Product data for cross-page functionality
const products = [
    { id: 1, name: 'ProGrip 竞技系列', price: 299, image: 'resources/glove1.jpg', colors: ['红色'], sizes: ['S', 'M', 'L', 'XL'], features: ['防水', '防汗', '专业级'], rating: 4.8, description: '专业级红色打击手套，防水防汗' },
    { id: 2, name: 'ProGrip 经典系列', price: 399, image: 'resources/glove2.jpg', colors: ['棕色', '黑色'], sizes: ['S', 'M', 'L', 'XL'], features: ['防水', '透气'], rating: 4.9, description: '优质皮革制造，舒适耐用' },
    { id: 3, name: 'ProGrip 轻量系列', price: 259, image: 'resources/glove3.jpg', colors: ['白色'], sizes: ['S', 'M', 'L'], features: ['透气', '防汗'], rating: 4.7, description: '轻量化设计，透气舒适' },
    { id: 4, name: 'ProGrip 精英系列', price: 499, image: 'resources/glove4.jpg', colors: ['红色', '黑色'], sizes: ['M', 'L', 'XL'], features: ['防水', '防汗', '透气', '专业级'], rating: 5.0, description: '顶级配置，专业比赛首选' },
    { id: 5, name: 'ProGrip 训练系列', price: 199, image: 'resources/glove5.jpg', colors: ['黑色', '蓝色'], sizes: ['S', 'M', 'L'], features: ['透气'], rating: 4.5, description: '训练专用，经济实用' },
    { id: 6, name: 'ProGrip 防水系列', price: 359, image: 'resources/glove6.jpg', colors: ['蓝色', '白色'], sizes: ['M', 'L', 'XL'], features: ['防水', '防汗', '专业级'], rating: 4.8, description: '超强防水，雨天比赛必备' },
    { id: 7, name: 'ProGrip 透气系列', price: 279, image: 'resources/glove7.jpg', colors: ['黑色', '红色'], sizes: ['S', 'M', 'L'], features: ['透气', '防汗'], rating: 4.6, description: '极致透气，夏季首选' },
    { id: 8, name: 'ProGrip 专业系列', price: 459, image: 'resources/glove8.jpg', colors: ['棕色', '黑色'], sizes: ['M', 'L', 'XL'], features: ['防水', '防汗', '透气', '专业级'], rating: 4.9, description: '职业选手推荐，顶级性能' }
];

// Utility Functions

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
    notification.className = `fixed top-20 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);

    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add to cart function (used across pages)
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ 
            ...product, 
            quantity: quantity,
            addedAt: new Date().toISOString()
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('商品已添加到购物车！');
    
    // Add visual feedback
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = '已添加 ✓';
    button.classList.add('bg-green-500');
    
    setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('bg-green-500');
    }, 1500);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('商品已从购物车中移除');
}

// Update cart item quantity
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
    }
}

// Get cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get cart item count
function getCartItemCount() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Update cart count display
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const count = getCartItemCount();
    
    cartCountElements.forEach(element => {
        element.textContent = count;
        element.style.display = count > 0 ? 'block' : 'none';
    });
}

// Clear cart
function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('购物车已清空');
}

// Animation and Visual Effects

// Smooth scroll to element
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Intersection Observer for animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with animation class
    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Product card hover effects
function initProductCardEffects() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) rotateX(5deg)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0deg)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
        });
    });
}

// Loading animation
function showLoading() {
    const loader = document.createElement('div');
    loader.id = 'loading-overlay';
    loader.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    loader.innerHTML = `
        <div class="bg-white rounded-lg p-8 flex items-center space-x-4">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span class="text-lg font-semibold">加载中...</span>
        </div>
    `;
    document.body.appendChild(loader);
}

function hideLoading() {
    const loader = document.getElementById('loading-overlay');
    if (loader) {
        document.body.removeChild(loader);
    }
}

// Form validation
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('border-red-500');
            isValid = false;
        } else {
            input.classList.remove('border-red-500');
        }
    });

    return isValid;
}

// Debounce function for search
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

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Local storage helpers
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Failed to save to localStorage:', error);
        return false;
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Failed to load from localStorage:', error);
        return null;
    }
}

// Currency formatter
function formatCurrency(amount) {
    return new Intl.NumberFormat('zh-CN', {
        style: 'currency',
        currency: 'CNY'
    }).format(amount);
}

// Date formatter
function formatDate(date) {
    return new Intl.DateTimeFormat('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Random ID generator
function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

// Cookie helpers
function setCookie(name, value, days) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

// Mobile detection
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Touch event helpers
function addTouchSupport() {
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
}

// Initialize common functionality
document.addEventListener('DOMContentLoaded', function() {
    // Update cart count on page load
    updateCartCount();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize product card effects
    initProductCardEffects();
    
    // Add touch support detection
    addTouchSupport();
    
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Export functions for use in other scripts
window.ProGrip = {
    addToCart,
    removeFromCart,
    updateCartQuantity,
    getCartTotal,
    getCartItemCount,
    clearCart,
    showNotification,
    formatCurrency,
    formatDate,
    products
};