// ===========================
// DATA PRODUK KOPI
// ===========================
const products = [
    {
        id: 1,
        name: "Americano Signature",
        price: 28000,
        image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&h=400&fit=crop",
        description: "Espresso double shot yang dipadukan dengan air panas untuk rasa bold."
    },
    {
        id: 2,
        name: "Caramel Latte",
        price: 35000,
        image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=600&h=400",
        description: "Perpaduan espresso, susu, dan saus caramel rumahan dengan foam lembut."
    },
    {
        id: 3,
        name: "Kopi Tubruk Nusantara",
        price: 20000,
        image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&h=400&fit=crop",
        description: "Biji single origin digiling kasar dan diseduh langsung ala nusantara."
    },
    {
        id: 4,
        name: "Hazelnut Cappuccino",
        price: 36000,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop",
        description: "Espresso dengan steamed milk dan busa halus plus aroma hazelnut premium."
    },
    {
        id: 5,
        name: "Cold Brew Citrus",
        price: 32000,
        image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&h=400&fit=crop",
        description: "Ekstraksi 18 jam dengan sentuhan lemon untuk sensasi segar."
    },
    {
        id: 6,
        name: "Affogato Vanilla",
        price: 38000,
        image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&h=400&fit=crop",
        description: "Scoop gelato vanila yang disiram espresso panas kaya aroma."
    }
];

// ===========================
// KERANJANG BELANJA
// ===========================
let cart = [];
let selectedPayment = '';
let customerLocation = '';

// Tampilkan daftar produk ke halaman
function displayProducts() {
    const productList = document.getElementById('productList');
    if (!productList) return;
    productList.innerHTML = '';

    products.forEach(product => {
        const productCard = `
            <div class="col-md-4 col-sm-6 mb-4 d-flex">
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.src='https://via.placeholder.com/400x300?text=Kopi'; this.onerror=null;">
                    <div class="product-title">${product.name}</div>
                    <p class="text-muted product-description">${product.description}</p>
                    <div class="product-price">Rp ${formatNumber(product.price)}</div>
                    <button class="btn btn-add-cart w-100 mb-2" onclick="showProductDetail(${product.id})">
                        <i class="bi bi-info-circle"></i> Lihat Detail
                    </button>
                    <button class="btn btn-add-cart w-100" onclick="addToCart(${product.id})">
                        <i class="bi bi-cart-plus"></i> Tambah ke Keranjang
                    </button>
                </div>
            </div>
        `;
        productList.innerHTML += productCard;
    });
}

// Tampilkan detail produk berdasarkan ID
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const productListSection = document.getElementById('products');
    const productDetailSection = document.getElementById('productDetail');
    const productDetailContent = document.getElementById('productDetailContent');

    if (productListSection && productDetailSection && productDetailContent) {
        productListSection.style.display = 'none';
        productDetailSection.style.display = 'block';

        productDetailContent.innerHTML = `
            <img src="${product.image}" alt="${product.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.src='https://via.placeholder.com/400x300?text=Kopi'; this.onerror=null;">
            <h2 class="product-detail-title">${product.name}</h2>
            <div class="product-detail-price">Rp ${formatNumber(product.price)}</div>
            <p class="product-detail-description">${product.description}</p>
            <div class="d-grid gap-2">
                <button class="btn btn-add-cart" onclick="addToCart(${product.id}); showProductList();">
                    <i class="bi bi-cart-plus"></i> Tambah ke Keranjang
                </button>
                <button class="btn btn-primary" onclick="buyViaWhatsApp(${product.id})">
                    <i class="bi bi-whatsapp"></i> Beli via WhatsApp
                </button>
            </div>
        `;

        // Scroll ke atas
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Kembali ke daftar produk
function showProductList() {
    const productListSection = document.getElementById('products');
    const productDetailSection = document.getElementById('productDetail');

    if (productListSection && productDetailSection) {
        productListSection.style.display = 'block';
        productDetailSection.style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Check detail produk dari URL hash
function checkProductDetailFromURL() {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#product-')) {
        const productId = parseInt(hash.replace('#product-', ''));
        if (productId) {
            showProductDetail(productId);
        }
    }
}

// Format angka harga (titik ribuan)
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Tambah produk ke keranjang
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Update tampilan keranjang (sidebar + badge)
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartBadge = document.getElementById('cartBadge');
    const cartTotal = document.getElementById('cartTotal');

    if (!cartItems || !cartBadge || !cartTotal) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center text-muted">Keranjang masih kosong</p>';
        cartTotal.textContent = 'Total: Rp 0';
        return;
    }

    let cartHTML = '';
    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        cartHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>Rp ${formatNumber(item.price)} x ${item.quantity}</small>
                </div>
                <div class="quantity-control">
                    <button class="btn-qty" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="btn-qty" onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="text-end">
                    <strong>Rp ${formatNumber(subtotal)}</strong><br>
                    <button class="btn btn-sm btn-danger mt-2" onclick="removeFromCart(${item.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });

    cartItems.innerHTML = cartHTML;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `Total: Rp ${formatNumber(total)}`;
}

// Ubah jumlah item di keranjang
function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Hapus item dari keranjang
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Buka / tutup sidebar keranjang (offcanvas Bootstrap)
function toggleCart() {
    const sidebarEl = document.getElementById('cartSidebar');
    if (!sidebarEl) return;
    const cartSidebar = new bootstrap.Offcanvas(sidebarEl);
    cartSidebar.toggle();
}

// ===========================
// PEMBAYARAN VIA WHATSAPP
// ===========================
// WhatsApp number (ganti dengan nomor WhatsApp Anda)
const whatsappNumber = '628993116821'; // Format: 62XXXXXXXXXX (tanpa +)

// Checkout via WhatsApp dari keranjang
function checkoutViaWhatsApp() {
    if (cart.length === 0) {
        alert('Keranjang masih kosong!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let message = `Halo, saya ingin memesan:\n\n`;
    
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}\n`;
        message += `   Jumlah: ${item.quantity}x\n`;
        message += `   Harga: Rp ${formatNumber(item.price)} x ${item.quantity} = Rp ${formatNumber(item.price * item.quantity)}\n\n`;
    });
    
    message += `Total: Rp ${formatNumber(total)}\n\n`;
    message += `Mohon konfirmasi ketersediaan dan metode pembayaran. Terima kasih!`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Beli langsung via WhatsApp (dari detail produk)
function buyViaWhatsApp(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const message = `Halo, saya tertarik dengan produk:\n\n`;
    const messageBody = `${message}*${product.name}*\nHarga: Rp ${formatNumber(product.price)}\n\n${product.description}\n\nMohon info ketersediaan dan cara pemesanan. Terima kasih!`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageBody)}`;
    window.open(whatsappURL, '_blank');
}

// ===========================
// SMOOTH SCROLL
// ===========================
// Smooth scroll untuk link navbar ke section
function setupSmoothScroll() {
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
}

// ===========================
// INISIALISASI AWAL
// ===========================
// Inisialisasi
function init() {
    displayProducts();
    updateCart();
    setupSmoothScroll();
    checkProductDetailFromURL();
}

window.addEventListener('load', init);
window.addEventListener('hashchange', checkProductDetailFromURL);

