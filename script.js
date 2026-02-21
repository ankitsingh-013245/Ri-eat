// ========================================
// RI-EAT SHOPPING CART SYSTEM
// ========================================

// ââ Admin Backend Sync ââââââââââââââââââââââââââââââââââââââââââââââââââââââââ
// Paste your Google Apps Script Web App URL here after following SETUP-GUIDE.md
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyLqOuDKFL0-MjbJ_62JdecXXeVdZGBkHulEJV2HBJmAt00JCmKO5IIsgzMzEEGVAUDWQ/exec';

/**
 * Silently syncs an order to the Google Sheets admin backend.
 * Fire-and-forget: a network failure will NEVER affect the customer-facing UI.
 * @param {Object} orderData - The complete order payload to send.
 */
async function syncOrderToBackend(orderData) {
    if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL === 'YOUR_APPS_SCRIPT_WEB_APP_URL_HERE') {
        console.info('[Ri-eat] Admin sync not configured. See SETUP-GUIDE.md.');
        return;
    }
    try {
        const response = await fetch(APPS_SCRIPT_URL, {
            method: 'POST',
            body: JSON.stringify(orderData),
            headers: { 'Content-Type': 'text/plain' } // text/plain avoids CORS preflight
        });
        const result = await response.json();
        if (result.success) {
            console.info('[Ri-eat] Order synced to admin backend:', orderData.orderId);
        } else {
            console.warn('[Ri-eat] Order sync returned error:', result.error);
        }
    } catch (err) {
        console.warn('[Ri-eat] Order sync failed (network):', err.message);
    }
}
// âââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ

