// Panel toggle logic (keep it in design.js or inside your main JS)
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

signUpButton.addEventListener('click', () => {
 container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
 container.classList.remove("right-panel-active");
});
