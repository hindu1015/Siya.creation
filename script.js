const products = [{
        id: 1,
        name: "Blue Bangles",
        category: "Bangles",
        price: 180,
        originalPrice: 200,
        img: "images/Blue Bangles.png",
        badge: "Best Seller",
        description: "A festive statement necklace with detailed handcrafted finishing."
    },
    {
        id: 2,
        name: "Green Lotus Bangles",
        category: "Bangles",
        price: 250,
        originalPrice: 300,
        img: "images/WhatsApp Image 2026-02-10 at 1.53.48 PM (1).jpeg",
        badge: "New Arrival",
        description: "A rich layered piece designed for weddings and grand celebrations."
    },
    {
        id: 3,
        name: "Classic Pink Bangles",
        category: "Bangles",
        price: 150,
        originalPrice: 170,
        img: "images/pink bangales.png",
        badge: "Everyday",
        description: "A simple, polished pendant chain made for effortless daily wear."
    },
    {
        id: 4,
        name: "Lotus Necklace",
        category: "Necklaces",
        price: 250,
        originalPrice: 300,
        img: "images/green lotus.png",
        badge: "Limited Edit",
        description: "Light-catching bangles with a polished handcrafted profile."
    },
    {
        id: 5,
        name: "Red Green Floral Beaded Necklace",
        category: "Necklaces",
        price: 250,
        originalPrice: 300,
        img: "images/red green.png",
        badge: "Elegant",
        description: "Graceful bangles with pearl-inspired detailing for festive dressing."
    },
    {
        id: 6,
        name: "White Floral Beaded Necklace",
        category: "Necklaces",
        price: 250,
        originalPrice: 300,
        img: "images/white.png",
        badge: "Premium",
        description: "Statement bangles with stonework accents and a bridal-ready finish."
    },
    {
        id: 7,
        name: "Chandrakor Nath",
        category: "Nath",
        price: 210,
        originalPrice: 250,
        img: "images/Chandrakor.png",
        badge: "Editors Pick",
        description: "Elegant earrings designed to elevate both festive and formal looks."
    },
    {
        id: 8,
        name: "Moti Nath",
        category: "Nath",
        price: 210,
        originalPrice: 250,
        img: "images/Moti Nath.png",
        badge: "Trending",
        description: "Bright mirror-style drops that add shine and movement to your outfit."
    },
    {
        id: 9,
        name: "Red Floral Necklace",
        category: "Necklaces",
        price: 250,
        originalPrice: 280,
        img: "images/red.png",
        badge: "Gift Pick",
        description: "Soft floral studs with a feminine handcrafted silhouette."
    },
    {
        id: 10,
        name: "White Lotus Necklace",
        category: "Necklaces",
        price: 250,
        originalPrice: 300,
        img: "images/white lotus.png",
        badge: "Bridal Favourite",
        description: "A rich bridal-inspired set made for standout ceremony styling."
    },
    {
        id: 11,
        name: "Wedding Day Regal Set",
        category: "Bridal",
        price: 450,
        originalPrice: 500,
        img: "images/regal set.png",
        badge: "Royal",
        description: "A complete regal set crafted for wedding-day layering and impact."
    },
    {
        id: 12,
        name: "Trio Saree Pin Set",
        category: "Bridal",
        price: 150,
        originalPrice: 180,
        img: "images/sadi pin.png",
        badge: "Handpicked",
        description: "A traditional bridal combination with rich tones and timeless detailing."
    },
    {
        id: 13,
        name: "Purple Kundan Bangle",
        category: "Bangles",
        price: 170,
        originalPrice: 220,
        img: "images/purpule bangle.png",
        badge: "New Arrival",
        description: "An evening-ready accessory designed to pair with festive looks."
    },
    {
        id: 14,
        name: "Red Silk Thread Bengle",
        category: "Bangles",
        price: 220,
        originalPrice: 250,
        img: "images/red silk bangle.png",
        badge: "Artisan",
        description: "A handcrafted potli bag with rich embroidery and festive charm."
    },
    {
        id: 15,
        name: "green Kundan Bangles",
        category: "Bangles",
        price: 150,
        originalPrice: 180,
        img: "images/green bangle.png",
        badge: "Evening Edit",
        description: "A sleek statement clutch that complements occasion wear beautifully."
    },
    {
        id: 16,
        name: "Gulmohar Mangalsutra",
        category: "Gifting",
        price: 210,
        originalPrice: 250,
        img: "images/mangalsutra.png",
        badge: "Gift Pick",
        description: "A premium gifting option styled for elegant jewellery presentation."
    },
    {
        id: 17,
        name: "Moti Mala",
        category: "Gifting",
        price: 190,
        originalPrice: 250,
        img: "images/Moti Mala.jpeg",
        badge: "Best Seller",
        description: "A classic pearl necklace designed for gifting and special occasions."
    },
    {
        id: 18,
        name: "Mutkamanjiri Sari Chokar",
        category: "Gifting",
        price: 330,
        originalPrice: 370,
        img: "images/MuktaManjiri.png",
        badge: "Best Seller",
        description: "A classic pearl necklace designed for gifting and special occasions."
    },
      {
        id: 19,
        name: "Red Kundan Bangles",
        category: "Bangles",
        price: 150,
        originalPrice: 170,
        img: "images/red bangles.png",
        badge: "Best Seller",
        description: "A classic pearl necklace designed for gifting and special occasions."
    }

];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let user = JSON.parse(localStorage.getItem("user")) || null;
const whatsappNumber = "919503385085";
let activeCategory = "All";
let paymentScreenshot = null;
const paymentQrImage = "images/QR code.jpeg";