// Product Data
const productData = {
    'protein-bars': {
        name: 'Protein Bars',
        products: [
            {
                id: 'pb1',
                name: 'Jaggery Protein Bar',
                price: 299,
                specs: '20g Protein &bull; Zero Added Sugar',
                badge: 'Top Rated',
                description: 'Premium protein bar made with natural jaggery and high-quality protein sources. Perfect for post-workout recovery.',
                images: [
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuDg-YtCggfM4L_qhBZxcfUvaTjE4U4_I-2oSC_7oi24cQWXCyihsFR2zET0g4SKh_vNaiSmyWAHxMLahrhtAAR3IolrKrpI_Hpye8x5cPP70l8CEmAHsU9E6H7VYB8bp2dF7GgkwOY_ImpIbRYLkjPho6HkJkqON17TV-eFnapML_PUS311WyObx62iRN6ss3kH1r8gheo_q4ViBAdkolZXPa9HBgB_N8WNXgqwxuO0X7zMpVEIhAMf2cr2ejMzyCQepy1UB9xSHZg',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuBsi3YUVh5QbDxSl-NA7H25sZM67T8mMMZgN6ZBobPpbsXB_QPa7-n86o1Gnn2XfkD9mdqpMeZOte7hJIwP8VF0Aepw5KuykPmh_quDhDEuQF74zhGaWOSpwdpfRbM6qWpJhyF1H2P5XRkj5gDDWTqOHpciSe7g1OWV-FH2a0sVy9GGF-oYin2Jnl_mpO15MvcTl6ZEKrkz6MCXmEZUhzwxg10WiIGr5eQVaAnqf1ru_GRHl28ajt8YkKzqdFWBntSKE6-eRTLvZk8'
                ]
            },
        ]
    },
    'healthy-ladoo': {
        name: 'Healthy Ladoo',
        products: [
            {
                id: 'hl1',
                name: 'Almond Jaggery Ladoo',
                price: 449,
                specs: 'Rich in Fiber &bull; Heart Healthy',
                badge: 'Organic',
                description: 'Traditional Indian sweet made healthy with almonds and natural jaggery. Perfect for festive occasions.',
                images: [
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuAQx9lBznjGqZn42RcYpsBdz7DuW3SxdzIeH1V4ftIy4x0SpW89lL-hz0ODP64xB-cp7cXpwyZFV1G-p6kg0N9MNiCARkiV8Evmx_h5o-o5dC05vXwJmOmLv4xF5l1F8VuEA_8QvDqse2QMYkrVv23Knz8U7PeivUvKcOCG-MoOP0CkxPVG63jQhXBB1dDQ8KUyGZZqiluhtfFbh81Yy6agtc_z-QYStgt6vUU88kl0IQxYSW3W90RTB0h2yYzUd0Gy1sW66nqT81A',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuCxuB-NBbT9N907ZvxyUs-hQ4kLM6FnIKrkXBKgjzBz-5WstfWXN0j7qMG6RITVadLsvSRsI8qwsRtMITahUk-SfhPR1vUKrnGEmILLP06Z2Did9Ou6xMtzJiSwkXSgXBR0buJWJdIe3fAdZWQMhMuizXTy56fxY0Mg2CuhqMrVDhJocVWMoB6pWQIZYpVWylicKHraW2bOGoc0JsF2_gZgbU2mp1yYsKFTNwjwz0twRCWz1kkM5nQ2_zlbiZEpiH7l-1C1SvcNzcY'
                ]
            }
        ]
    },
    'sattu-energy': {
        name: 'Sattu Energy Mix',
        products: [
            {
                id: 'se1',
                name: 'Classic Sattu Mix',
                price: 249,
                specs: 'High Protein &bull; Natural Energy',
                badge: 'Traditional',
                description: 'Traditional Bihar sattu mix packed with protein and natural energy.',
                images: [
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuCYmYJI8RhrtAVG3-IL9ZEJzO8R7QUZsWmrGuMEZASZA7ChVPXItsXu3jlSZ8y2vYMburBCbg164RmQI_neCFxl6LvElSCbhIOig-WzDssGeLWKkp8fdrMfV3X2etTS4jRDYp54kkConuhbgXP2ltjXBoP6XOOQ9543Htjb-eHwF5AiG0WXP6npDO9wT6Srhshg6gUS7NVfcEDjjiExt7TkpPQ3hc2n4GDfKpPcRPtyBrc9SP5yPFzOidcBIezXfwaI_ddHS-QXqw0',
                    'assets/sattu-product.png' //This image is add by me manually
                ]
            }
        ]
    },
    'granola': {
        name: 'Granola',
        products: [
            {
                id: 'gr1',
                name: 'Berry Nutty Granola',
                price: 599,
                specs: 'Anti-oxidant Rich &bull; Superfoods',
                badge: 'Limited',
                description: 'Premium granola with mixed berries and nuts. Perfect breakfast companion.',
                images: [
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuCXAgT5oi-y_pA6OugNKpuYhl8wrLqC7oBU3vCx5KI0Es0MljH1-JkVTzkb9iA735Lg2NFyjBY6xAD_qop5XCYtmKtmcoKT-mIvmjnMyOre8mTti1o8Jdpv7vdmqxfJeDPFFRyN7rydewGsqUTEjV0Y5JVDoVqnizra0B3Wa_sZtJa827pQQ0m-jwA_0n9ypMFdgPxQmv9YHe3f991v0omtAla2J4K7ZOlLJ0jaLvM-2CHZfsRv69uUwRcSyk-edb1vptA9Za_LjHQ',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuCQ4m_cVWF7s6K57Z8ej6l23YyTkfO2Fe2UOlxtW6eKL40jeLCIC1C7oxoJr7zS3lbB8IMFECRtkLZLvwgHLCK8rX0E8uTchcUATSJ9SnhxBCYSZFQb3eR8CS1D2-GS3_9lJIFCo3UlTNeZdQiixLOicHxbiRoRIPCteQunUpJHZrIre5goxP8GAECTTcdTEAxEgQ99EbaLNl4sbLQMXHqwMzp6377OcaeAKUiJgJ0FtkI49zgOsJqX3JJvxlvwTLM43SRfZiwpA9Y'
                ]
            }
        ]
    },
};

// Shopping Cart
let shoppingCart = [];
let currentCategory = null;
let currentProductIndex = 0;
let currentImageIndex = 0;

// DOM Elements
const modal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.querySelector('.modal-overlay');
const categoryCards = document.querySelectorAll('.category-card');
const navCartBadge = document.getElementById('navCartBadge');
const navCartBtn = document.getElementById('navCartBtn');

// Modal Elements
const modalProductImage = document.getElementById('modalProductImage');
const modalProductTitle = document.getElementById('modalProductTitle');
const modalProductSpecs = document.getElementById('modalProductSpecs');
const modalBadge = document.getElementById('modalBadge');
const modalPrice = document.getElementById('modalPrice');
const modalDescription = document.getElementById('modalDescription');
const modalQuantity = document.getElementById('modalQuantity');
const modalTotalPrice = document.getElementById('modalTotalPrice');
const carouselPrev = document.querySelector('.carousel-prev');
const carouselNext = document.querySelector('.carousel-next');
const carouselIndicators = document.getElementById('carouselIndicators');

