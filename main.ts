const navLinks = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-link]'));
const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
const copyEmailButton = document.querySelector<HTMLButtonElement>('[data-copy-email]');
const printButton = document.querySelector<HTMLButtonElement>('[data-print-policy]');

const setActiveLink = (id: string): void => {
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    const isActive = href === `#${id}`;
    link.classList.toggle('active', isActive);
  });
};

const initSectionObserver = (): void => {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length > 0) {
        setActiveLink(visible[0].target.id);
      }
    },
    {
      root: null,
      threshold: 0.35,
      rootMargin: '-10% 0px -55% 0px',
    },
  );

  sections.forEach((section) => observer.observe(section));
};

const initCopyEmail = (): void => {
  if (!copyEmailButton) return;

  const email = 'privacy@cengelbulmaca.app';
  const originalLabel = copyEmailButton.textContent ?? 'Kopyala';

  copyEmailButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyEmailButton.textContent = 'Kopyalandı';
      window.setTimeout(() => {
        copyEmailButton.textContent = originalLabel;
      }, 1500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
};

const initPrintButton = (): void => {
  if (!printButton) return;

  printButton.addEventListener('click', () => {
    window.print();
  });
};

window.addEventListener('DOMContentLoaded', () => {
  initSectionObserver();
  initCopyEmail();
  initPrintButton();
});

export {};
