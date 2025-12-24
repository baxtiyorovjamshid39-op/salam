// Mahsulotlar ma'lumotlari - Barcha turdagi kiyimlar
const products = [
    // Erkaklar kiyimlari
    {
        id: 1,
        name: "Manga Erkaklar Kurtkasi",
        category: "men",
        subcategory: "jackets",
        price: 299000,
        salePrice: null,
        description: "Manga uslubidagi erkaklar kurtkasi. Qo'lda chizilgan manga qahramoni tasviri tushirilgan.",
        details: [
            "100% paxta",
            "Manga uslubida dizayn",
            "Qulay va issiq",
            "Rang: Qora, qizil naqsh"
        ],
        tags: ["Erkaklar", "Kurtka", "Manga", "Qish"],
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        stock: 15
    },
    {
        id: 2,
        name: "Manga Erkaklar Brüki",
        category: "men",
        subcategory: "pants",
        price: 189000,
        salePrice: 169000,
        description: "Manga uslubidagi erkaklar brüki. Qulay va uslubli, manga qahramonlari tasviri.",
        details: [
            "Jeans mato",
            "Manga chizmalari",
            "Qulay kengligi",
            "Rang: Ko'k, qora"
        ],
        tags: ["Erkaklar", "Brük", "Manga", "Chegirma"],
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.5,
        stock: 12
    },
    {
        id: 3,
        name: "Manga Erkaklar Ko'ylagi",
        category: "men",
        subcategory: "shirts",
        price: 149000,
        salePrice: 129000,
        description: "Manga uslubidagi erkaklar ko'ylagi. Vintage manga uslubida qo'lda chizilgan.",
        details: [
            "100% paxta",
            "Qo'lda chizilgan dizayn",
            "Nafas oladigan mato",
            "Rang: Oq, manga naqsh"
        ],
        tags: ["Erkaklar", "Ko'ylak", "Manga", "Chegirma"],
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.7,
        stock: 20
    },
    {
        id: 4,
        name: "Manga Erkaklar Krasovkisi",
        category: "men",
        subcategory: "shoes",
        price: 259000,
        salePrice: null,
        description: "Manga uslubidagi erkaklar krasovkisi. Qahramonlar uslubida dizayn qilingan.",
        details: [
            "Yuqori sifatli charm",
            "Manga naqshlari",
            "Qulay taglik",
            "Rang: Qora, qizil"
        ],
        tags: ["Erkaklar", "Krasovki", "Manga", "Sport"],
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.9,
        stock: 8
    },
    {
        id: 5,
        name: "Manga Erkaklar Shapkasi",
        category: "men",
        subcategory: "hats",
        price: 79000,
        salePrice: null,
        description: "Manga uslubidagi erkaklar shapkasi. Mashhur manga qahramonlari logotiplari.",
        details: [
            "100% jun",
            "Issiq va qulay",
            "Manga logotiplari",
            "Rang: Qora, qizil"
        ],
        tags: ["Erkaklar", "Shapka", "Manga", "Qish"],
        image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.4,
        stock: 25
    },
    {
        id: 6,
        name: "Manga Erkaklar Sport Kiyimi",
        category: "men",
        subcategory: "jackets",
        price: 219000,
        salePrice: 199000,
        description: "Manga uslubidagi erkaklar sport kiyimi. Sport manga qahramonlari uslubi.",
        details: [
            "Nafas oladigan mato",
            "Manga chizmalari",
            "Sport uchun mos",
            "Rang: Ko'k, oq"
        ],
        tags: ["Erkaklar", "Sport", "Manga", "Chegirma"],
        image: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.6,
        stock: 10
    },

    // Ayollar kiyimlari
    {
        id: 7,
        name: "Manga Ayollar Kurtkasi",
        category: "women",
        subcategory: "jackets",
        price: 289000,
        salePrice: 259000,
        description: "Manga uslubidagi ayollar kurtkasi. Shojo manga uslubida chiroyli dizayn.",
        details: [
            "Yuqori sifatli mato",
            "Shojo manga naqshlari",
            "Issiq va uslubli",
            "Rang: Pushti, oq"
        ],
        tags: ["Ayollar", "Kurtka", "Manga", "Chegirma"],
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.9,
        stock: 12
    },
    {
        id: 8,
        name: "Manga Ayollar Yubkasi",
        category: "women",
        subcategory: "pants",
        price: 179000,
        salePrice: 149000,
        description: "Manga uslubidagi ayollar yubkasi. Romantik manga uslubida dizayn qilingan.",
        details: [
            "Yumshoq mato",
            "Manga gul naqshlari",
            "Qulay uzunlik",
            "Rang: Oq, ko'k"
        ],
        tags: ["Ayollar", "Yubka", "Manga", "Chegirma"],
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.7,
        stock: 15
    },
    {
        id: 9,
        name: "Manga Ayollar Ko'ylagi",
        category: "women",
        subcategory: "shirts",
        price: 139000,
        salePrice: null,
        description: "Manga uslubidagi ayollar ko'ylagi. Elegant va chiroyli manga dizayni.",
        details: [
            "100% ipak",
            "Manga gul naqshlari",
            "Elegant dizayn",
            "Rang: Oq, qizil"
        ],
        tags: ["Ayollar", "Ko'ylak", "Manga", "Elegant"],
        image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        stock: 18
    },
    {
        id: 10,
        name: "Manga Ayollar Krasovkisi",
        category: "women",
        subcategory: "shoes",
        price: 239000,
        salePrice: 219000,
        description: "Manga uslubidagi ayollar krasovkisi. Chiroyli va qulay, manga qahramonlari uslubi.",
        details: [
            "Yengil va qulay",
            "Manga naqshlari",
            "Yuqori sifat",
            "Rang: Pushti, oq"
        ],
        tags: ["Ayollar", "Krasovki", "Manga", "Chegirma"],
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.6,
        stock: 10
    },
    {
        id: 11,
        name: "Manga Ayollar Shapkasi",
        category: "women",
        subcategory: "hats",
        price: 69000,
        salePrice: null,
        description: "Manga uslubidagi ayollar shapkasi. Sevimli manga qahramonlari uslubi.",
        details: [
            "Yumshoq jun",
            "Manga personajlari",
            "Issiq va chiroyli",
            "Rang: Pushti, oq"
        ],
        tags: ["Ayollar", "Shapka", "Manga", "Qish"],
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.5,
        stock: 30
    },
    {
        id: 12,
        name: "Manga Ayollar Paltosi",
        category: "women",
        subcategory: "jackets",
        price: 349000,
        salePrice: 299000,
        description: "Manga uslubidagi ayollar paltosi. Qish mavsumi uchun maxsus dizayn qilingan.",
        details: [
            "Issiq mato",
            "Manga naqshlari",
            "Uzun va uslubli",
            "Rang: Qizil, qora"
        ],
        tags: ["Ayollar", "Palto", "Manga", "Chegirma", "Qish"],
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.9,
        stock: 7
    },

    // Aksessuarlar va boshqa kiyimlar
    {
        id: 13,
        name: "Manga Sumkasi",
        category: "accessories",
        subcategory: "bags",
        price: 129000,
        salePrice: 109000,
        description: "Manga uslubidagi sumka. Har qanday kiyimga mos keladigan dizayn.",
        details: [
            "Mustahkam charm",
            "Manga naqshlari",
            "Keng bo'shliq",
            "Rang: Qora, qizil"
        ],
        tags: ["Aksessuar", "Sumka", "Manga", "Chegirma"],
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.7,
        stock: 20
    },
    {
        id: 14,
        name: "Manga Sport Krasovkisi",
        category: "men",
        subcategory: "shoes",
        price: 279000,
        salePrice: 249000,
        description: "Manga uslubidagi sport krasovkisi. Sport manga qahramonlari uslubi.",
        details: [
            "Yuqori texnologiyali",
            "Manga dizayni",
            "Sport uchun ideal",
            "Rang: Qora, yashil"
        ],
        tags: ["Sport", "Krasovki", "Manga", "Chegirma"],
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        stock: 9
    },
    {
        id: 15,
        name: "Manga Ko'ylak (Unisex)",
        category: "accessories",
        subcategory: "shirts",
        price: 159000,
        salePrice: 139000,
        description: "Manga uslubidagi unisex ko'ylak. Erkak va ayollar uchun mos.",
        details: [
            "100% paxta",
            "Unisex dizayn",
            "Manga naqshlari",
            "Rang: Kulrang, qora"
        ],
        tags: ["Ko'ylak", "Unisex", "Manga", "Chegirma"],
        image: "https://images.unsplash.com/photo-1505022610485-0249ba5b3675?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.6,
        stock: 25
    },
    {
        id: 16,
        name: "Manga Baseball Shapkasi",
        category: "accessories",
        subcategory: "hats",
        price: 89000,
        salePrice: null,
        description: "Manga uslubidagi baseball shapkasi. Sport va kundalik foydalanish uchun.",
        details: [
            "Nafas oladigan mato",
            "Manga logotiplari",
            "So'zni sozlash mumkin",
            "Rang: Ko'k, oq"
        ],
        tags: ["Shapka", "Sport", "Manga", "Baseball"],
        image: "https://images.unsplash.com/photo-1536922246289-88c42f957773?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.4,
        stock: 35
    },
    {
        id: 17,
        name: "Manga Jeans Brüki",
        category: "men",
        subcategory: "pants",
        price: 199000,
        salePrice: 179000,
        description: "Manga uslubidagi jeans brüki. Zamonaviy va uslubli dizayn.",
        details: [
            "Yuqori sifatli jeans",
            "Manga chizmalari",
            "Qulay kengligi",
            "Rang: Ko'k, qora"
        ],
        tags: ["Jeans", "Brük", "Manga", "Chegirma"],
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.7,
        stock: 14
    },
    {
        id: 18,
        name: "Manga Romper (Ayollar)",
        category: "women",
        subcategory: "pants",
        price: 189000,
        salePrice: 169000,
        description: "Manga uslubidagi ayollar romperi. Yozgi mavsum uchun maxsus dizayn.",
        details: [
            "Yengil mato",
            "Manga gul naqshlari",
            "Yozgi dizayn",
            "Rang: Oq, ko'k"
        ],
        tags: ["Ayollar", "Romper", "Manga", "Chegirma", "Yoz"],
        image: "https://images.unsplash.com/photo-1520004434532-668416a08753?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        stock: 11
    }
];