const categoryLabels = {
    All: "All Pieces",
    Necklaces: "Necklaces",
    Bangles: "Bangles",
    Nath: "Nath",
    Bridal: "Bridal",
    Accessories: "Accessories",
    Gifting: "Gifting"
};

const categoryDescriptions = {
    Necklaces: "Elegant statements and delicate designs",
    Bangles: "Graceful wrist adornments",
    Nath: "Traditional nose rings with festive charm",
    Bridal: "Premium wedding collections",
    Accessories: "Complementary festive pieces",
    Gifting: "Perfect presents for loved ones"
};

const categoryPosterImages = {
    Bangles: "images/pink bangales.png",
    Necklaces: "images/green lotus.png",
    Nath: "images/Chandrakor.png",
    Bridal: "images/Sadi Pin.png",
    Gifting: "images/Moti Mala.jpeg"
};

function formatPrice(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value);
}

function getDiscount(product) {
    return Math.max(0, Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100));
}

function getRating(product) {
    return (4.1 + (product.id % 8) / 10).toFixed(1);
}

function getReviews(product) {
    return 80 + product.id * 37;
}

function getImageReference(imagePath) {
    if (/^https?:\/\//i.test(imagePath)) {
        return imagePath;
    }

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        return new URL(imagePath, window.location.href).href;
    }

    return imagePath;
}

function openWhatsApp(url) {
    const popup = window.open(url, "_blank");

    if (popup && !popup.closed) {
        return;
    }

    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cart-count").textContent = count;
}

function renderCategoryShowcase() {
    const container = document.getElementById("category-showcase");
    const categories = [...new Set(products.map((product) => product.category))];

    container.innerHTML = categories.map((category) => {
        const posterImage = categoryPosterImages[category] || products.find((product) => product.category === category) ?.img || "";

        return `
            <div class="collection-card" onclick="setCategory('${category}')">
                <img src="${posterImage}" alt="${category} collection">
                <div class="collection-copy">
                    <div class="eyebrow">${products.filter((product) => product.category === category).length} styles</div>
                    <h3>${category}</h3>
                    <p>${categoryDescriptions[category] || "Curated handmade pieces"}</p>
                    <a href="#shop">Shop ${category}</a>
                </div>
            </div>
        `;
    }).join("");
}

function renderCategoryFilters() {
    const container = document.getElementById("category-filters");
    const categories = ["All", ...new Set(products.map((product) => product.category))];

    container.innerHTML = categories.map((category) => `
        <button
            class="filter-btn ${category === activeCategory ? "active" : ""}"
            type="button"
            onclick="setCategory('${category.replace(/'/g, "\\'")}')"
        >
            ${categoryLabels[category] || category}
        </button>
    `).join("");
}

function setCategory(category) {
    activeCategory = category;
    renderCategoryFilters();
    showProducts();
}

function getFilteredProducts() {
    const searchValue = document.getElementById("search-input").value.trim().toLowerCase();
    const sortValue = document.getElementById("sort-select").value;

    let filteredProducts = products.filter((product) => {
        const categoryMatch = activeCategory === "All" || product.category === activeCategory;
        const searchMatch = !searchValue || [
            product.name,
            product.category,
            product.badge,
            product.description
        ].join(" ").toLowerCase().includes(searchValue);

        return categoryMatch && searchMatch;
    });

    if (sortValue === "low-high") {
        filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high-low") {
        filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
    }

    if (sortValue === "discount") {
        filteredProducts = [...filteredProducts].sort((a, b) => getDiscount(b) - getDiscount(a));
    }

    return filteredProducts;
}

