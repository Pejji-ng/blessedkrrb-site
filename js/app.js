document.addEventListener('DOMContentLoaded', () => {
    const BKBC_WHATSAPP_NUMBER = "{{BKBC_WHATSAPP_NUMBER}}"; 

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Intersection Observer for Fade Up Animations
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-fade-up').forEach(el => observer.observe(el));

    // Interactive Grading Accordion
    const gradeBoxes = document.querySelectorAll('.grade-box');
    gradeBoxes.forEach(box => {
        box.addEventListener('click', () => {
            gradeBoxes.forEach(b => {
                b.classList.remove('active');
                b.querySelector('.grade-content').style.maxHeight = null;
            });
            box.classList.add('active');
            const content = box.querySelector('.grade-content');
            content.style.maxHeight = content.scrollHeight + "px";
        });
    });

    const firstContent = document.querySelector('.grade-box.active .grade-content');
    if(firstContent) {
        firstContent.style.maxHeight = firstContent.scrollHeight + "px";
    }

    // WhatsApp logic
    const openWhatsApp = (message) => {
        window.open(`https://wa.me/${BKBC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    };

    const wholesaleBtn = document.querySelector('.wholesale-request');
    if (wholesaleBtn) {
        wholesaleBtn.addEventListener('click', () => openWhatsApp(`Hello BKBC Wholesale! I am a vendor looking to make a bulk B2B purchase. I want to request the factory-direct catalog and discuss MOQs.`));
    }

    const floatingBtn = document.getElementById('floating-btn');
    if(floatingBtn) {
        floatingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openWhatsApp(`Hello BKBC! I have a general inquiry about your hair collections.`);
        });
    }

    // Cookie Banner Logic
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookies = document.getElementById('accept-cookies');
    if (cookieBanner && acceptCookies) {
        if (!localStorage.getItem('cookiesAccepted')) {
            setTimeout(() => { cookieBanner.classList.add('show'); }, 1000);
        }
        acceptCookies.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'true');
            cookieBanner.classList.remove('show');
        });
    }

    // --- TIER 3 CART STATE MANAGEMENT ---
    let cart = [];
    const cartOverlay = document.getElementById('cart-overlay');
    const openCartBtn = document.getElementById('open-cart');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const payAmountSpan = document.getElementById('pay-amount');
    
    // Toggle Cart Drawer
    if(openCartBtn) openCartBtn.addEventListener('click', () => cartOverlay.classList.add('show'));
    if(closeCartBtn) closeCartBtn.addEventListener('click', () => cartOverlay.classList.remove('show'));
    if(cartOverlay) cartOverlay.addEventListener('click', (e) => { if (e.target === cartOverlay) cartOverlay.classList.remove('show'); });

    // Format Currency
    const formatNaira = (amount) => `₦${amount.toLocaleString()}`;

    // Render Cart Engine
    const renderCart = () => {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        const totalAmount = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        cartTotal.textContent = formatNaira(totalAmount);
        payAmountSpan.textContent = formatNaira(totalAmount);

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="cart-empty">Your cart is currently empty.</div>';
            return;
        }

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.img}" class="cart-item-img" alt="${item.title}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${formatNaira(item.price)}</div>
                    <div class="cart-item-actions">
                        <div class="qty-controls">
                            <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
                        </div>
                        <button class="remove-item" onclick="removeFromCart('${item.id}')">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    };

    // Global Window Methods for Inline HTML Calls
    window.updateQty = (id, change) => {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) window.removeFromCart(id);
            else renderCart();
        }
    };

    window.removeFromCart = (id) => {
        cart = cart.filter(i => i.id !== id);
        renderCart();
    };

    // Add to Cart Listeners
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const el = e.currentTarget;
            const id = el.getAttribute('data-id');
            const title = el.getAttribute('data-title');
            const price = parseInt(el.getAttribute('data-price'));
            const img = el.getAttribute('data-img');

            const existing = cart.find(i => i.id === id);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ id, title, price, img, quantity: 1 });
            }
            
            renderCart();
            cartOverlay.classList.add('show'); 
        });
    });

    // --- CHECKOUT SIMULATION LOGIC ---
    const modalOverlay = document.getElementById('modal-overlay');
    const checkoutBtn = document.getElementById('checkout-btn');
    const closeCheckoutBtn = document.getElementById('close-checkout');
    const checkoutForm = document.getElementById('checkout-form');
    const checkoutSuccess = document.getElementById('checkout-success');
    const checkoutFormContainer = document.getElementById('checkout-form-container');
    const payBtn = document.getElementById('pay-btn');

    if(checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                cartOverlay.classList.remove('show');
                modalOverlay.classList.add('show');
            } else {
                alert('Add something luxurious to your cart first!');
            }
        });
    }

    if(closeCheckoutBtn) closeCheckoutBtn.addEventListener('click', () => modalOverlay.classList.remove('show'));
    if(modalOverlay) modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) modalOverlay.classList.remove('show'); });

    if(checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            payBtn.textContent = 'Processing Payment...';
            payBtn.disabled = true;
            payBtn.style.opacity = '0.7';

            // Simulate the exact Paystack Payment Wait Time
            setTimeout(() => {
                checkoutFormContainer.style.display = 'none';
                checkoutSuccess.style.display = 'block';
                cart = []; 
                renderCart();
            }, 2500);
        });
    }

    // Initialize Empty
    renderCart();
});
