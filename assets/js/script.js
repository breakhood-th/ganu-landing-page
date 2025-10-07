// Menu Data - Using images from build folder
const menuItems = [
    {
        id: 1,
        name: 'Combo Gà Nướng Ống Tre Đơn',
        description: '1 con gà nướng ống tre + xôi nếp cẩm + nước chấm đặc biệt + rau sống',
        price: 250000,
        image: './assets/images/product-1.jpg',
        category: 'combo',
        details: 'Gà ta thả vườn nướng trong ống tre tự nhiên, thịt mềm ngọt thấm đẫm hương tre núi. Đi kèm cơm lam thơm dẻo và nước chấm bí truyền.'
    },
    {
        id: 2,
        name: 'Combo Gà Nướng Ống Tre Đôi',
        description: '2 con gà nướng ống tre + 2 xôi nếp cẩm + 2 nước chấm + 2 rau sống',
        price: 500000,
        image: './assets/images/product-2.jpg',
        category: 'combo',
        details: 'Combo dành cho 5-6 người, đầy đủ món ăn kèm. Tiết kiệm và no nê.'
    },
    {
        id: 3,
        name: 'Combo Gia Đình',
        description: '1 con gà nướng + 2 xôi nếp cẩm + 2 nước chấm + rau sống',
        price: 260000,
        image: './assets/images/product-3.jpg',
        category: 'combo',
        details: 'Combo hoàn hảo cho gia đình 3-4 người. Bao gồm canh nấm tre thanh mát.'
    },
];

// Gallery Data - Using images from build folder
const galleryImages = [
    { src: './assets/images/hero-1.jpg', alt: 'Gà nướng ống tre đặc sắc' },
    { src: './assets/images/hero-2.jpg', alt: 'Cơm lam truyền thống' },
    { src: './assets/images/product-1.jpg', alt: 'Món ăn hấp dẫn' },
    { src: './assets/images/product-2.jpg', alt: 'Gà nướng than hồng' },
    { src: './assets/images/product-3.jpg', alt: 'Combo gia đình' },
    { src: './assets/images/dish-1.jpg', alt: 'Gà nướng sả ớt' },
    { src: './assets/images/dish-2.jpg', alt: 'Gà nướng mật ong' },
    { src: './assets/images/dish-3.jpg', alt: 'Gà nướng ống tre' },
    { src: './assets/images/dish-4.jpg', alt: 'Món ăn đặc sắc' },
    { src: './assets/images/restaurant-1.jpg', alt: 'Không gian nhà hàng' }
];

// Reviews Data
const reviews = [
    {
        name: 'Nguyễn Văn Tùng',
        rating: 5,
        text: 'Gà nướng ống tre của GANU thật sự rất ngon! Thịt mềm, thấm gia vị và có mùi thơm của tre rất đặc biệt. Gia đình tôi rất thích!',
        avatar: 'A'
    },
    {
        name: 'Trần Thị Diễm',
        rating: 5,
        text: 'Lần đầu ăn gà nướng ống tre và tôi đã bị chinh phục ngay. Dịch vụ giao hàng nhanh, gà còn nóng hổi khi nhận.',
        avatar: 'B'
    },
    {
        name: 'Lê Minh Châu',
        rating: 5,
        text: 'Combo gia đình rất đáng giá! Đủ cho 5 người ăn no nê. Cơm lam cũng rất thơm và dẻo. Sẽ ủng hộ GANU thường xuyên!',
        avatar: 'C'
    },
    {
        name: 'Phạm Thu Hoài',
        rating: 5,
        text: 'Món ăn ngon, giá cả hợp lý, nhân viên phục vụ nhiệt tình. Không gian quán sạch sẽ, thoáng mát. Rất hài lòng!',
        avatar: 'D'
    },
    {
        name: 'Hoàng Văn Tuấn Vũ',
        rating: 5,
        text: 'Gà nướng ống tre GANU là món ăn yêu thích của tôi. Mỗi lần có bạn bè đến chơi là tôi đặt ngay. Ai ăn cũng khen!',
        avatar: 'E'
    }
];