// Quantity Controls
const increaseQty = document.getElementById('increaseQty');
const decreaseQty = document.getElementById('decreaseQty');
const addToCartBtn = document.getElementById('addToCartBtn');

// Cart Elements
const cartItemsDisplay = document.getElementById('cartItemsDisplay');
const cartSummary = document.getElementById('cartSummary');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');
const customerInfoSection = document.getElementById('customerInfoSection');
const confirmOrderBtn = document.getElementById('confirmOrderBtn');

// ========================================
// NAVIGATION & MENU
// ========================================
// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link, .btn-primary');
navLinks.forEach(link => {
    link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
    });
});

// Close menu when clicking outside
document.addEventListener('click', function (event) {
    if (!navMenu.contains(event.target) && !hamburger.contains(event.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
});

// ========================================
// MODAL FUNCTIONS
// ========================================
function openModal(categoryKey) {
    currentCategory = categoryKey;
    currentProductIndex = 0;
    currentImageIndex = 0;
    loadProductInModal();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    modalQuantity.value = 1;
}

function loadProductInModal() {
    const category = productData[currentCategory];
    const product = category.products[currentProductIndex];

    // Update modal content
    modalProductTitle.textContent = product.name;
    modalProductSpecs.textContent = product.specs;
    modalBadge.textContent = product.badge;
    modalPrice.textContent = `₹${product.price}`;
    modalDescription.textContent = product.description;
    modalProductImage.src = product.images[currentImageIndex];

    // Reset quantity
    modalQuantity.value = 1;
    updateModalTotal();

    // Update carousel indicators
    updateCarouselIndicators(product.images.length);

    // Show/hide carousel buttons based on product count
    const hasMultipleImages = product.images.length > 1;
    carouselPrev.style.display = hasMultipleImages ? 'flex' : 'none';
    carouselNext.style.display = hasMultipleImages ? 'flex' : 'none';
}

function updateCarouselIndicators(imageCount) {
    carouselIndicators.innerHTML = '';
    for (let i = 0; i < imageCount; i++) {
        const dot = document.createElement('div');
        dot.className = `indicator-dot ${i === currentImageIndex ? 'active' : ''}`;
        dot.addEventListener('click', () => {
            currentImageIndex = i;
            updateProductImage();
        });
        carouselIndicators.appendChild(dot);
    }
}

function updateProductImage() {
    const product = productData[currentCategory].products[currentProductIndex];
    modalProductImage.src = product.images[currentImageIndex];
    updateCarouselIndicators(product.images.length);
}

function nextProduct() {
    const category = productData[currentCategory];
    currentProductIndex = (currentProductIndex + 1) % category.products.length;
    currentImageIndex = 0;
    loadProductInModal();
}

function prevProduct() {
    const category = productData[currentCategory];
    currentProductIndex = currentProductIndex === 0 ? category.products.length - 1 : currentProductIndex - 1;
    currentImageIndex = 0;
    loadProductInModal();
}

function nextImage() {
    const product = productData[currentCategory].products[currentProductIndex];
    currentImageIndex = (currentImageIndex + 1) % product.images.length;
    updateProductImage();
}

function prevImage() {
    const product = productData[currentCategory].products[currentProductIndex];
    currentImageIndex = currentImageIndex === 0 ? product.images.length - 1 : currentImageIndex - 1;
    updateProductImage();
}

function updateModalTotal() {
    const product = productData[currentCategory].products[currentProductIndex];
    const quantity = parseInt(modalQuantity.value);
    const total = product.price * quantity;
    modalTotalPrice.textContent = total;
}

// ========================================
// SHOPPING CART FUNCTIONS
// ========================================
function addToCart() {
    const product = productData[currentCategory].products[currentProductIndex];
    const quantity = parseInt(modalQuantity.value);

    // Check if product already in cart
    const existingItemIndex = shoppingCart.findIndex(item => item.id === product.id);

    if (existingItemIndex > -1) {
        shoppingCart[existingItemIndex].quantity += quantity;
    } else {
        shoppingCart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            image: product.images[0]
        });
    }

    updateCartDisplay();
    closeModal();

    // Show success message
    showNotification('Product added to cart!');
}

function removeFromCart(productId) {
    shoppingCart = shoppingCart.filter(item => item.id !== productId);
    updateCartDisplay();
}

function updateCartItemQuantity(productId, newQuantity) {
    const item = shoppingCart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCartDisplay();
        }
    }
}