function showProducts() {
    const filteredProducts = getFilteredProducts();
    const countLabel = document.getElementById("product-count");
    if (countLabel) {
        countLabel.textContent = `${filteredProducts.length} product${filteredProducts.length === 1 ? "" : "s"}`;
    }

    const html = filteredProducts.map((product, index) => `
        <article class="product reveal-up" style="transition-delay: ${Math.min(index * 45, 260)}ms">
            <div class="product-image">
                <span class="offer-badge">${getDiscount(product)}% OFF</span>
                <img src="${product.img}" alt="${product.name}">
            </div>
            <div class="product-body">
                <div class="product-meta">
                    <span>${product.category}</span>
                    <span class="tag-pill">${product.badge}</span>
                </div>
                <h3>${product.name}</h3>
                <div class="rating-row">
                    <span>${getRating(product)} star</span>
                    <small>${getReviews(product)} reviews</small>
                </div>
                <p>${product.description}</p>
                <div class="product-price-row">
                    <div class="price-wrap">
                        <span class="price">${formatPrice(product.price)}</span>
                        <span class="original-price">${formatPrice(product.originalPrice)}</span>
                    </div>
                    <span class="market-delivery">Free delivery</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-ghost" type="button" onclick="addCart(${product.id})">Add</button>
                    <button class="btn btn-primary" type="button" onclick="buyNow(${product.id})">Buy Now</button>
                </div>
            </div>
        </article>
    `).join("");

    document.getElementById("products").innerHTML = html || '<div class="empty">No products found. Try another search or category.</div>';
    revealOnScroll();
}

