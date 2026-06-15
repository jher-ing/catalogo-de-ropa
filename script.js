/* ==========================================================================
   BAGGAGE STORE - INTERACTIVE SCRIPT
   ========================================================================== */

// 1. CONFIGURATION
const PHONE_NUMBER = "573123456789"; // Colombian WhatsApp Number (+57)

// 2. PRODUCT DATABASE
const PRODUCTS = [
    {
        id: 1,
        name: "Chaqueta de Cuero Urbana",
        category: "ropa",
        price: 289000,
        oldPrice: 349000,
        image: "imagenes/caio-coelho-QRN47la37gw-unsplash.jpg",
        sizes: ["S", "M", "L", "XL"],
        badge: "nuevo",
        badgeText: "Nuevo"
    },
    {
        id: 2,
        name: "Bomber Jacket Urbana",
        category: "ropa",
        price: 249000,
        image: "imagenes/caio-coelho-xFmXLq_KJxg-unsplash.jpg",
        sizes: ["S", "M", "L", "XL"],
        badge: null
    },
    {
        id: 3,
        name: "Sneakers Street Force",
        category: "calzado",
        price: 320000,
        oldPrice: 380000,
        image: "imagenes/erik-mclean--iJgjj33eEk-unsplash.jpg",
        sizes: ["38", "39", "40", "41", "42"],
        badge: "sale",
        badgeText: "Oferta"
    },
    {
        id: 4,
        name: "Mochila Commuter Impermeable",
        category: "accesorios",
        price: 189000,
        image: "imagenes/faith-yarn-Wr0TpKqf26s-unsplash.jpg",
        sizes: ["U"],
        badge: null
    },
    {
        id: 5,
        name: "Sabor Knit Premium",
        category: "ropa",
        price: 179000,
        image: "imagenes/ian-dooley-TT-ROxWj9nA-unsplash.jpg",
        sizes: ["S", "M", "L"],
        badge: null
    },
    {
        id: 6,
        name: "Jeans Denim Regular Fit",
        category: "bottoms",
        price: 159000,
        image: "imagenes/justin-buisson-JU5_bUxr5Rg-unsplash.jpg",
        sizes: ["30", "32", "34", "36"],
        badge: null
    },
    {
        id: 7,
        name: "Hoodie Oversized Heavyweight",
        category: "ropa",
        price: 199000,
        image: "imagenes/logan-weaver-lgnwvr-BCWaY_rNe6M-unsplash.jpg",
        sizes: ["M", "L", "XL"],
        badge: "nuevo",
        badgeText: "Tendencia"
    },
    {
        id: 8,
        name: "Camiseta Blanca Heavyweight",
        category: "ropa",
        price: 89000,
        image: "imagenes/mediamodifier-kJXGTOY1wLQ-unsplash.jpg",
        sizes: ["S", "M", "L", "XL"],
        badge: null
    },
    {
        id: 9,
        name: "Botas Retro Explorer",
        category: "calzado",
        price: 360000,
        image: "imagenes/mintosko-Ro0PNXcpCus-unsplash.jpg",
        sizes: ["39", "40", "41", "42", "43"],
        badge: null
    },
    {
        id: 10,
        name: "Pantalón Cargo Tech Utility",
        category: "bottoms",
        price: 210000,
        image: "imagenes/nguyen-dang-hoang-nhu-Nne2TxFHPyQ-unsplash.jpg",
        sizes: ["S", "M", "L"],
        badge: "nuevo",
        badgeText: "Tech"
    },
    {
        id: 11,
        name: "Sneakers Urban Runner",
        category: "calzado",
        price: 290000,
        image: "imagenes/ns-37rVmK3jY-c-unsplash.jpg",
        sizes: ["38", "39", "40", "41"],
        badge: null
    },
    {
        id: 12,
        name: "Gorra Minimalist Classic",
        category: "gorras",
        price: 79000,
        oldPrice: 99000,
        image: "imagenes/ryan-hoffman-A7f7XRKgUWc-unsplash.jpg",
        sizes: ["U"],
        badge: "sale",
        badgeText: "Oferta"
    },
    {
        id: 13,
        name: "Gorra Vintage Strapback",
        category: "gorras",
        price: 85000,
        image: "imagenes/tamas-pap-N7lIJLtAegc-unsplash.jpg",
        sizes: ["U"],
        badge: null
    }
];