// Savat ma'lumotlari
let cart = [];
let cartTotal = 0;
let currentFilter = 'all';

// DOM elementlari
const loadingScreen = document.getElementById('loading-screen');
const productsContainer = document.getElementById('products-container');
const menProductsContainer = document.getElementById('men-products');
const womenProductsContainer = document.getElementById('women-products');
const allProductsContainer = document.getElementById('all-products');
const saleProductsContainer = document.getElementById('sale-products');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');
const productModal = document.getElementById('product-modal');
const cartModal = document.getElementById('cart-modal');
const closeModalBtn = document.querySelector('.close-modal');
const closeCartBtn = document.querySelector('.close-cart');
const checkoutBtn = document.getElementById('checkout-btn');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const cartLink = document.getElementById('cart-link');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const exploreBtn = document.getElementById('explore-btn');
const characterMessage = document.getElementById('character-message');
const mainCharacter = document.getElementById('main-character');
const scrollTopBtn = document.getElementById('scroll-top-btn');
const browseProductsBtn = document.getElementById('browse-products');
const categoryCards = document.querySelectorAll('.category-card');
const filterButtons = document.querySelectorAll('.filter-btn');
const viewAllButtons = document.querySelectorAll('.view-all-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

// Sahifani yuklash
document.addEventListener('DOMContentLoaded', function() {
    // Yuklash animatsiyasi
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        
        // Saytni boshlash
        initApp();
    }, 2000);
});

