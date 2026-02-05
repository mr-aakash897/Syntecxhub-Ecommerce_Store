window.initScrollReveal = function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
};

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'glass fade-in';
    toast.style.cssText = `position: fixed; bottom: 20px; right: 20px; padding: 15px 25px; z-index: 9999; border-color: var(--primary); font-weight: 600;`;
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 500); }, 3000);
}

document.addEventListener('DOMContentLoaded', window.initScrollReveal);