function updateCartDisplay() {
    // Update navbar cart badge
    const totalItems = shoppingCart.reduce((sum, item) => sum + item.quantity, 0);
    navCartBadge.textContent = totalItems;
    if (totalItems > 0) {
        navCartBadge.classList.add('visible');
        navCartBadge.classList.remove('pop');
        void navCartBadge.offsetWidth; // force reflow
        navCartBadge.classList.add('pop');
    } else {
        navCartBadge.classList.remove('visible', 'pop');
    }
    if (shoppingCart.length === 0) {
        cartItemsDisplay.innerHTML = `
            <p class="empty-cart-message" style="color: #94a3b8; text-align: center; padding: 2rem;">
                Your cart is empty. Click on any category to add products!
            </p>
        `;
        cartSummary.style.display = 'none';
        customerInfoSection.style.display = 'none';
        confirmOrderBtn.style.display = 'none';
    } else {
        let cartHTML = '';
        let subtotal = 0;

        shoppingCart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            cartHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4 class="cart-item-name">${item.name}</h4>
                        <p class="cart-item-price">₹${item.price} each</p>
                    </div>
                    <div class="cart-item-controls">
                        <div class="cart-quantity-controls">
                            <button class="cart-qty-btn" onclick="updateCartItemQuantity('${item.id}', ${item.quantity - 1})">
                                <span class="material-symbols-outlined">remove</span>
                            </button>
                            <span class="cart-qty-display">${item.quantity}</span>
                            <button class="cart-qty-btn" onclick="updateCartItemQuantity('${item.id}', ${item.quantity + 1})">
                                <span class="material-symbols-outlined">add</span>
                            </button>
                        </div>
                        <button class="cart-remove-btn" onclick="removeFromCart('${item.id}')">
                            <span class="material-symbols-outlined">delete</span>
                        </button>
                    </div>
                    <p class="cart-item-total">₹${itemTotal}</p>
                </div>
            `;
        });

        cartItemsDisplay.innerHTML = cartHTML;
        cartSubtotal.textContent = `₹${subtotal}`;
        cartTotal.textContent = `₹${subtotal}`;
        cartSummary.style.display = 'block';
        customerInfoSection.style.display = 'block';
        confirmOrderBtn.style.display = 'block';
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// ========================================
// EVENT LISTENERS
// ========================================

// Category Card Clicks
categoryCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        const categories = ['protein-bars', 'healthy-ladoo', 'sattu-energy', 'granola'];
        openModal(categories[index]);
    });
});

// ========================================
// ORDER NOW BUTTON &mdash; TOAST + SCROLL LOGIC
// ========================================
function showToastAndScroll() {
    if (shoppingCart.length > 0) {
        document.getElementById('preorder').scrollIntoView({ behavior: 'smooth' });
        return;
    }
    const toast = document.getElementById('toastNotification');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
    setTimeout(() => {
        document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

document.querySelectorAll('a[href="#preorder"].btn-primary, .hero-buttons .btn-primary').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        // Close mobile menu if open
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
        showToastAndScroll();
    });
});

// Nav Cart Icon &mdash; scroll to order form
navCartBtn.addEventListener('click', () => {
    if (shoppingCart.length === 0) {
        document.getElementById('preorder').scrollIntoView({ behavior: 'smooth' });
    } else {
        document.querySelector('.order-form-wrapper').scrollIntoView({ behavior: 'smooth' });
    }
    // Close mobile menu if open
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.classList.remove('menu-open');
});

// Modal Close
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Carousel Navigation
carouselNext.addEventListener('click', (e) => {
    e.stopPropagation();
    const product = productData[currentCategory].products[currentProductIndex];
    if (product.images.length > 1) {
        nextImage();
    } else {
        nextProduct();
    }
});

carouselPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    const product = productData[currentCategory].products[currentProductIndex];
    if (product.images.length > 1) {
        prevImage();
    } else {
        prevProduct();
    }
});

// Quantity Controls
increaseQty.addEventListener('click', () => {
    modalQuantity.value = parseInt(modalQuantity.value) + 1;
    updateModalTotal();
});

decreaseQty.addEventListener('click', () => {
    if (parseInt(modalQuantity.value) > 1) {
        modalQuantity.value = parseInt(modalQuantity.value) - 1;
        updateModalTotal();
    }
});

modalQuantity.addEventListener('input', updateModalTotal);

// Add to Cart Button
addToCartBtn.addEventListener('click', addToCart);

// ========================================
// SUCCESS POPUP & SOUND
// ========================================
function playSuccessSound() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();

        // Cheerful two-tone chime: C5 &rarr; E5 &rarr; G5
        const notes = [523.25, 659.25, 783.99];
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.type = 'sine';
            osc.frequency.value = freq;
            const startAt = ctx.currentTime + i * 0.15;
            gain.gain.setValueAtTime(0, startAt);
            gain.gain.linearRampToValueAtTime(0.25, startAt + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.5);
            osc.start(startAt);
            osc.stop(startAt + 0.55);
        });
    } catch (e) {
        // Web Audio not supported &mdash; silent fallback
    }
}

function openSuccessPopup() {
    document.getElementById('orderSuccessOverlay').classList.add('active');
    document.getElementById('orderSuccessPopup').classList.add('active');
    document.body.style.overflow = 'hidden';

    // Re-trigger SVG animations by removing + re-adding active class
    const popup = document.getElementById('orderSuccessPopup');
    const circle = popup.querySelector('.success-circle');
    const check = popup.querySelector('.success-check');
    circle.style.animation = 'none';
    check.style.animation = 'none';
    void popup.offsetWidth; // reflow
    circle.style.animation = '';
    check.style.animation = '';

    playSuccessSound();
}

function closeSuccessPopup() {
    document.getElementById('orderSuccessOverlay').classList.remove('active');
    document.getElementById('orderSuccessPopup').classList.remove('active');
    document.body.style.overflow = '';
}

// ========================================
// INLINE FIELD VALIDATION HELPERS
// ========================================
function showFieldError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    input.classList.add('invalid');
    error.classList.add('visible');
}

function clearFieldError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    input.classList.remove('invalid');
    error.classList.remove('visible');
}

// Clear errors on input (name & address)
['customerName', 'customerAddress'].forEach(id => {
    const errorId = 'error' + id.charAt(0).toUpperCase() + id.slice(1);
    document.getElementById(id).addEventListener('input', () => {
        if (document.getElementById(id).value.trim()) {
            clearFieldError(id, errorId);
        }
    });
});

// ââ Phone Number: enforce +91 prefix + digits only ââââââââââââââââââââââââââââ
(function () {
    const phoneInput = document.getElementById('customerPhone');
    const PREFIX = '+91';

    // On every input event: keep +91 locked, allow only digits after it
    phoneInput.addEventListener('input', function () {
        let raw = this.value;

        // Always ensure prefix is intact
        if (!raw.startsWith(PREFIX)) {
            raw = PREFIX + raw.replace(/^\+91/, '').replace(/^\+9?/, '').replace(/^\+?/, '');
        }

        // Strip everything after +91 that isn't a digit
        const digits = raw.slice(PREFIX.length).replace(/\D/g, '');
        this.value = PREFIX + digits;

        // Clear error once user is typing valid digits
        if (digits.length > 0) clearFieldError('customerPhone', 'errorCustomerPhone');
    });

    // Prevent cursor from going before +91 (don't let user delete the prefix)
    phoneInput.addEventListener('keydown', function (e) {
        const minPos = PREFIX.length;
        const atPrefix = this.selectionStart <= minPos && this.selectionEnd <= minPos;

        if (atPrefix && (e.key === 'Backspace' || e.key === 'Delete')) {
            e.preventDefault();
        }
    });

    // On focus: move caret to end so user types after +91
    phoneInput.addEventListener('focus', function () {
        const len = this.value.length;
        setTimeout(() => this.setSelectionRange(len, len), 0);
    });
})();
// âââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ

// Confirm Order Button
confirmOrderBtn.addEventListener('click', () => {
    const customerName = document.getElementById('customerName').value.trim();
    const customerPhone = document.getElementById('customerPhone').value.trim();
    const customerAddress = document.getElementById('customerAddress').value.trim();

    // Per-field inline validation
    let hasError = false;
    if (!customerName) { showFieldError('customerName', 'errorCustomerName'); hasError = true; }
    else { clearFieldError('customerName', 'errorCustomerName'); }
    if (!customerPhone || customerPhone.replace(/\D/g, '').length < 12) {
        showFieldError('customerPhone', 'errorCustomerPhone'); hasError = true;
    } else { clearFieldError('customerPhone', 'errorCustomerPhone'); }
    if (!customerAddress) { showFieldError('customerAddress', 'errorCustomerAddress'); hasError = true; }
    else { clearFieldError('customerAddress', 'errorCustomerAddress'); }
    if (hasError) return;

    if (shoppingCart.length === 0) return;

    // Build invoice data (same as before)
    const now = new Date();
    const orderId = 'RI-' + String(Date.now()).slice(-8) + Math.random().toString(36).slice(2, 5).toUpperCase();
    const dateStr = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) +
        ' at ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

    document.getElementById('invoiceOrderId').textContent = 'Order #' + orderId;
    document.getElementById('invoiceDate').textContent = dateStr;
    document.getElementById('invoiceCustomerName').textContent = customerName;
    document.getElementById('invoiceCustomerPhone').textContent = customerPhone;
    document.getElementById('invoiceCustomerAddress').textContent = customerAddress;

    let tableRows = '';
    let total = 0;
    const cartSnapshot = shoppingCart.map(item => ({ ...item })); // snapshot before clearing
    shoppingCart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        tableRows += `
            <tr>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
                <td>${item.quantity}</td>
                <td>₹${itemTotal}</td>
            </tr>
        `;
    });
    document.getElementById('invoiceItemsBody').innerHTML = tableRows;
    document.getElementById('invoiceSubtotal').textContent = '₹' + total;
    document.getElementById('invoiceGrandTotal').textContent = '₹' + total;

    // ââ SYNC TO ADMIN BACKEND (fire-and-forget) ââââââââââââââââââââââââââââââ
    syncOrderToBackend({
        orderId,
        timestamp: now.toISOString(),
        name: customerName,
        phone: customerPhone,
        address: customerAddress,
        items: cartSnapshot.map(i => ({ name: i.name, price: i.price, quantity: i.quantity })),
        total
    });
    // ââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ

    // Clear cart
    shoppingCart = [];
    updateCartDisplay();
    document.getElementById('customerName').value = '';
    document.getElementById('customerPhone').value = '';
    document.getElementById('customerAddress').value = '';
    clearFieldError('customerName', 'errorCustomerName');
    clearFieldError('customerPhone', 'errorCustomerPhone');
    clearFieldError('customerAddress', 'errorCustomerAddress');

    // Show success popup (invoice modal opens only when user clicks Download Invoice)
    openSuccessPopup();
});

// ========================================
// SUCCESS POPUP &mdash; CLOSE & VIEW INVOICE
// ========================================
document.getElementById('successCloseBtn').addEventListener('click', closeSuccessPopup);
document.getElementById('orderSuccessOverlay').addEventListener('click', closeSuccessPopup);

document.getElementById('successDownloadInvoiceBtn').addEventListener('click', () => {
    closeSuccessPopup();
    // Small delay so success popup fades before invoice modal appears
    setTimeout(() => {
        document.getElementById('invoiceModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }, 320);
});

// ========================================
// INVOICE MODAL &mdash; CLOSE & DOWNLOAD
// ========================================
document.getElementById('invoiceCloseBtn').addEventListener('click', () => {
    document.getElementById('invoiceModal').classList.remove('active');
    document.body.style.overflow = '';
});
document.getElementById('invoiceModalOverlay').addEventListener('click', () => {
    document.getElementById('invoiceModal').classList.remove('active');
    document.body.style.overflow = '';
});

document.getElementById('invoiceDownloadBtn').addEventListener('click', () => {
    const invoiceContent = document.getElementById('invoiceContent');
    const orderId = document.getElementById('invoiceOrderId').textContent.replace('Order #', '');

    // Build a standalone HTML invoice for download
    const invoiceHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Ri-eat Invoice - ${orderId}</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: Arial, sans-serif; background: #fff; padding: 40px; color: #1e1e1e; }
  .header { display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; }
  .brand-name { font-size:28px; font-weight:900; color:#1a180b; }
  .brand-tag { font-size:13px; color:#666; }
  .order-title { font-size:22px; font-weight:700; color:#2e7d32; text-align:right; }
  .order-id { font-size:13px; color:#666; text-align:right; }
  .divider { border:none; border-top:2px solid #f0f0f0; margin:20px 0; }
  .bill-to-label { font-size:11px; font-weight:700; color:#999; letter-spacing:2px; text-transform:uppercase; margin-bottom:6px; }
  .cust-name { font-size:17px; font-weight:700; }
  .cust-phone, .cust-loc { font-size:14px; color:#555; }
  table { width:100%; border-collapse:collapse; margin-top:16px; }
  thead tr { background:#1a180b; color:#f4d125; }
  thead th { padding:12px 16px; text-align:left; font-size:13px; letter-spacing:1px; text-transform:uppercase; }
  tbody tr:nth-child(even) { background:#f9f9f9; }
  tbody td { padding:12px 16px; font-size:14px; border-bottom:1px solid #eee; }
  .totals { margin-top:16px; }
  .tot-row { display:flex; justify-content:space-between; padding:6px 0; font-size:14px; color:#555; }
  .grand { font-size:18px; font-weight:800; color:#1a180b; border-top:3px solid #1a180b; padding-top:12px; margin-top:8px; }
  .free { color:#2e7d32; font-weight:600; }
  .note { background:#f9f9f9; border-left:4px solid #f4d125; padding:14px 16px; margin-top:24px; font-size:13px; color:#555; }
  .thank-you { text-align:center; font-size:16px; font-weight:700; color:#1a180b; margin-top:28px; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand-name">Ri-eat</div>
      <div class="brand-tag">Premium Clean Snacks Â· hello@ri-eat.com Â· +91 6299917902</div>
    </div>
    <div>
      <div class="order-title">ORDER CONFIRMED</div>
      <div class="order-id">${document.getElementById('invoiceOrderId').textContent}</div>
      <div class="order-id">${document.getElementById('invoiceDate').textContent}</div>
    </div>
  </div>
  <hr class="divider">
  <div class="bill-to-label">Bill To</div>
  <div class="cust-name">${document.getElementById('invoiceCustomerName').textContent}</div>
  <div class="cust-phone">${document.getElementById('invoiceCustomerPhone').textContent}</div>
  <div class="cust-loc">${document.getElementById('invoiceCustomerAddress').textContent}</div>
  <table>
    <thead><tr><th>Item</th><th>Price</th><th>Qty</th><th>Total</th></tr></thead>
    <tbody>${document.getElementById('invoiceItemsBody').innerHTML}</tbody>
  </table>
  <hr class="divider">
  <div class="totals">
    <div class="tot-row"><span>Subtotal</span><span>${document.getElementById('invoiceSubtotal').textContent}</span></div>
    <div class="tot-row"><span>Delivery</span><span class="free">FREE</span></div>
    <div class="tot-row grand"><span>Grand Total</span><span>${document.getElementById('invoiceGrandTotal').textContent}</span></div>
  </div>
  <div class="note">No payment required today. Our team will contact you shortly to confirm your order.</div>
  <div class="thank-you">Thank you for choosing Ri-eat! &#127807;</div>
</body></html>`;

    const blob = new Blob([invoiceHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Ri-eat-Invoice-${orderId}.html`;
    a.click();
    URL.revokeObjectURL(url);
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeModal();
        } else if (e.key === 'ArrowRight') {
            nextImage();
        } else if (e.key === 'ArrowLeft') {
            prevImage();
        }
    }
});
// ========== PRE-ORDER POPUP FLOW ==========

const preorderProducts = {
    'protein-bar': {
        name: 'Jaggery Protein Bar',
        badge: 'Top Rated',
        price: '₹299',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDg-YtCggfM4L_qhBZxcfUvaTjE4U4_I-2oSC_7oi24cQWXCyihsFR2zET0g4SKh_vNaiSmyWAHxMLahrhtAAR3IolrKrpI_Hpye8x5cPP70l8CEmAHsU9E6H7YB8bp2dF7GgkwOY_ImpIbRYLkjPho6HkJkqON17TV-eFnapML_PUS311WyObx62iRN6ss3kH1r8gheo_q4ViBAdkolZXPa9HBgB_N8WNXgqwxuO0X7zMpVEIhAMf2cr2ejMzyCQepy1UB9xSHZg',
        desc: 'A high-protein, no-added-sugar bar sweetened with organic jaggery. Packed with 20g protein, made from whole-food ingredients &mdash; the perfect guilt-free snack for your fitness journey.'
    },
    'almond-ladoo': {
        name: 'Almond Jaggery Ladoo',
        badge: 'Organic',
        price: '₹449',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQx9lBznjGqZn42RcYpsBdz7DuW3SxdzIeH1V4ftIy4x0SpW89lL-hz0ODP64xB-cp7cXpwyZFV1G-p6kg0N9MNiCARkiV8Evmx_h5o-o5dC05vXwJmOmLv4xF5l1F8VuEA_8QvDqse2QMYkrVv23Knz8U7PeivUvKcOCG-MoOP0CkxPVG63jQhXBB1dDQ8KUyGZZqiluhtfFbh81Yy6agtc_z-QYStgt6vUU88kl0IQxYSW3W90RTB0h2yYzUd0Gy1sW66nqT81A',
        desc: 'Traditional ladoos made with premium almonds, pure jaggery, and ghee &mdash; rich in heart-healthy fats and fibre. A delicious bite of authentic Indian nutrition without any artificial sweeteners.'
    },
    'berry-granola': {
        name: 'Berry Nutty Granola',
        badge: 'Limited',
        price: '₹599',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXAgT5oi-y_pA6OugNKpuYhl8wrLqC7oBU3vCx5KI0Es0MljH1-JkVTzkb9iA735Lg2NFyjBY6xAD_qop5XCYtmKtmcoKT-mIvmjnMyOre8mTti1o8Jdpv7vdmqxfJeDPFFRyN7rydewGsqUTEjV0Y5JVDoVqnizra0B3Wa_sZtJa827pQQ0m-jwA_0n9ypMFdgPxQmv9YHe3f991v0omtAla2J4K7ZOlLJ0jaLvM-2CHZfsRv69uUwRcSyk-edb1vptA9Za_LjHQ',
        desc: 'A superfood blend of mixed berries, nuts, seeds, and oats &mdash; slow-roasted with honey and cinnamon. Loaded with antioxidants, fibre, and natural energy. Limited batch only!'
    }
};

// DOM refs
const poStep1 = document.getElementById('poStep1');
const poStep2 = document.getElementById('poStep2');
const poStep3 = document.getElementById('poStep3');

let currentPreorderKey = null;

// ââ Step 1: Open on Pre-Order button click âââââââââââââââââââââââââââââââââ
document.querySelectorAll('[data-preorder]').forEach(btn => {
    btn.addEventListener('click', () => {
        currentPreorderKey = btn.dataset.preorder;
        poStep1.classList.add('po-show');
    });
});

// ââ Step 1 &rarr; Yes ââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ
document.getElementById('poYesBtn').addEventListener('click', () => {
    const product = preorderProducts[currentPreorderKey];
    if (!product) return;

    document.getElementById('poProductImg').src = product.image;
    document.getElementById('poProductImg').alt = product.name;
    document.getElementById('poProductBadge').textContent = product.badge;
    document.getElementById('poProductName').textContent = product.name;
    document.getElementById('poProductDesc').textContent = product.desc;
    document.getElementById('poProductPrice').textContent = product.price;

    poStep1.classList.remove('po-show');
    poStep2.classList.add('po-show');
});

// ââ Step 1 &rarr; No âââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ
document.getElementById('poNoBtn').addEventListener('click', () => {
    poStep1.classList.remove('po-show');
    currentPreorderKey = null;
});

// ââ Step 2 &rarr; Back âââââââââââââââââââââââââââââââââââââââââââââââââââââââââ
document.getElementById('poBackBtn').addEventListener('click', () => {
    poStep2.classList.remove('po-show');
    poStep1.classList.add('po-show');
});

//Step 2 &rarr; Confirm 
document.getElementById('poConfirmBtn').addEventListener('click', () => {
    poStep2.classList.remove('po-show');
    poStep3.classList.add('po-show');

    // Trigger success SVG animation
    const ring = document.getElementById('poSuccessRing');
    ring.classList.remove('animate');
    void ring.offsetWidth; // reflow to restart animation
    ring.classList.add('animate');

    // Play a pleasant chime using Web Audio API
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const playTone = (freq, startTime, duration, gainVal) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + startTime);
            gain.gain.setValueAtTime(0, ctx.currentTime + startTime);
            gain.gain.linearRampToValueAtTime(gainVal, ctx.currentTime + startTime + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startTime + duration);
            osc.start(ctx.currentTime + startTime);
            osc.stop(ctx.currentTime + startTime + duration);
        };
        playTone(523.25, 0.00, 0.3, 0.3);  // C5
        playTone(659.25, 0.15, 0.3, 0.3);  // E5
        playTone(783.99, 0.30, 0.5, 0.35); // G5
    } catch (_) { /* audio not supported &mdash; silent fallback */ }
});

// Step 3 &rarr; Done 
document.getElementById('poDoneBtn').addEventListener('click', () => {
    poStep3.classList.remove('po-show');
    currentPreorderKey = null;
});

// Close on overlay click 
[poStep1, poStep2, poStep3].forEach(overlay => {
    overlay.addEventListener('click', e => {
        if (e.target === overlay) {
            overlay.classList.remove('po-show');
            if (overlay === poStep3) {
                document.getElementById('poSuccessRing').classList.remove('animate');
            }
        }
    });
});

//  ESC key closes any open popup 
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        [poStep1, poStep2, poStep3].forEach(o => o.classList.remove('po-show'));
    }
});
// ==========================================================================