function addCart(id) {
    const item = products.find((product) => product.id === id);
    const existing = cart.find((entry) => entry.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({...item, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showToast("Added to bag");
}

function buyNow(id) {
    const item = products.find((product) => product.id === id);
    const existing = cart.find((entry) => entry.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({...item, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    checkout();
    document.getElementById("cart-panel").classList.add("active");
    document.getElementById("cart-panel").setAttribute("aria-hidden", "false");
}

function openCartPage() {
    const panel = document.getElementById("cart-panel");
    const cartView = document.getElementById("cart-view");

    if (!cart.length) {
        cartView.innerHTML = `
            <div class="cart-head">
                <div>
                    <div class="eyebrow">Shopping bag</div>
                    <h2>Your bag is empty</h2>
                </div>
                <button class="icon-btn" type="button" onclick="closeCart()">X</button>
            </div>
            <div class="empty">
                Add your favourite jewellery pieces and they will appear here.
            </div>
        `;
    } else {
        const itemsHtml = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div>
                    <h4>${item.name}</h4>
                    <div>${item.category}</div>
                    <div>${formatPrice(item.price)}</div>
                    <div class="qty-row">
                        <button type="button" onclick="changeQty(${index}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button type="button" onclick="changeQty(${index}, 1)">+</button>
                        <button class="btn btn-soft" type="button" onclick="removeItem(${index})">Remove</button>
                    </div>
                </div>
            </div>
        `).join("");

        const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

        cartView.innerHTML = `
            <div class="cart-head">
                <div>
                    <div class="eyebrow">Shopping bag</div>
                    <h2>Your selected pieces</h2>
                </div>
                <button class="icon-btn" type="button" onclick="closeCart()">X</button>
            </div>
            ${itemsHtml}
            <div class="summary">
                <div class="summary-row">
                    <span>Items</span>
                    <strong>${cart.reduce((sum, item) => sum + item.qty, 0)}</strong>
                </div>
                <div class="summary-row">
                    <span>Total</span>
                    <strong>${formatPrice(total)}</strong>
                </div>
                <button class="btn btn-primary btn-block" type="button" onclick="checkout()">Proceed to Checkout</button>
            </div>
        `;
    }

    panel.classList.add("active");
    panel.setAttribute("aria-hidden", "false");
}

function closeCart() {
    const panel = document.getElementById("cart-panel");
    panel.classList.remove("active");
    panel.setAttribute("aria-hidden", "true");
}

function changeQty(index, change) {
    cart[index].qty += change;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    openCartPage();
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    openCartPage();
    showToast("Item removed");
}

function buildPaymentQrDataUrl(amount) {
    const safeAmount = Math.max(0, amount);
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
            <rect width="320" height="320" rx="28" fill="#fff8f8"/>
            <rect x="28" y="28" width="120" height="120" fill="#8B1E2D"/>
            <rect x="172" y="28" width="120" height="120" fill="#8B1E2D"/>
            <rect x="28" y="172" width="120" height="120" fill="#8B1E2D"/>
            <rect x="70" y="70" width="36" height="36" fill="#fff8f8"/>
            <rect x="214" y="70" width="36" height="36" fill="#fff8f8"/>
            <rect x="70" y="214" width="36" height="36" fill="#fff8f8"/>
            <rect x="112" y="112" width="28" height="28" fill="#8B1E2D"/>
            <rect x="180" y="180" width="28" height="28" fill="#8B1E2D"/>
            <rect x="214" y="214" width="36" height="36" fill="#fff8f8"/>
            <rect x="112" y="180" width="28" height="28" fill="#8B1E2D"/>
            <rect x="180" y="112" width="28" height="28" fill="#8B1E2D"/>
            <rect x="142" y="142" width="36" height="36" fill="#8B1E2D"/>
            <rect x="142" y="214" width="36" height="36" fill="#8B1E2D"/>
            <rect x="214" y="142" width="36" height="36" fill="#8B1E2D"/>
            <text x="160" y="286" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#8B1E2D">VP Handmade</text>
            <text x="160" y="308" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#B8312F">Pay ${formatPrice(safeAmount)}</text>
        </svg>`;

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function getPaymentQrSrc(amount) {
    if (paymentQrImage) {
        return paymentQrImage;
    }

    return buildPaymentQrDataUrl(amount);
}

function getPaymentLabel(method) {
    if (method === "UPI") {
        return "Pay with UPI / PhonePe";
    }
    if (method === "Bank Transfer") {
        return "Pay by Bank Transfer";
    }
    return "Cash on Delivery";
}

function updateCheckoutPaymentSection() {
    const paymentSelect = document.getElementById("payment");
    const paymentSection = document.getElementById("payment-qr-section");
    const qrImage = document.getElementById("payment-qr");
    const amountLabel = document.getElementById("payment-amount");
    const paymentHeader = document.querySelector("#payment-qr-section .payment-card-head h3");
    const paymentNote = document.querySelector(".payment-note");

    if (!paymentSelect || !paymentSection || !qrImage || !amountLabel || !paymentHeader || !paymentNote) {
        return;
    }

    const shouldShowOnlinePay = paymentSelect.value !== "Cash on Delivery";
    paymentSection.style.display = shouldShowOnlinePay ? "block" : "none";
    paymentHeader.textContent = getPaymentLabel(paymentSelect.value);
    paymentNote.textContent = shouldShowOnlinePay
        ? "Scan the QR code to pay the exact amount, then upload the payment screenshot proof."
        : "Cash on delivery selected. No QR payment is required.";

    if (shouldShowOnlinePay) {
        const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        amountLabel.textContent = formatPrice(total);
        qrImage.src = getPaymentQrSrc(total);
    }
}

function handlePaymentScreenshotUpload(event) {
    const file = event.target.files && event.target.files[0];
    const preview = document.getElementById("payment-proof-preview");

    if (!file) {
        paymentScreenshot = null;
        if (preview) {
            preview.innerHTML = "";
        }
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        paymentScreenshot = reader.result;
        if (preview) {
            preview.innerHTML = `<img src="${reader.result}" alt="Payment screenshot preview">`;
        }
    };
    reader.readAsDataURL(file);
}

function checkout() {
    const cartView = document.getElementById("cart-view");
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartView.innerHTML = `
        <div class="cart-head">
            <div>
                <div class="eyebrow">Checkout</div>
                <h2>Complete your order</h2>
            </div>
            <button class="icon-btn" type="button" onclick="closeCart()">X</button>
        </div>
        <div class="field">
            <label for="full-name">Full Name</label>
            <input id="full-name" type="text" placeholder="Enter your full name">
        </div>
        <div class="field">
            <label for="phone">Phone Number</label>
            <input id="phone" type="tel" placeholder="Enter your phone number">
        </div>
        <div class="field">
            <label for="address">Address</label>
            <input id="address" type="text" placeholder="Enter delivery address">
        </div>
        <div class="field">
            <label for="payment">Payment Method</label>
            <select id="payment" onchange="updateCheckoutPaymentSection()">
                <option>Cash on Delivery</option>
                <option>UPI</option>
                <option>Bank Transfer</option>
            </select>
        </div>
        <div id="payment-qr-section" class="payment-card">
            <div class="payment-card-head">
                <div>
                    <div class="eyebrow">Secure payment</div>
                    <h3>Scan to pay</h3>
                </div>
                <span class="payment-pill" id="payment-amount">${formatPrice(total)}</span>
            </div>
            <div class="payment-qr-wrap">
                <img id="payment-qr" src="${getPaymentQrSrc(total)}" alt="QR code for payment" onerror="this.onerror=null; this.src='${buildPaymentQrDataUrl(total)}'">
            </div>
            <p class="payment-note">Please scan the QR code to complete the payment. After paying, upload the proof screenshot below.</p>
            <div class="field">
                <label for="payment-screenshot">Upload payment screenshot</label>
                <input id="payment-screenshot" type="file" accept="image/*">
            </div>
            <div id="payment-proof-preview" class="payment-preview"></div>
        </div>
        <div class="summary">
            <div class="summary-row">
                <span>Total payable</span>
                <strong>${formatPrice(total)}</strong>
            </div>
            <div class="checkout-actions">
                <button class="btn btn-primary btn-block" type="button" onclick="placeOrder()">Place Order on WhatsApp</button>
                <button class="btn btn-ghost btn-block" type="button" onclick="openCartPage()">Back to Bag</button>
            </div>
        </div>
    `;

    const paymentSelect = document.getElementById("payment");
    const paymentScreenshotInput = document.getElementById("payment-screenshot");

    if (paymentSelect) {
        paymentSelect.onchange = updateCheckoutPaymentSection;
    }

    if (paymentScreenshotInput) {
        paymentScreenshotInput.onchange = handlePaymentScreenshotUpload;
    }

    updateCheckoutPaymentSection();
}

function placeOrder() {
    const fullName = document.getElementById("full-name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;
    if (!fullName || !phone || !address) {
        showToast("Please fill all checkout details");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const paymentProofText = paymentScreenshot ? "Payment screenshot uploaded for verification." : "No payment screenshot uploaded yet.";
    const itemLines = cart.map((item, index) => {
        const lineTotal = item.price * item.qty;

        return [
            `${index + 1}. ${item.name}`,
            `Category: ${item.category}`,
            `Qty: ${item.qty}`,
            `Price: ${formatPrice(item.price)}`,
            `Item Total: ${formatPrice(lineTotal)}`,
            `Image: ${getImageReference(item.img)}`
        ].join("\n");
    }).join("\n\n");

    const orderMessage = [
        "New Jewellery Order - VP Handmade",
        "",
        `Customer Name: ${fullName}`,
        `Phone Number: ${phone}`,
        `Address: ${address}`,
        `Payment Method: ${payment || "Not selected"}`,
        `Payment Proof: ${paymentProofText}`,
        `Customer Email: ${user?.email || "Not provided"}`,
        "",
        "Ordered Products:",
        itemLines,
        "",
        `Grand Total: ${formatPrice(total)}`
    ].join("\n");

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(orderMessage)}`;
    openWhatsApp(whatsappUrl);

    cart = [];
    paymentScreenshot = null;
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    closeCart();
    showToast("Redirecting to WhatsApp");
}

function openLogin() {
    const modal = document.getElementById("login-modal");
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
}

function closeLogin() {
    const modal = document.getElementById("login-modal");
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
}

function register() {
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("pass").value.trim();

    if (!email || !pass) {
        showToast("Enter email and password first");
        return;
    }

    user = { email, pass };
    localStorage.setItem("user", JSON.stringify(user));
    showToast("Account created");
    setTimeout(() => closeLogin(), 500);
}

function login() {
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("pass").value.trim();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser && savedUser.email === email && savedUser.pass === pass) {
        user = savedUser;
        showToast("Login successful");
        closeLogin();
    } else {
        showToast("Invalid email or password");
    }
}

function revealOnScroll() {
    document.querySelectorAll(".reveal-up, .product").forEach((element) => {
        const top = element.getBoundingClientRect().top;

        if (top < window.innerHeight - 70) {
            element.classList.add("visible");
        }
    });
}

function updateHeaderStyle() {
    const header = document.getElementById("header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("scroll", updateHeaderStyle);
document.addEventListener("DOMContentLoaded", () => {
    renderCategoryShowcase();
    renderCategoryFilters();
    showProducts();
    updateCartCount();
    revealOnScroll();
    updateHeaderStyle();
});