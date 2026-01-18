document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Smooth Scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Cart System
    let cart = JSON.parse(localStorage.getItem('giftfy_cart')) || [];

    const updateCartUI = () => {
        const cartCount = document.querySelector('.cart-count');
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const summaryItems = document.getElementById('summary-items');
        const summaryTotal = document.getElementById('summary-total');

        if (cartCount) cartCount.textContent = cart.length;

        let total = 0;
        let itemsHtml = '';

        if (cart.length === 0) {
            itemsHtml = '<p style="text-align: center; color: var(--text-muted); padding-top: 50px;">Your cart is empty.</p>';
        } else {
            cart.forEach((item, index) => {
                total += parseInt(item.price);
                itemsHtml += `
                    <div class="cart-item">
                        <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <p class="cart-item-price">₹${item.price}</p>
                            <span class="remove-item" data-index="${index}" style="color: var(--accent-rose); cursor: pointer; font-size: 0.8rem;">Remove</span>
                        </div>
                    </div>
                `;
            });
        }

        if (cartItemsContainer) cartItemsContainer.innerHTML = itemsHtml;
        if (cartTotal) cartTotal.textContent = `₹${total}`;
        if (summaryItems) summaryItems.innerHTML = itemsHtml;
        if (summaryTotal) summaryTotal.textContent = `₹${total}`;

        // Add listeners to remove buttons
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = btn.dataset.index;
                cart.splice(index, 1);
                localStorage.setItem('giftfy_cart', JSON.stringify(cart));
                updateCartUI();
            });
        });
    };

    const addToCart = (product) => {
        cart.push(product);
        localStorage.setItem('giftfy_cart', JSON.stringify(cart));
        updateCartUI();
        // Open cart modal if adding from index
        const cartModal = document.getElementById('cart-modal');
        if (cartModal) cartModal.classList.add('active');
    };

    // Cart Modal Toggle
    const cartIcon = document.getElementById('cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');

    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            cartModal.classList.add('active');
        });
    }

    if (closeCart) {
        closeCart.addEventListener('click', () => {
            cartModal.classList.remove('active');
        });
    }

    // Add to Cart Buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const product = {
                id: btn.dataset.id,
                name: btn.dataset.name,
                price: btn.dataset.price,
                img: btn.dataset.img
            };
            addToCart(product);
        });
    });

    // Buy Now Buttons
    document.querySelectorAll('.buy-now').forEach(btn => {
        btn.addEventListener('click', () => {
            const product = {
                id: btn.dataset.id,
                name: btn.dataset.name,
                price: btn.dataset.price,
                img: btn.dataset.img
            };
            cart = [product]; // Clear and add one item for immediate purchase
            localStorage.setItem('giftfy_cart', JSON.stringify(cart));
            window.location.href = 'checkout.html';
        });
    });

    // Initial UI Update
    updateCartUI();

    // Fade-in animations on scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
});