// Ilovani ishga tushirish
function initApp() {
    renderAllSections();
    setupEventListeners();
    updateCartDisplay();
    setupMobileMenu();
    setupScrollTopButton();
    setupCharacterInteractions();
    
    // Audio effekt (ixtiyoriy)
    setupAudioEffects();
    
    // Animatsiyalar
    animateElements();
}

// Barcha bo'limlarni chiqarish
function renderAllSections() {
    renderMenProducts();
    renderWomenProducts();
    renderAllProducts();
    renderSaleProducts();
}

// Erkaklar kiyimlarini chiqarish
function renderMenProducts() {
    menProductsContainer.innerHTML = '';
    
    const menProducts = products.filter(product => product.category === 'men').slice(0, 4);
    
    menProducts.forEach(product => {
        const productElement = createProductElement(product);
        menProductsContainer.appendChild(productElement);
    });
}

// Ayollar kiyimlarini chiqarish
function renderWomenProducts() {
    womenProductsContainer.innerHTML = '';
    
    const womenProducts = products.filter(product => product.category === 'women').slice(0, 4);
    
    womenProducts.forEach(product => {
        const productElement = createProductElement(product);
        womenProductsContainer.appendChild(productElement);
    });
}

// Barcha kiyimlarni chiqarish
function renderAllProducts(filter = 'all') {
    allProductsContainer.innerHTML = '';
    
    let filteredProducts = products;
    
    if (filter !== 'all') {
        filteredProducts = products.filter(product => product.subcategory === filter);
    }
    
    filteredProducts.forEach(product => {
        const productElement = createProductElement(product);
        allProductsContainer.appendChild(productElement);
    });
}

