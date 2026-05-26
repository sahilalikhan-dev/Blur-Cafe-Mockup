// Hamburger Menu Toggle
function toggleMenu() {
    document.querySelector('.links').classList.toggle('open');
    document.querySelector('.hamburger').classList.toggle('active');
}

// Menu band ho jaye jab koi link click kare (mobile pe)
document.querySelectorAll('.nav-link, .order').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.links').classList.remove('open');
        document.querySelector('.hamburger').classList.remove('active');
    });
});
