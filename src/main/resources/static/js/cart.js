document.addEventListener('DOMContentLoaded', loadCart);

async function loadCart() {
    const container = document.getElementById('cart-items');
    if (!container) return;

    const res = await authorizedFetch('/api/user/cart');
    if (!res.ok) return;

    const items = await res.json();
    let total = 0;

    // Inside loadCart()
    if (items.length === 0) {
        container.innerHTML = `
            <div class="glass reveal" style="padding: 3rem; text-align: center; grid-column: 1/-1;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🛍️</div>
                <h3>Your hub is empty</h3>
                <p style="opacity: 0.6; margin-bottom: 2rem;">Looks like you haven't secured any gear yet.</p>
                <a href="index.html" class="btn-primary">Start Shopping</a>
            </div>
        `;
        updateDisplay(0);
        return;
    }

    container.innerHTML = items.map(item => {
        const itemPrice = item.product.price * item.quantity;
        total += itemPrice;
        return `
            <div class="glass" style="display: flex; gap: 1.5rem; padding: 1.2rem; margin-bottom: 1rem; align-items: center;">
                <img src="${item.product.imageUrl}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 10px;">
                <div style="flex-grow: 1;">
                    <h4 style="margin:0;">${item.product.name}</h4>
                    <p style="color: var(--text-muted); font-size: 0.8rem;">$${item.product.price} each</p>

                    <!-- Quantity Controls -->
                    <div style="display: flex; align-items: center; gap: 10px; margin-top: 8px;">
                        <button onclick="updateQty(${item.id}, ${item.quantity - 1})" class="btn-qty">-</button>
                        <span style="font-weight: bold;">${item.quantity}</span>
                        <button onclick="updateQty(${item.id}, ${item.quantity + 1})" class="btn-qty">+</button>
                    </div>
                </div>
                <div style="text-align: right;">
                    <p style="font-weight: 800; font-size: 1.1rem;">$${itemPrice.toFixed(2)}</p>
                    <button onclick="removeItem(${item.id})" style="background:none; border:none; cursor:pointer; color:#ef4444; font-size: 0.8rem; margin-top: 10px;">Remove 🗑️</button>
                </div>
            </div>
        `;
    }).join('');

    document.getElementById('subtotal').innerText = `$${total.toFixed(2)}`;
    document.getElementById('total-price').innerText = `$${total.toFixed(2)}`;
}

async function handleCheckout() {
    const res = await authorizedFetch('/api/user/checkout', { method: 'POST' });
    if (res.ok) {
        alert("Order Successful! Gear is on the way. 🚀");
        window.location.href = "index.html";
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    loadOrderHistory(); // <--- MAKE SURE THIS IS CALLED
});

async function loadOrderHistory() {
    const container = document.getElementById('user-orders');
    if (!container) return;

    try {
        const res = await authorizedFetch('/api/user/orders');
        if (!res.ok) return;

        const orders = await res.json();
        if (orders.length === 0) {
            container.innerHTML = "<p style='opacity:0.6; padding:1rem;'>No previous orders found.</p>";
            return;
        }

        container.innerHTML = orders.map(o => `
            <div class="glass" style="padding: 1.2rem; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid var(--accent);">
                <div>
                    <h4 style="margin:0;">Order #${o.id}</h4>
                    <p style="font-size: 0.8rem; opacity: 0.7; margin: 4px 0;">${new Date(o.orderDate).toLocaleDateString()}</p>
                </div>
                <div style="text-align: right;">
                    <p style="font-weight: 800; color: var(--text);">$${o.totalAmount.toFixed(2)}</p>
                    <span style="font-size: 0.7rem; background: var(--primary-glow); padding: 2px 8px; border-radius: 4px; color: var(--primary); font-weight: bold;">
                        ${o.status}
                    </span>
                </div>
            </div>
        `).join('');

        // Trigger the reveal animation if you have ui.js
        if (window.initScrollReveal) window.initScrollReveal();

    } catch (err) {
        console.error("Order history failed to load", err);
    }
}

async function updateQty(id, newQty) {
    if (newQty < 1) return removeItem(id);
    const res = await authorizedFetch(`/api/user/cart/update/${id}?qty=${newQty}`, { method: 'PUT' });
    if (res.ok) loadCart();
}

async function removeItem(id) {
    if (!confirm("Remove item from hub?")) return;
    const res = await authorizedFetch(`/api/user/cart/remove/${id}`, { method: 'DELETE' });
    if (res.ok) loadCart();
}