// Chegirmali mahsulotlarni chiqarish
function renderSaleProducts() {
    saleProductsContainer.innerHTML = '';
    
    const saleProducts = products.filter(product => product.salePrice !== null).slice(0, 6);
    
    saleProducts.forEach(product => {
        const productElement = createProductElement(product);
        saleProductsContainer.appendChild(productElement);
    });
}

// Mahsulot elementini yaratish
function createProductElement(product) {
    const productDiv = document.createElement('div');
    productDiv.className = 'product-card';
    productDiv.dataset.id = product.id;
    productDiv.dataset.category = product.category;
    productDiv.dataset.subcategory = product.subcategory;
    
    // Chegirma belgisi
    const saleTag = product.salePrice ? `<div class="sale-tag">-${Math.round(100 - (product.salePrice / product.price * 100))}%</div>` : '';
    
    // Narx ko'rinishi
    const priceDisplay = product.salePrice 
        ? `<div class="product-price">${product.salePrice.toLocaleString()} so'm <span class="original-price">${product.price.toLocaleString()} so'm</span></div>`
        : `<div class="product-price">${product.price.toLocaleString()} so'm</div>`;
    
    // Yulduzlar reytingi
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    // Teglar
    const tagsHtml = product.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    
    productDiv.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            ${saleTag}
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="rating-value">${product.rating}</span>
            </div>
            <div class="product-tags">${tagsHtml}</div>
            <p class="product-short-desc">${product.description.substring(0, 80)}...</p>
            ${priceDisplay}
            <div class="product-actions">
                <button class="details-btn" data-id="${product.id}">
                    <i class="fas fa-info-circle"></i> Batafsil
                </button>
                <button class="add-to-cart-btn" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Savatga
                </button>
            </div>
        </div>
    `;
    
    return productDiv;
}

// Mahsulot modali ochish
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modalBody = document.getElementById('modal-body');
    
    // Chegirma hisoblash
    const discount = product.salePrice 
        ? Math.round(100 - (product.salePrice / product.price * 100))
        : 0;
    
    // Tafsilotlar ro'yxati
    const detailsHtml = product.details.map(detail => `<li><i class="fas fa-check"></i> ${detail}</li>`).join('');
    
    // Teglar
    const tagsHtml = product.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    
    // Yulduzlar reytingi
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-info">
            <h2>${product.name}</h2>
            <div class="modal-rating">
                <span class="stars">${stars}</span>
                <span class="rating-value">${product.rating}/5 (${product.stock} dona qoldi)</span>
            </div>
            <div class="modal-tags">${tagsHtml}</div>
            <p class="modal-description">${product.description}</p>
            <div class="modal-details">
                <h4><i class="fas fa-list"></i> Tafsilotlar:</h4>
                <ul>${detailsHtml}</ul>
            </div>
            <div class="modal-price">
                ${product.salePrice 
                    ? `<span class="current-price">${product.salePrice.toLocaleString()} so'm</span>
                       <span class="original-price">${product.price.toLocaleString()} so'm</span>
                       <span class="discount-badge">-${discount}%</span>`
                    : `<span class="current-price">${product.price.toLocaleString()} so'm</span>`
                }
            </div>
            <div class="modal-actions">
                <button class="manga-btn add-to-cart-modal" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Savatga qo'shish
                </button>
                <button class="manga-btn buy-now-btn" data-id="${product.id}">
                    <i class="fas fa-bolt"></i> Hoziroq sotib olish
                </button>
            </div>
        </div>
    `;
    
    productModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Modal ichidagi tugmalarga event listener qo'shish
    document.querySelector('.add-to-cart-modal').addEventListener('click', function() {
        addToCart(product.id);
        productModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    document.querySelector('.buy-now-btn').addEventListener('click', function() {
        addToCart(product.id);
        productModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        cartModal.style.display = 'flex';
    });
}

// Savatga qo'shish funksiyasi
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity += 1;
            showNotification(`${product.name} savatga qo'shildi! (${existingItem.quantity} dona)`);
        } else {
            showNotification(`Kechirasiz, faqat ${product.stock} dona mavjud!`, 'error');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.salePrice || product.price,
            quantity: 1,
            image: product.image,
            stock: product.stock
        });
        showNotification(`${product.name} savatga qo'shildi!`);
    }
    
    updateCartDisplay();
}

