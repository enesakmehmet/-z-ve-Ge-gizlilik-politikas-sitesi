const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
const sections = Array.from(document.querySelectorAll('[data-section]'));
const copyEmailButton = document.querySelector('[data-copy-email]');
const printButton = document.querySelector('[data-print-policy]');
const setActiveLink = (id) => {
    navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        const isActive = href === `#${id}`;
        link.classList.toggle('active', isActive);
    });
};
const initSectionObserver = () => {
    if (!('IntersectionObserver' in window))
        return;
    const observer = new IntersectionObserver((entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
            setActiveLink(visible[0].target.id);
        }
    }, {
        root: null,
        threshold: 0.35,
        rootMargin: '-10% 0px -55% 0px',
    });
    sections.forEach((section) => observer.observe(section));
};
const initCopyEmail = () => {
    if (!copyEmailButton)
        return;
    const email = 'privacy@cengelbulmaca.app';
    const originalLabel = copyEmailButton.textContent ?? 'Kopyala';
    copyEmailButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(email);
            copyEmailButton.textContent = 'Kopyalandı';
            window.setTimeout(() => {
                copyEmailButton.textContent = originalLabel;
            }, 1500);
        }
        catch {
            window.location.href = `mailto:${email}`;
        }
    });
};
const initPrintButton = () => {
    if (!printButton)
        return;
    printButton.addEventListener('click', () => {
        window.print();
    });
};
window.addEventListener('DOMContentLoaded', () => {
    initSectionObserver();
    initCopyEmail();
    initPrintButton();
});
