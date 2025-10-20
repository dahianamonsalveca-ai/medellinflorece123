const toggleButton = document.querySelector('.menu-toggle');
const menuList = document.querySelector('.menu-list');

toggleButton.addEventListener('click', () => {
  menuList.classList.toggle('active');
});