// Savatni yangilash
function updateCartDisplay() {
    // Savatdagi mahsulotlar soni
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    
    // Savatning umumiy summasi
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = cartTotal.toLocaleString();
    
    // Savatdagi mahsulotlar ro'yxati
    updateCartItems();
}

// Savatdagi mahsulotlar ro'yxatini yangilash
function updateCartItems() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-box-open"></i>
                <p>Savat hozircha bo'sh</p>
                <button class="manga-btn browse-btn" id="browse-products">MAHSULOTLARNI KO'RISH</button>
            </div>
        `;
        
        document.getElementById('browse-products').addEventListener('click', function() {
            cartModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.querySelector('[data-section="men"]').click();
        });
        
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div>${(item.price * item.quantity).toLocaleString()} so'm</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn minus-btn" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn plus-btn" data-id="${item.id}">+</button>
            </div>
            <button class="cart-item-remove" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Miqdor tugmalari va o'chirish tugmalari uchun event listener qo'shish
    document.querySelectorAll('.minus-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            updateCartItemQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.plus-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            updateCartItemQuantity(productId, 1);
        });
    });
    
    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            removeFromCart(productId);
        });
    });
}

// Savatdagi mahsulot miqdorini yangilash
function updateCartItemQuantity(productId, change) {
    const cartItem = cart.find(item => item.id === productId);
    if (!cartItem) return;
    
    const product = products.find(p => p.id === productId);
    
    const newQuantity = cartItem.quantity + change;
    
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock) {
        showNotification(`Kechirasiz, faqat ${product.stock} dona mavjud!`, 'error');
        return;
    }
    
    cartItem.quantity = newQuantity;
    updateCartDisplay();
    showNotification(`${product.name} miqdori yangilandi: ${newQuantity} dona`);
}

// Savatdan mahsulotni o'chirish
function removeFromCart(productId) {
    const product = products.find(p => p.id === productId);
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    showNotification(`${product.name} savatdan olib tashlandi`, 'warning');
}

// Bildirishnoma ko'rsatish
function showNotification(message, type = 'success') {
    // Bildirishnoma yaratish
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Stil berish
    const bgColor = type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : '#FF9800';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${bgColor};
        color: white;
        padding: 15px 20px;
        border: 3px solid var(--primary-color);
        border-radius: 5px;
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: 'DotGothic16', sans-serif;
        box-shadow: 5px 5px 0 rgba(0, 0, 0, 0.3);
        animation: slideIn 0.3s ease-out;
        max-width: 90%;
        word-break: break-word;
    `;
    
    // Sahifaga qo'shish
    document.body.appendChild(notification);
    
    // 3 soniyadan keyin olib tashlash
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// CSS animatsiyalari
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .product-rating {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;
    }
    
    .stars {
        color: #FFD700;
        font-size: 1.2rem;
    }
    
    .rating-value {
        color: #666;
        font-size: 0.9rem;
    }
    
    .product-short-desc {
        color: #666;
        font-size: 0.9rem;
        margin-bottom: 15px;
        line-height: 1.4;
    }
    
    .discount-badge {
        background-color: var(--secondary-color);
        color: white;
        padding: 5px 10px;
        border-radius: 5px;
        font-size: 0.9rem;
        margin-left: 10px;
    }
    
    .modal-rating {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 15px;
    }
    
    .buy-now-btn {
        background-color: #4CAF50;
        border-color: #4CAF50;
    }
    
    .buy-now-btn:hover {
        background-color: #388E3C;
    }
