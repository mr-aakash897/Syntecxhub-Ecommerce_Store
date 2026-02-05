document.addEventListener('DOMContentLoaded', loadProducts);

async function loadProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    try {
        const res = await fetch('/api/products');
        const products = await res.json();

        // Inside loadProducts() mapping:
        grid.innerHTML = products.map(p => {
            const isOutOfStock = p.stockQuantity <= 0;

            return `
            <div class="glass hover-lift reveal" style="padding: 1.2rem; position: relative; opacity: ${isOutOfStock ? '0.7' : '1'};">
                ${isOutOfStock ? '<span class="sold-out-badge">Sold Out</span>' : ''}
                <div style="height: 220px; overflow: hidden; border-radius: 12px; margin-bottom: 1rem;">
                    <img src="${p.imageUrl}" style="width: 100%; height: 100%; object-fit: cover; filter: ${isOutOfStock ? 'grayscale(1)' : 'none'};">
                </div>
                <h3>${p.name}</h3>
                <p style="color: var(--text-muted); font-size: 0.8rem;">Stock: ${p.stockQuantity}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem;">
                    <span style="font-weight: 800; font-size: 1.4rem;">$${p.price.toFixed(2)}</span>
                    <button class="btn-primary"
                            onclick="${isOutOfStock ? '' : `addToCart(${p.id})`}"
                            style="${isOutOfStock ? 'background: #444; cursor: not-allowed; box-shadow: none;' : ''}"
                            ${isOutOfStock ? 'disabled' : ''}>
                        ${isOutOfStock ? 'Out of Stock' : 'Add +'}
                    </button>
                </div>
            </div>
            `;
        }).join('');

        if (window.initScrollReveal) window.initScrollReveal();
    } catch (err) {
        grid.innerHTML = "<p>Catalog offline. Try again later.</p>";
    }
}

async function addToCart(id) {
    const res = await authorizedFetch(`/api/user/cart/add/${id}?qty=1`, { method: 'POST' });
    if (res.ok) {
        if (window.showToast) showToast("Added to your collection! ✨");
        else alert("Added to cart!");
    } else {
        window.location.href = "login.html";
    }
}

// Add this inside loadProducts or as a separate listener
document.getElementById('search-bar').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('#product-grid > div');

    cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        const desc = card.querySelector('p').innerText.toLowerCase();
        if (title.includes(term) || desc.includes(term)) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
});