// 3. SHOPPING CART STATE
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem("baggage_cart");
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            cart = [];
        }
    }
    updateCartUI();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("baggage_cart", JSON.stringify(cart));
}

// Format Currency Utility (Colombian Peso format)
function formatCurrency(amount) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// 4. INTERACTIVE DOM EVENTS & FUNCTIONS

document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const productsContainer = document.getElementById("products-container");
    const cartTrigger = document.getElementById("cart-trigger");
    const cartDrawer = document.getElementById("cart-drawer");
    const cartDrawerOverlay = document.getElementById("cart-drawer-overlay");
    const cartCloseBtn = document.getElementById("cart-close-btn");
    const cartItemsContainer = document.getElementById("cart-items-container");
    const cartTotalVal = document.getElementById("cart-total-val");
    const cartCountBadge = document.getElementById("cart-count-badge");
    const checkoutBtn = document.getElementById("checkout-btn");
    const menuBtn = document.getElementById("menu-btn");
    const navMenu = document.getElementById("nav-menu");
    const header = document.getElementById("header");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const scrollTopBtn = document.getElementById("scroll-top-btn");
    const whatsappFloat = document.getElementById("whatsapp-float-btn");

    // Catalog State Variables
    let currentFilter = "all";
    let currentSearch = "";
    let currentSort = "featured";

    // Update catalog based on search, filter and sort
    function updateCatalog() {
        // 1. Filter by category
        let list = currentFilter === "all" 
            ? PRODUCTS 
            : PRODUCTS.filter(p => p.category === currentFilter);

        // 2. Filter by search term
        if (currentSearch.trim() !== "") {
            const term = currentSearch.toLowerCase().trim();
            list = list.filter(p => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term));
        }

        // 3. Sort list
        let sortedList = [...list];
        if (currentSort === "price-low-high") {
            sortedList.sort((a, b) => a.price - b.price);
        } else if (currentSort === "price-high-low") {
            sortedList.sort((a, b) => b.price - a.price);
        } else if (currentSort === "name-asc") {
            sortedList.sort((a, b) => a.name.localeCompare(b.name, 'es'));
        }

        // 4. Update count badge
        const countBadge = document.getElementById("results-count-num");
        if (countBadge) {
            countBadge.textContent = sortedList.length;
        }

        renderProducts(sortedList);
    }

    // Initialize Page Content
    updateCatalog();
    loadCart();

    // Toggle Cart Drawer
    function toggleCart() {
        cartDrawer.classList.toggle("open");
        cartDrawerOverlay.classList.toggle("open");
        document.body.style.overflow = cartDrawer.classList.contains("open") ? "hidden" : "";
    }

    cartTrigger.addEventListener("click", toggleCart);
    cartCloseBtn.addEventListener("click", toggleCart);
    cartDrawerOverlay.addEventListener("click", toggleCart);

    // Toggle Mobile Navigation
    menuBtn.addEventListener("click", () => {
        menuBtn.classList.toggle("open");
        navMenu.classList.toggle("open");
    });

    // Close Mobile Navigation on Link Click
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            menuBtn.classList.remove("open");
            navMenu.classList.remove("open");
        });
    });

    // Shrink Navbar on Scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("header-active");
            scrollTopBtn.classList.add("show");
        } else {
            header.classList.remove("header-active");
            scrollTopBtn.classList.remove("show");
        }

        // Show WhatsApp float button after scrolling 300px
        if (window.scrollY > 300) {
            whatsappFloat.classList.add("show");
        } else {
            whatsappFloat.classList.remove("show");
        }
    });

    // Scroll to Top
    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Category Filtering
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            currentFilter = btn.dataset.filter;
            
            // Fade out and slide up animation
            productsContainer.style.opacity = 0;
            productsContainer.style.transform = "translateY(15px)";
            
            setTimeout(() => {
                updateCatalog();
                productsContainer.style.opacity = 1;
                productsContainer.style.transform = "translateY(0)";
            }, 200);
        });
    });

    // Search input event listener
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearch = e.target.value;
            updateCatalog();
        });
    }

    // Sort select event listener
    const sortSelect = document.getElementById("sort-select");
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            currentSort = e.target.value;
            
            productsContainer.style.opacity = 0;
            productsContainer.style.transform = "translateY(15px)";
            
            setTimeout(() => {
                updateCatalog();
                productsContainer.style.opacity = 1;
                productsContainer.style.transform = "translateY(0)";
            }, 200);
        });
    }

    // Render Product Cards Dynamically
    function renderProducts(productsList) {
        productsContainer.innerHTML = "";

        if (productsList.length === 0) {
            productsContainer.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem; color: var(--text-muted);">
                    <svg class="icon-svg" viewBox="0 0 24 24" style="width: 64px; height: 64px; margin-bottom: 1.5rem; color: rgba(255, 255, 255, 0.1);"><path d="M15.5,14h-.79l-.28-.27C15.41,12.59,16,11.11,16,9.5,16,5.91,13.09,3,9.5,3,5.91,3,3,5.91,3,9.5,3,13.09,5.91,16,9.5,16c1.61,0,3.09-.59,4.23-1.57l.27.28v.79l5,4.99L20.49,19l-4.99-5zm-6,0C7.01,14,5,11.99,5,9.5S7.01,5,9.5,5,14,7.01,14,9.5,11.99,14,9.5,14z"/></svg>
                    <h3 style="font-family: var(--font-title); text-transform: uppercase; color: var(--text-light); margin-bottom: 0.5rem; letter-spacing: 1px;">No se encontraron prendas</h3>
                    <p style="font-size: 0.9rem; max-width: 400px; margin: 0 auto;">No encontramos productos que coincidan con tu búsqueda. Prueba escribiendo otro término o cambiando los filtros de categoría.</p>
                </div>
            `;
            return;
        }

        productsList.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card reveal";
            
            // Tag Element
            let tagHtml = "";
            if (product.badge) {
                const tagClass = product.badge === "nuevo" ? "tag-new" : "tag-sale";
                tagHtml = `<span class="product-tag ${tagClass}">${product.badgeText}</span>`;
            }

            // Price Box
            let priceHtml = `<span class="product-price">${formatCurrency(product.price)}</span>`;
            if (product.oldPrice) {
                priceHtml += `
                    <span class="product-price-old">${formatCurrency(product.oldPrice)}</span>
                `;
            }

            // Size Selector (First size selected by default)
            const isSingleSize = product.sizes.length === 1 && product.sizes[0] === "U";
            let sizeHtml = "";
            if (!isSingleSize) {
                sizeHtml = `
                    <div class="size-selector">
                        ${product.sizes.map((s, idx) => `
                            <button class="size-btn ${idx === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
                        `).join("")}
                    </div>
                `;
            } else {
                sizeHtml = `
                    <div class="size-selector" style="visibility: hidden; height: 32px;">
                        <button class="size-btn active" data-size="U">U</button>
                    </div>
                `;
            }

            card.innerHTML = `
                <div class="product-img-wrapper">
                    ${tagHtml}
                    <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
                    <div class="product-actions-overlay">
                        ${sizeHtml}
                        <button class="quick-add-btn" data-id="${product.id}">
                            <svg class="icon-svg-sm" viewBox="0 0 24 24">
                                <path d="M11 9H13V12H16V14H13V17H11V14H8V12H11V9M12 2A10 10 0 0 0 2 12A10 10 0 0 0 12 22A10 10 0 0 0 22 12A10 10 0 0 0 12 2M12 4A8 8 0 0 1 20 12A8 8 0 0 1 12 20A8 8 0 0 1 4 12A8 8 0 0 1 12 4Z" />
                            </svg>
                            Añadir al Carrito
                        </button>
                        <button class="quick-view-btn" data-id="${product.id}">
                            <svg class="icon-svg-sm" viewBox="0 0 24 24" style="fill: currentColor;">
                                <path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17Z" />
                            </svg>
                            Vista Rápida
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price-box">
                        ${priceHtml}
                    </div>
                </div>
            `;

            productsContainer.appendChild(card);
        });

        // Initialize Scroll Reveal for newly rendered cards
        initScrollReveal();

        // Listen for Size Button Selection
        productsContainer.querySelectorAll(".size-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const parentSelector = btn.parentElement;
                parentSelector.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
            });
        });

        // Listen for Add to Cart Buttons
        productsContainer.querySelectorAll(".quick-add-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                const card = btn.closest(".product-card");
                
                // Find selected size
                const activeSizeBtn = card.querySelector(".size-btn.active");
                const size = activeSizeBtn ? activeSizeBtn.dataset.size : "U";
                
                addToCart(id, size);
            });
        });

        // Listen for Quick View Buttons
        productsContainer.querySelectorAll(".quick-view-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                openQuickView(id);
            });
        });

        // Listen for Card Clicks (to trigger Quick View on clicking anywhere else on the card)
        productsContainer.querySelectorAll(".product-card").forEach(card => {
            card.addEventListener("click", (e) => {
                // If user clicked inside sizes or primary actions, don't trigger
                if (e.target.closest("button") || e.target.closest(".size-selector")) {
                    return;
                }
                const id = parseInt(card.querySelector(".quick-add-btn").dataset.id);
                openQuickView(id);
            });
        });
    }

    // Modal elements and Quick View Functions
    const qvModal = document.getElementById("quickview-modal");
    const qvOverlay = document.getElementById("quickview-overlay");
    const qvCloseBtn = document.getElementById("qv-close-btn");

    function openQuickView(productId) {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product) return;

        // Populate elements
        document.getElementById("qv-img").src = product.image;
        document.getElementById("qv-img").alt = product.name;
        document.getElementById("qv-category").textContent = product.category;
        document.getElementById("qv-title").textContent = product.name;
        
        // Badge
        const badgeEl = document.getElementById("qv-badge");
        if (product.badge) {
            badgeEl.textContent = product.badgeText;
            badgeEl.className = `product-tag ${product.badge === 'nuevo' ? 'tag-new' : 'tag-sale'}`;
            badgeEl.style.display = "inline-block";
        } else {
            badgeEl.style.display = "none";
        }

        // Prices
        document.getElementById("qv-price").textContent = formatCurrency(product.price);
        const oldPriceEl = document.getElementById("qv-old-price");
        if (product.oldPrice) {
            oldPriceEl.textContent = formatCurrency(product.oldPrice);
            oldPriceEl.style.display = "inline";
        } else {
            oldPriceEl.style.display = "none";
        }

        // Description based on category
        let categoryDesc = "";
        if (product.category === "ropa") {
            categoryDesc = "Esta prenda premium oversized representa lo mejor del streetwear nacional. Confeccionada con algodón heavyweight de máxima calidad para un tacto ultra suave, hombros caídos y una durabilidad garantizada lavado tras lavado.";
        } else if (product.category === "calzado") {
            categoryDesc = "Zapatillas urbanas de alta durabilidad con suela reforzada antideslizante y amortiguación premium. Combina la mejor estética streetwear con el confort absoluto para resistir tu ritmo diario.";
        } else if (product.category === "accesorios" || product.category === "gorras") {
            categoryDesc = "El complemento definitivo para elevar tu outfit. Diseñado con detalles urbanos de alta calidad y materiales seleccionados de gran resistencia para complementar tu estilo único.";
        } else {
            categoryDesc = "Prenda urbana exclusiva de Baggage Store. Diseñada con un corte cómodo, siluetas contemporáneas y materiales resistentes de alta durabilidad.";
        }
        document.getElementById("qv-desc").textContent = categoryDesc;

        // Sizes selector in modal
        const qvSizeContainer = document.getElementById("qv-size-selector");
        qvSizeContainer.innerHTML = "";
        
        const isSingleSize = product.sizes.length === 1 && product.sizes[0] === "U";
        if (!isSingleSize) {
            document.getElementById("qv-size-wrapper").style.display = "block";
            product.sizes.forEach((size, idx) => {
                const btn = document.createElement("button");
                btn.className = `size-btn ${idx === 0 ? 'active' : ''}`;
                btn.textContent = size;
                btn.dataset.size = size;
                btn.addEventListener("click", () => {
                    qvSizeContainer.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
                    btn.classList.add("active");
                });
                qvSizeContainer.appendChild(btn);
            });
        } else {
            document.getElementById("qv-size-wrapper").style.display = "none";
            qvSizeContainer.innerHTML = `<button class="size-btn active" data-size="U" style="display:none;">U</button>`;
        }

        // Add to Cart Button setup
        const qvAddBtn = document.getElementById("qv-add-btn");
        const newAddBtn = qvAddBtn.cloneNode(true);
        qvAddBtn.parentNode.replaceChild(newAddBtn, qvAddBtn);
        
        newAddBtn.addEventListener("click", () => {
            const activeSizeBtn = qvSizeContainer.querySelector(".size-btn.active");
            const size = activeSizeBtn ? activeSizeBtn.dataset.size : "U";
            addToCart(product.id, size);
            closeQuickView();
        });

        // Open Modal
        qvModal.classList.add("open");
        qvOverlay.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function closeQuickView() {
        qvModal.classList.remove("open");
        qvOverlay.classList.remove("open");
        if (!cartDrawer.classList.contains("open")) {
            document.body.style.overflow = "";
        }
    }

    if (qvCloseBtn) qvCloseBtn.addEventListener("click", closeQuickView);
    if (qvOverlay) qvOverlay.addEventListener("click", closeQuickView);

    // Scroll Reveal Setup with Intersection Observer
    function initScrollReveal() {
        const revealElements = document.querySelectorAll(".reveal");
        
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.02,
            rootMargin: "0px 0px 100px 0px"
        });

        revealElements.forEach(el => observer.observe(el));
    }

    // Initialize scroll reveal on page sections
    initScrollReveal();

    // 5. SHOPPING CART CORE FUNCTIONS

    // Add Product to Cart
    function addToCart(productId, size) {
        const product = PRODUCTS.find(p => p.id === productId);
        if (!product) return;

        // Check if item with exact product ID and size is already in cart
        const cartItemIdx = cart.findIndex(item => item.id === productId && item.size === size);

        if (cartItemIdx > -1) {
            cart[cartItemIdx].qty += 1;
        } else {
            cart.push({
                cartId: `${productId}-${size}-${Date.now()}`, // Unique cart row key
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                size: size,
                qty: 1
            });
        }

        saveCart();
        updateCartUI();
        
        // Dynamic premium add-to-cart feedback: open cart automatically
        setTimeout(() => {
            if (!cartDrawer.classList.contains("open")) {
                toggleCart();
            }
        }, 150);
    }

    // Update Quantity
    window.changeQty = function(cartId, delta) {
        const itemIdx = cart.findIndex(item => item.cartId === cartId);
        if (itemIdx === -1) return;

        cart[itemIdx].qty += delta;

        if (cart[itemIdx].qty <= 0) {
            cart.splice(itemIdx, 1);
        }

        saveCart();
        updateCartUI();
    };

    // Remove Item
    window.removeFromCart = function(cartId) {
        cart = cart.filter(item => item.cartId !== cartId);
        saveCart();
        updateCartUI();
    };

    // Update Cart UI Counter, Item list, and Subtotal
    function updateCartUI() {
        if (!cartItemsContainer) return;

        // 1. Update Badge Counts
        const totalItemsCount = cart.reduce((total, item) => total + item.qty, 0);
        cartCountBadge.textContent = totalItemsCount;
        
        // Show/hide cart trigger badge animation
        if (totalItemsCount > 0) {
            cartCountBadge.style.display = "flex";
        } else {
            cartCountBadge.style.display = "none";
        }

        // 2. Render Cart Item Rows
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty-state">
                    <svg class="cart-empty-icon" viewBox="0 0 24 24">
                        <path d="M17 18C15.89 18 15 18.89 15 20C15 21.1 15.89 22 17 22C18.1 22 19 21.1 19 20C19 18.89 18.1 18 17 18M7 18C5.89 18 5 18.89 5 20C5 21.1 5.89 22 7 22C8.1 22 9 21.1 9 20C9 18.89 8.1 18 7 18M1 2H4.27L5.21 4H20C20.55 4 21 4.45 21 5C21 5.17 20.95 5.34 20.88 5.5L17.3 11.97C16.96 12.58 16.3 13 15.55 13H8.1L7.2 14.63L7.17 14.75C7.17 14.89 7.28 15 7.42 15H19V17H7C5.89 17 5 16.1 5 15C5 14.65 5.09 14.32 5.24 14.04L6.6 11.59L3 3H1V2M15.55 11L18.47 5.75L6.04 6.07L8.55 11H15.55Z" />
                    </svg>
                    <p class="cart-empty-text">Tu carrito está vacío</p>
                    <p style="font-size: 0.8rem;">¡Agrega algunas prendas de nuestro catálogo para comenzar!</p>
                </div>
            `;
            cartTotalVal.textContent = formatCurrency(0);
            checkoutBtn.style.pointerEvents = "none";
            checkoutBtn.style.opacity = "0.5";
            return;
        }

        checkoutBtn.style.pointerEvents = "auto";
        checkoutBtn.style.opacity = "1";
        
        let cartItemsHtml = "";
        let subtotal = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            subtotal += itemTotal;

            const sizeMeta = item.size !== "U" ? `Talla: ${item.size}` : "Talla única";

            cartItemsHtml += `
                <div class="cart-item">
                    <div class="cart-item-img-wrapper">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <span class="cart-item-meta">${sizeMeta}</span>
                        <div class="cart-item-controls">
                            <div class="qty-selector">
                                <button class="qty-btn" onclick="changeQty('${item.cartId}', -1)">-</button>
                                <span class="qty-val">${item.qty}</span>
                                <button class="qty-btn" onclick="changeQty('${item.cartId}', 1)">+</button>
                            </div>
                            <span class="cart-item-price">${formatCurrency(itemTotal)}</span>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart('${item.cartId}')" title="Eliminar de carrito">
                        <svg class="icon-svg-sm" viewBox="0 0 24 24">
                            <path d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z" />
                        </svg>
                    </button>
                </div>
            `;
        });

        cartItemsContainer.innerHTML = cartItemsHtml;
        cartTotalVal.textContent = formatCurrency(subtotal);
    }

    // 6. WHATSAPP ORDER GENERATOR
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) return;

        // Compile order items list
        let itemsText = "";
        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;
            const sizeLabel = item.size !== "U" ? `(Talla: ${item.size})` : "(Talla única)";
            itemsText += `${index + 1}. *${item.name}* ${sizeLabel} x${item.qty} - _${formatCurrency(itemTotal)}_\n`;
        });

        // Current timestamp & order id
        const orderId = Math.floor(1000 + Math.random() * 9000);
        
        // Message Format
        const message = 
`¡Hola *BAGGAGE STORE*! 👋
Me gustaría realizar un pedido de los siguientes productos desde la tienda online:

*Nro de Pedido:* #${orderId}
----------------------------------------
${itemsText}
----------------------------------------
*Total a Pagar:* *${formatCurrency(total)}*

*Método de entrega:* Pago Contra Entrega 🚚
*Ubicación:* Cúcuta, Colombia

¿Me confirman disponibilidad y el procedimiento para realizar el envío? ¡Muchas gracias!`;

        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${PHONE_NUMBER}&text=${encodedMessage}`;

        // Open WhatsApp Tab
        window.open(whatsappUrl, "_blank");
    });
});