`;
document.head.appendChild(style);

// Event listenerlarni sozlash
function setupEventListeners() {
    // Mahsulot filtrlari
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Aktiv tugmani o'zgartirish
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Mahsulotlarni filtrlash
            const filter = this.dataset.filter;
            currentFilter = filter;
            renderAllProducts(filter);
        });
    });
    
    // Kategoriya kartalari
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Navigatsiya menyusida tegishli bo'limni faollashtirish
            document.querySelectorAll('.manga-nav a').forEach(link => {
                link.classList.remove('active');
                if (link.dataset.section === category) {
                    link.classList.add('active');
                }
            });
            
            // Tegishli bo'limga o'tish
            scrollToSection(category);
            
            // Kategoriya bo'yicha mahsulotlarni filtrlash
            if (['jackets', 'pants', 'shirts', 'shoes', 'hats', 'bags'].includes(category)) {
                filterButtons.forEach(btn => {
                    if (btn.dataset.filter === category) {
                        btn.click();
                    }
                });
            }
        });
    });
    
    // "Barchasini ko'rish" tugmalari
    viewAllButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Navigatsiya menyusida tegishli bo'limni faollashtirish
            document.querySelectorAll('.manga-nav a').forEach(link => {
                link.classList.remove('active');
                if (link.dataset.section === category) {
                    link.classList.add('active');
                }
            });
            
            // Tegishli bo'limga o'tish
            scrollToSection(category === 'men' ? 'men-section' : 'women-section');
        });
    });
    
    // Galereya elementlari
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Navigatsiya menyusida tegishli bo'limni faollashtirish
            document.querySelectorAll('.manga-nav a').forEach(link => {
                link.classList.remove('active');
                if (link.dataset.section === category || (category === 'men' && link.dataset.section === 'men') || (category === 'women' && link.dataset.section === 'women')) {
                    link.classList.add('active');
                }
            });
            
            // Tegishli bo'limga o'tish
            if (category === 'men' || category === 'women') {
                scrollToSection(`${category}-section`);
            } else {
                scrollToSection('all-clothes-section');
                
                // Kategoriya bo'yicha filtrlash
                filterButtons.forEach(btn => {
                    if (btn.dataset.filter === category) {
                        btn.click();
                    }
                });
            }
        });
    });
    
    // Mahsulot kartalari va tugmalari (delegatsiya orqali)
    document.addEventListener('click', function(e) {
        // "Batafsil" tugmasi
        if (e.target.classList.contains('details-btn') || e.target.closest('.details-btn')) {
            const button = e.target.classList.contains('details-btn') ? e.target : e.target.closest('.details-btn');
            const productId = parseInt(button.dataset.id);
            openProductModal(productId);
        }
        
        // "Savatga qo'shish" tugmasi
        if (e.target.classList.contains('add-to-cart-btn') || e.target.closest('.add-to-cart-btn')) {
            const button = e.target.classList.contains('add-to-cart-btn') ? e.target : e.target.closest('.add-to-cart-btn');
            const productId = parseInt(button.dataset.id);
            addToCart(productId);
        }
        
        // Mahsulot kartasi (butun kartani bosganda)
        if (e.target.closest('.product-card') && !e.target.closest('.details-btn') && !e.target.closest('.add-to-cart-btn')) {
            const card = e.target.closest('.product-card');
            const productId = parseInt(card.dataset.id);
            openProductModal(productId);
        }
        
        // Savatni ochish
        if (e.target.closest('#cart-link') || e.target.closest('a[data-section="cart"]')) {
            e.preventDefault();
            cartModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    });
    
    // Modalni yopish
    closeModalBtn.addEventListener('click', function() {
        productModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    closeCartBtn.addEventListener('click', function() {
        cartModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Modal tashqarisiga bosilganda yopish
    productModal.addEventListener('click', function(e) {
        if (e.target === productModal) {
            productModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    cartModal.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Buyurtma berish
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('Savat bo\'sh. Iltimos, avval mahsulot qo\'shing!', 'error');
            return;
        }
        
        const confirmation = confirm(`Siz ${cart.reduce((sum, item) => sum + item.quantity, 0)} ta mahsulotni ${cartTotal.toLocaleString()} so'mga sotib olmoqchimisiz?`);
        
        if (confirmation) {
            showNotification('Buyurtmangiz qabul qilindi! Tez orada operatorlarimiz siz bilan bog\'lanadi.', 'success');
            cart = [];
            updateCartDisplay();
            cartModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Qidiruv
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // "Hozir ko'ring" tugmasi
    exploreBtn.addEventListener('click', function() {
        scrollToSection('men-section');
    });
    
    // Navigatsiya linklari
    document.querySelectorAll('.manga-nav a[data-section]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.dataset.section === 'cart') return;
            
            e.preventDefault();
            
            // Aktiv linkni o'zgartirish
            document.querySelectorAll('.manga-nav a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
            
            // Tegishli bo'limga o'tish
            const section = this.dataset.section;
            scrollToSection(section === 'home' ? 'categories-section' : section === 'men' ? 'men-section' : section === 'women' ? 'women-section' : section === 'accessories' ? 'all-clothes-section' : section === 'sale' ? 'sale-section' : 'categories-section');
        });
    });
    
    // Klaviatura bilan modal yopish
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (productModal.style.display === 'flex') {
                productModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            if (cartModal.style.display === 'flex') {
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }
    });
}

