//if already logged in,redirect to home page
if (localStorage.getItem("currentUser")) {
    location.href="/register.html";
}
let form = document.querySelector("form");
form.addEventListener("submit",  (e) => {
  e.preventDefault();


  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let lowerCaseLetters = /[a-z]/g;
    let upperCaseLetters = /[A-Z]/g;
    let numbers = /[0-9]/g;

    if(username.length < 6){
        alert("Username must be at least 6 characters");
    }else if(password.length < 8){
        alert("Password must be at least 8 characters");
    }else if(!password.match(lowerCaseLetters)){
        alert("Password must contain a lowercase letter");
    }else if(!password.match(upperCaseLetters)){
        alert("Password must contain a uppercase letter");
    }else if(!password.match(numbers)){
        alert("Password must contain a number or special character");
    }else {
        if(localStorage.getItem("users")) {
            let users = JSON.parse(localStorage.getItem("users"));

            users.push({
                email,
                password,
                username,
            });
            localStorage.setItem("users", JSON.stringify(users));
        } else {
          localStorage.setItem(
            "users",
            JSON.stringify([
              {
                email,
                password,
                username,
              },
            ])
          );
        }
        location.href = "/register.html";
    }
});
        
    

