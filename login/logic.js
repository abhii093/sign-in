// Toggle panels code (design.js content here or separate file)
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

signUpButton.addEventListener('click', () => {
 container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
 container.classList.remove("right-panel-active");
});

// Admin user (default)
const adminUser = {
  name: "Admin",
  email: "admin@site.com",
  password: "admin123",
  role: "admin"
};

// Save admin user if not already saved
let users = JSON.parse(localStorage.getItem('users')) || [];
if (!users.find(u => u.email === adminUser.email)) {
  users.push(adminUser);
  localStorage.setItem('users', JSON.stringify(users));
}

// Sign Up form
const signUpForm = document.getElementById('signUpForm');
signUpForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('signUpName').value.trim();
  const email = document.getElementById('signUpEmail').value.trim();
  const password = document.getElementById('signUpPassword').value.trim();

  // Basic validation
  if (!name || !email || !password) {
    alert("Please fill all fields.");
    return;
  }

  // Email regex validation
  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email.");
    return;
  }

  if (password.length < 6) {
    alert("Password should be at least 6 characters.");
    return;
  }

  // Check if email already exists
  users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.find(u => u.email === email)) {
    alert("Email already exists. Please sign in.");
    return;
  }

  // Normal user role by default
  const newUser = { name, email, password, role: "user" };

  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  alert("Sign Up successful! Please sign in.");
  // Switch to sign in panel
  container.classList.remove("right-panel-active");

  // Reset form fields
  signUpForm.reset();
});

// Sign In form
const signInForm = document.getElementById('signInForm');
signInForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = document.getElementById('signInEmail').value.trim();
  const password = document.getElementById('signInPassword').value.trim();

  if (!email || !password) {
    alert("Please fill all fields.");
    return;
  }

  users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid email or password.");
    return;
  }

  // Save logged in user
  localStorage.setItem('loggedInUser', JSON.stringify(user));
  alert(`Welcome ${user.name}!`);

  // Redirect to home page
  window.location.href = 'Home.html';
});