// Mobil menyu
function setupMobileMenu() {
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('show');
            navToggle.innerHTML = navMenu.classList.contains('show') 
                ? '<i class="fas fa-times"></i> <span>YOPISH</span>' 
                : '<i class="fas fa-bars"></i> <span>MENYU</span>';
        });
        
        // Menyu elementlariga bosilganda menyuni yopish
        document.querySelectorAll('.manga-nav a').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    navMenu.classList.remove('show');
                    navToggle.innerHTML = '<i class="fas fa-bars"></i> <span>MENYU</span>';
                }
            });
        });
    }
}

// Qidiruvni amalga oshirish
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (query === '') {
        showNotification('Iltimos, qidiruv so\'zini kiriting!', 'error');
        return;
    }
    
    // Mahsulotlarni qidirish
    const searchResults = products.filter(product => 
        product.name.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))
    );
    
    if (searchResults.length === 0) {
        showNotification(`"${query}" bo'yicha hech narsa topilmadi`, 'error');
        return;
    }
    
    // Natijalarni ko'rsatish
    allProductsContainer.innerHTML = '';
    
    searchResults.forEach(product => {
        const productElement = createProductElement(product);
        allProductsContainer.appendChild(productElement);
    });
    
    // "Barcha kiyimlar" bo'limiga o'tish
    document.querySelectorAll('.manga-nav a').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === 'accessories') {
            link.classList.add('active');
        }
    });
    
    scrollToSection('all-clothes-section');
    showNotification(`"${query}" bo'yicha ${searchResults.length} ta natija topildi`);
}