// Cart
let cart = [];
let currentFilter = 'all';
let currentGalleryIndex = 0;
let selectedRating = 0;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderMenu();
    renderReviews();
    renderGallery();
    initHeroSlider();
    initNavbar();
    initMenuFilter();
    initRatingInput();
    initBackToTop();
    initPromoPopup();
    initCounters();
    updateCartDisplay();
});

// Render Menu
function renderMenu(filter = 'all') {
    const menuGrid = document.getElementById('menuGrid');
    const filteredItems = filter === 'all' ? menuItems : menuItems.filter(item => item.category === filter);
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-card" onclick="openProductModal(${item.id})">
            <div class="menu-card-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="menu-card-content">
                <h3 class="menu-card-title">${item.name}</h3>
                <p class="menu-card-description">${item.description}</p>
                <div class="menu-card-footer">
                    <span class="menu-card-price">${formatPrice(item.price)}</span>
                    <button class="menu-card-btn" onclick="event.stopPropagation(); addToCart(${item.id})">
                        <i class="fas fa-shopping-cart"></i> Đặt Ngay
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Gallery
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = galleryImages.map((img, index) => `
        <div class="gallery-item" onclick="openGalleryModal(${index})">
            <img src="${img.src}" alt="${img.alt}">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        </div>
    `).join('');
}

