console.log('Script loaded');

window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
    console.log('Navbar is scrolled');
  } else {
    navbar.classList.remove('scrolled');
    console.log('Navbar is NOT scrolled');
  }
});

// Optional: change style when hovering menu items
const menuLinks = document.querySelectorAll('#navbar a');

menuLinks.forEach(link => {
  link.addEventListener('mouseenter', () => {
    link.style.color = '#ff6347'; // hover color
  });
  link.addEventListener('mouseleave', () => {
    link.style.color = ''; // revert to original
  });
});