// Bo'limga o'tish
function scrollToSection(sectionId) {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// Yuqoriga chiqish tugmasi
function setupScrollTopButton() {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Manga qahramoni interaktsiyalari
function setupCharacterInteractions() {
    let messageIndex = 0;
    const messages = [
        "Salom! Men manga qahramoniman!",
        "Yangi kiyimlarimizni ko'rdingizmi?",
        "Chegirmalar faqat bugun!",
        "Manga uslubi - eng zo'ri!",
        "Savatda nimalar bor?",
        "1900-yillar uslubi - abadiy!",
        "Har bir kiyim - sarguzasht!"
    ];
    
    // Manga qahramoniga bosilganda
    mainCharacter.addEventListener('click', function() {
        characterMessage.textContent = messages[messageIndex];
        messageIndex = (messageIndex + 1) % messages.length;
        
        // Vaqtincha ko'rsatish
        characterMessage.style.opacity = '1';
        setTimeout(() => {
            characterMessage.style.opacity = '0';
        }, 2000);
    });
    
    // Tasodifiy xabarlar
    setInterval(() => {
        if (Math.random() > 0.7) {
            characterMessage.textContent = messages[Math.floor(Math.random() * messages.length)];
            characterMessage.style.opacity = '1';
            setTimeout(() => {
                characterMessage.style.opacity = '0';
            }, 2000);
        }
    }, 10000);
}

// Audio effektlar (ixtiyoriy)
function setupAudioEffects() {
    // Faqat foydalanuvchi interaktsiyasidan so'ng ishlaydi
    document.addEventListener('click', function initAudio() {
        // Audio kontekstini yaratish
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
            window.audioContext = new AudioContext();
            
            // Bosilganda ovoz chiqarish funksiyasi
            document.addEventListener('click', function playClickSound(e) {
                // Faqat ma'lum tugmalar bosilganda
                if (e.target.closest('.manga-btn') || 
                    e.target.closest('.add-to-cart-btn') || 
                    e.target.closest('.details-btn')) {
                    
                    // Oddiy "click" ovozini yaratish
                    const oscillator = window.audioContext.createOscillator();
                    const gainNode = window.audioContext.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(window.audioContext.destination);
                    
                    oscillator.frequency.value = 800;
                    oscillator.type = 'sine';
                    
                    gainNode.gain.setValueAtTime(0.1, window.audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, window.audioContext.currentTime + 0.1);
                    
                    oscillator.start(window.audioContext.currentTime);
                    oscillator.stop(window.audioContext.currentTime + 0.1);
                }
            }, { once: true });
            
            // Faqat bir marta ishlatish uchun event listenerni olib tashlash
            document.removeEventListener('click', initAudio);
        }
    });
}

// Elementlarni animatsiya qilish
function animateElements() {
    // Scroll animatsiyalari
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Barcha animatsiya qilinadigan elementlarni kuzatish
    document.querySelectorAll('.manga-section, .category-card, .product-card, .gallery-item').forEach(el => {
        observer.observe(el);
    });
    
    // CSS animatsiyasi qo'shish
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        .animated {
            animation: fadeInUp 0.6s ease-out;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* Stagger animatsiyasi */
        .category-card:nth-child(1) { animation-delay: 0.1s; }
        .category-card:nth-child(2) { animation-delay: 0.2s; }
        .category-card:nth-child(3) { animation-delay: 0.3s; }
        .category-card:nth-child(4) { animation-delay: 0.4s; }
        .category-card:nth-child(5) { animation-delay: 0.5s; }
        .category-card:nth-child(6) { animation-delay: 0.6s; }
        .category-card:nth-child(7) { animation-delay: 0.7s; }
        .category-card:nth-child(8) { animation-delay: 0.8s; }
        
        .product-card {
            animation: fadeIn 0.5s ease-out;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(animationStyle);
}

// Ekran o'lchami o'zgarganda
window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && navMenu.classList.contains('show')) {
        navMenu.classList.remove('show');
        if (navToggle) {
            navToggle.innerHTML = '<i class="fas fa-bars"></i> <span>MENYU</span>';
        }
    }
});