// Render Reviews
function renderReviews() {
    const reviewsContainer = document.getElementById('reviewsContainer');
    reviewsContainer.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div class="review-avatar">${review.avatar}</div>
                <div class="review-info">
                    <h4>${review.name}</h4>
                    <div class="review-stars">
                        ${'<i class="fas fa-star"></i>'.repeat(review.rating)}
                    </div>
                </div>
            </div>
            <p class="review-text">"${review.text}"</p>
        </div>
    `).join('');
}

// Menu Filter
function initMenuFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            renderMenu(filter);
        });
    });
}

// Hero Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// Counter Animation
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(() => animateCounter(counter), 1);
        } else {
            counter.innerText = target.toLocaleString();
        }
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });

    counters.forEach(counter => observer.observe(counter));
}

// Navbar
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Back to Top
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Promo Banner
function closePromoBanner() {
    document.getElementById('promoBanner').style.display = 'none';
}

// Promo Popup
function initPromoPopup() {
    setTimeout(() => {
        const promoPopup = document.getElementById('promoPopup');
        if (!sessionStorage.getItem('promoShown')) {
            promoPopup.classList.add('active');
            sessionStorage.setItem('promoShown', 'true');
        }
    }, 10000);
}

function closePromoPopup() {
    document.getElementById('promoPopup').classList.remove('active');
}

function copyPromoCode() {
    const code = 'GANU2024';
    navigator.clipboard.writeText(code).then(() => {
        showNotification('Đã sao chép mã: ' + code);
    });
}

// Rating Input
function initRatingInput() {
    const stars = document.querySelectorAll('.stars-input i');
    stars.forEach(star => {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.getAttribute('data-rating'));
            updateStars();
        });

        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            highlightStars(rating);
        });
    });

    document.getElementById('starsInput').addEventListener('mouseleave', () => {
        updateStars();
    });
}

function highlightStars(rating) {
    const stars = document.querySelectorAll('.stars-input i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas');
        } else {
            star.classList.remove('fas');
            star.classList.add('far');
        }
    });
}

function updateStars() {
    highlightStars(selectedRating);
}

// Review Form
document.getElementById('reviewForm').addEventListener('submit', function(e) {
    e.preventDefault();

    if (selectedRating === 0) {
        alert('Vui lòng chọn số sao đánh giá!');
        return;
    }

    const name = document.getElementById('reviewName').value;
    const text = document.getElementById('reviewText').value;

    const newReview = {
        name: name,
        rating: selectedRating,
        text: text,
        avatar: name.charAt(0).toUpperCase()
    };

    reviews.unshift(newReview);
    renderReviews();

    showNotification('Cảm ơn bạn đã đánh giá! ❤️');
    this.reset();
    selectedRating = 0;
    updateStars();
});

// Newsletter Form
document.getElementById('newsletterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    showNotification('Đăng ký thành công! Cảm ơn bạn đã quan tâm đến GANU.');
    this.reset();
});

// Cart Functions
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existingItem = cart.find(i => i.id === itemId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCartDisplay();
    showNotification('Đã thêm vào giỏ hàng!');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
    renderCartModal();
}

function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartDisplay();
            renderCartModal();
        }
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    updateOrderSummary();
}

function updateOrderSummary() {
    const orderItems = document.getElementById('orderItems');
    const orderTotal = document.getElementById('orderTotal');

    if (cart.length === 0) {
        orderItems.innerHTML = '<p style="color: #999;">Chưa có món nào trong giỏ hàng</p>';
        orderTotal.textContent = '0đ';
        return;
    }

    orderItems.innerHTML = cart.map(item => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
            <span>${item.name} x ${item.quantity}</span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    orderTotal.textContent = formatPrice(total);
}

// Cart Modal
document.getElementById('cartIcon').addEventListener('click', openCartModal);

function openCartModal() {
    const modal = document.getElementById('cartModal');
    modal.classList.add('active');
    renderCartModal();
}

function closeCartModal() {
    const modal = document.getElementById('cartModal');
    modal.classList.remove('active');
}

function renderCartModal() {
    const cartModalBody = document.getElementById('cartModalBody');

    if (cart.length === 0) {
        cartModalBody.innerHTML = '<p style="text-align: center; padding: 40px; color: #999;">Giỏ hàng của bạn đang trống</p>';
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartModalBody.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 20px;">
            ${cart.map(item => `
                <div style="display: flex; gap: 15px; padding: 15px; background: #f9f9f9; border-radius: 10px;">
                    <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
                    <div style="flex: 1;">
                        <h4 style="margin-bottom: 5px;">${item.name}</h4>
                        <p style="color: var(--primary-color); font-weight: 600;">${formatPrice(item.price)}</p>
                        <div style="display: flex; align-items: center; gap: 10px; margin-top: 10px;">
                            <button onclick="updateQuantity(${item.id}, -1)" style="width: 30px; height: 30px; border: 1px solid #ddd; background: white; border-radius: 5px; cursor: pointer;">-</button>
                            <span style="font-weight: 600;">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" style="width: 30px; height: 30px; border: 1px solid #ddd; background: white; border-radius: 5px; cursor: pointer;">+</button>
                            <button onclick="removeFromCart(${item.id})" style="margin-left: auto; color: #dc3545; border: none; background: none; cursor: pointer;">
                                <i class="fas fa-trash"></i> Xóa
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
            <div style="display: flex; justify-content: space-between; font-size: 1.3rem; font-weight: 700; color: var(--primary-color); padding-top: 20px; border-top: 2px solid #e0e0e0;">
                <span>Tổng cộng:</span>
                <span>${formatPrice(total)}</span>
            </div>
        </div>
    `;
}

function proceedToOrder() {
    closeCartModal();
    document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
}

// Product Modal
function openProductModal(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('productModalBody');

    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; align-items: start;">
            <div>
                <img src="${item.image}" alt="${item.name}" style="width: 100%; border-radius: 15px;">
            </div>
            <div>
                <h2 style="margin-bottom: 15px; color: var(--dark-color);">${item.name}</h2>
                <p style="color: var(--text-light); margin-bottom: 20px; line-height: 1.8;">${item.details}</p>
                <p style="font-size: 2rem; font-weight: 700; color: var(--primary-color); margin-bottom: 30px;">${formatPrice(item.price)}</p>
                <button onclick="addToCart(${item.id}); closeProductModal();" class="btn btn-primary btn-large" style="width: 100%;">
                    <i class="fas fa-shopping-cart"></i> Thêm Vào Giỏ Hàng
                </button>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
}

// Video Modal
function openVideoModal() {
    const modal = document.getElementById('videoModal');
    modal.classList.add('active');
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    modal.classList.remove('active');
}

// Gallery Modal
function openGalleryModal(index) {
    currentGalleryIndex = index;
    const modal = document.getElementById('galleryModal');
    displayGalleryImage();
    modal.classList.add('active');
}

function closeGalleryModal() {
    const modal = document.getElementById('galleryModal');
    modal.classList.remove('active');
}

function displayGalleryImage() {
    const modalBody = document.getElementById('galleryModalBody');
    const img = galleryImages[currentGalleryIndex];
    modalBody.innerHTML = `
        <img src="${img.src}" alt="${img.alt}" style="max-width: 100%; max-height: 80vh; border-radius: 15px;">
    `;
}

function navigateGallery(direction) {
    currentGalleryIndex += direction;
    if (currentGalleryIndex < 0) {
        currentGalleryIndex = galleryImages.length - 1;
    } else if (currentGalleryIndex >= galleryImages.length) {
        currentGalleryIndex = 0;
    }
    displayGalleryImage();
}

// Order Form
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert('Vui lòng chọn món trước khi đặt hàng!');
        return;
    }

    const formData = {
        name: document.getElementById('customerName').value,
        phone: document.getElementById('customerPhone').value,
        address: document.getElementById('customerAddress').value,
        orderType: document.getElementById('orderType').value,
        branch: document.getElementById('orderBranch').value,
        note: document.getElementById('orderNote').value,
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };

    console.log('Order submitted:', formData);

    const confirmationModal = document.getElementById('confirmationModal');
    confirmationModal.classList.add('active');

    document.getElementById('orderForm').reset();
    cart = [];
    updateCartDisplay();
});

function closeConfirmationModal() {
    const modal = document.getElementById('confirmationModal');
    modal.classList.remove('active');
}

// Reviews Carousel
function moveReviewCarousel(direction) {
    const container = document.getElementById('reviewsContainer');
    const scrollAmount = 380;
    container.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

// Branch Functions
function findNearestBranch() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                showNotification('Đang tìm chi nhánh gần bạn...');
                setTimeout(() => {
                    showNotification('Chi nhánh gần nhất: Chi nhánh Hoàng Mai');
                }, 1000);
            },
            (error) => {
                alert('Không thể xác định vị trí của bạn. Vui lòng bật GPS và thử lại.');
            }
        );
    } else {
        alert('Trình duyệt của bạn không hỗ trợ định vị.');
    }
}

function selectBranch(value) {
    if (value) {
        showNotification('Đã chọn chi nhánh');
    }
}

// Utility Functions
function formatPrice(price) {
    return price.toLocaleString('vi-VN') + 'đ';
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
        color: white;
        padding: 15px 25px;
        border-radius: 50px;
        box-shadow: var(--shadow-lg);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Close modals when clicking outside
window.addEventListener('click', function(e) {
    const cartModal = document.getElementById('cartModal');
    const productModal = document.getElementById('productModal');
    const videoModal = document.getElementById('videoModal');
    const galleryModal = document.getElementById('galleryModal');
    const promoPopup = document.getElementById('promoPopup');
    
    if (e.target === cartModal) {
        closeCartModal();
    }
    if (e.target === productModal) {
        closeProductModal();
    }
    if (e.target === videoModal) {
        closeVideoModal();
    }
    if (e.target === galleryModal) {
        closeGalleryModal();
    }
    if (e.target === promoPopup) {
        closePromoPopup();
    }
});
