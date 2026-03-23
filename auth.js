/* SIGNUP SYSTEM */

let signupForm = document.getElementById("signupForm");

if (signupForm) {

  signupForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let user = {
      name: name,
      email: email,
      password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup Successful! Please login.");

    window.location.href = "login.html";

  });

}



/* LOGIN SYSTEM */

let loginForm = document.getElementById("loginForm");

if (loginForm) {

  loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && email === storedUser.email && password === storedUser.password) {

      localStorage.setItem("loggedIn", "true");

      alert("Login Successful");

      window.location.href = "index.html";

    }

    else {

      alert("Invalid Login");

    }

  });

}



/* LOGIN CHECK */

function checkLogin() {

  let loggedIn = localStorage.getItem("loggedIn");

  if (loggedIn !== "true") {

    alert("Please login first");

    window.location.href = "login.html";

    return false;

  }

  return true;

}



/* LOGOUT */

function logout() {

  localStorage.removeItem("loggedIn");

  alert("Logged Out");

  window.location.href = "index.html";

}
function showUserInfo() {

  let user = JSON.parse(localStorage.getItem("user"));

  let info = document.getElementById("userInfo");

  if (user) {

    info.innerHTML =

      "<h3>User Profile</h3>" +
      "<p>Name: " + user.name + "</p>" +
      "<p>Email: " + user.email + "</p>";

  }

}
if (localStorage.getItem("loggedIn") == "true") {

  showUserInfo();

}