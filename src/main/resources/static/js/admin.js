document.addEventListener('DOMContentLoaded', () => {
    // Security: Check if user is admin before loading data
    checkAdminAccess();

    // Initial Load
    loadInventory();
    loadOrders();
});

/**
 * Page Protection: Redirects non-admins away from this page
 */
async function checkAdminAccess() {
    const res = await authorizedFetch('/api/auth/me');
    if (!res.ok) {
        window.location.href = 'login.html';
        return;
    }
    const user = await res.json();
    if (!user.roles.includes('ROLE_ADMIN')) {
        alert("Unauthorized: Admins only.");
        window.location.href = 'index.html';
    }
}

/**
 * Create Product: Collects form data and sends to Backend
 */
async function saveProduct() {
    // Map HTML IDs to variables
    const nameEl = document.getElementById('admin-p-name');
    const priceEl = document.getElementById('admin-p-price');
    const stockEl = document.getElementById('admin-p-stock');
    const descEl = document.getElementById('admin-p-desc');
    const imgEl = document.getElementById('admin-p-img');

    // Convert values to correct types
    const product = {
        name: nameEl.value.trim(),
        price: parseFloat(priceEl.value),
        description: descEl.value.trim(),
        imageUrl: imgEl.value.trim() || "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
        stockQuantity: parseInt(stockEl.value) || 0
    };

    // Validation
    if (!product.name || isNaN(product.price)) {
        alert("Please enter a valid Name and Price!");
        return;
    }

    // Send to API
    const res = await authorizedFetch('/api/admin/products', {
        method: 'POST',
        body: JSON.stringify(product)
    });

    if (res.ok) {
        if (window.showToast) showToast("Product added! 🚀");
        else alert("Product added successfully!");

        // Clear the inputs
        nameEl.value = '';
        priceEl.value = '';
        stockEl.value = '';
        descEl.value = '';
        imgEl.value = '';

        // REFRESH THE LIST
        loadInventory();
    } else {
        const errorMsg = await res.text();
        alert("Error: " + errorMsg + ". Make sure you are logged in as Admin.");
    }
}

/**
 * Load Inventory: Fetches all products and renders them in the admin table/list
 */
async function loadInventory() {
    const container = document.getElementById('admin-inventory-list');
    if (!container) return;

    try {
        const res = await fetch('/api/products');
        const products = await res.json();

        if (products.length === 0) {
            container.innerHTML = "<p style='opacity:0.6;'>No products in catalog.</p>";
            return;
        }

        container.innerHTML = products.map(p => `
            <div class="glass" style="display: flex; justify-content: space-between; padding: 15px; margin-bottom: 10px; align-items: center;">
                <div style="display:flex; align-items:center; gap:15px;">
                    <img src="${p.imageUrl}" style="width:40px; height:40px; border-radius:5px; object-fit:cover;">
                    <div>
                        <strong style="display:block;">${p.name}</strong>
                        <small style="opacity:0.7;">$${p.price.toFixed(2)} | Stock: ${p.stockQuantity}</small>
                    </div>
                </div>
                <button onclick="deleteProduct(${p.id})"
                        style="background:rgba(239, 68, 68, 0.2); color:#ef4444; border:1px solid #ef4444; padding:8px 15px; border-radius:8px; cursor:pointer; font-weight:600; transition:0.3s;"
                        onmouseover="this.style.background='#ef4444'; this.style.color='white'"
                        onmouseout="this.style.background='rgba(239, 68, 68, 0.2)'; this.style.color='#ef4444'">
                    Delete
                </button>
            </div>
        `).join('');
    } catch (err) {
        console.error("Inventory Load Error:", err);
    }

    // Inside loadInventory() mapping:
    const lowStock = p.stockQuantity < 5;
    return `
        <div class="glass" style="display: flex; justify-content: space-between; padding: 10px; margin-bottom: 10px; align-items: center; border-left: 4px solid ${lowStock ? '#ef4444' : 'transparent'};">
            <div style="display:flex; align-items:center; gap:10px;">
                <img src="${p.imageUrl}" style="width:40px; height:40px; border-radius:5px; object-fit:cover;">
                <span>${p.name}</span>
            </div>
            <div style="display:flex; align-items:center; gap:20px;">
                <span style="color: ${lowStock ? '#ef4444' : 'inherit'}; font-weight: ${lowStock ? 'bold' : 'normal'};">
                    ${p.stockQuantity} in stock ${lowStock ? '⚠️' : ''}
                </span>
                <button onclick="deleteProduct(${p.id})" class="delete-btn">Delete</button>
            </div>
        </div>
    `;
}

/**
 * Delete Product: Removes item from Database
 */
async function deleteProduct(id) {
    if (!confirm("Are you sure? This will remove the item from the Hub.")) return;

    const res = await authorizedFetch(`/api/admin/products/${id}`, {
        method: 'DELETE'
    });

    if (res.ok) {
        loadInventory();
        if (window.showToast) showToast("Product removed.");
    } else {
        alert("Delete failed. Product might be in an active order.");
    }
}

/**
 * Load Orders: Displays all customer purchases
 */
async function loadOrders() {
    const container = document.getElementById('admin-orders-list');
    if (!container) return;

    try {
        const res = await authorizedFetch('/api/admin/orders');
        const orders = await res.json();

        if (orders.length === 0) {
            container.innerHTML = "<p style='opacity:0.6;'>No orders placed yet.</p>";
            return;
        }

        container.innerHTML = orders.map(o => `
            <div class="glass" style="padding: 1.2rem; margin-bottom: 12px; border-left: 4px solid var(--primary);">
                <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                    <div>
                        <p><strong>Order #${o.id}</strong></p>
                        <p style="font-size: 0.85rem; color: var(--text-muted);">Customer: ${o.user.username}</p>
                        <p style="font-size: 0.85rem; color: var(--text-muted);">Date: ${new Date(o.orderDate).toLocaleString()}</p>
                    </div>
                    <div style="text-align: right;">
                        <p style="font-weight: 800; font-size: 1.1rem; color: var(--accent);">$${o.totalAmount.toFixed(2)}</p>
                        <span style="font-size: 0.75rem; background: var(--primary-glow); padding: 3px 8px; border-radius: 5px;">${o.status}</span>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (err) {
        console.error("Orders Load Error:", err);
        container.innerHTML = "<p>Error fetching orders.</p>";
    }
}