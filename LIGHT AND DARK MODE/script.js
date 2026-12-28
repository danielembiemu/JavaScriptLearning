//Find toggle button in page
const themeButton = document.getElementById('themeChange');

//Add eventlistener to switch page from to light to dark and vice versa
themeButton.addEventListener('click', () => {
	document.body.classList.toggle('dark');
})