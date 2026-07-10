
// Login validation
var usernameInput = document.getElementById('usernameInput');
var passwordInput = document.getElementById('passwordInput');
var loginBtn = document.getElementById('loginBtn');
var errorMsg = document.getElementById('errorMsg');

function handlelogin() {


  var username = usernameInput.value;
  var password = passwordInput.value;

  if (username === '' || password === '') {
    errorMsg.textContent = 'Please fill in all fields';
    errorMsg.style.color = 'red';
  } else {
    window.location.href = 'profile.html';
  }
}

// Greeting feature

function greet() {
  let name = document.getElementById('nameInput').value;

  document.getElementById('greeting').innerHTML =
    'Hello ' + name + ' Welcome to my profile';
}

if (loginBtn) {
  loginBtn.addEventListener('click', handlelogin);
}

let toggleBtn = document.getElementById('toggleBtn');
let aboutSection = document.getElementById('about');

if(toggleBtn){
  toggleBtn.addEventListener('click', function () {
    if (aboutSection.style.display === 'none') {
      aboutSection.style.display = 'block';
      toggleBtn.textContent = 'Hide About Me';
    } else {
      aboutSection.style.display = 'none';
      toggleBtn.textContent = 'Show About Me';
    }
  });
}

// Dark mode toggle
let darkModeBtn = document.getElementById("darkModeBtn");

if (darkModeBtn) {
    darkModeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("darkMode", "on");
        } else {
            localStorage.setItem("darkMode", "off");
        }
    });
}


if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark-mode");
}

