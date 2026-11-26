const menuBtn = document.getElementById('menu-btn'),
mobileMenu = document.getElementById('mobile-menu'),
menuIcon = document.getElementById('menu-icon');
const toggleMenu = () => { mobileMenu.classList.toggle('hidden');
menuIcon.classList.toggle('fa-bars'); menuIcon.classList.toggle('fa-xmark'); };
menuBtn.addEventListener('click', toggleMenu);
document.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', toggleMenu));
