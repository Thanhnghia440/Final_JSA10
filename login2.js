if (localStorage.getItem("currentUser")) {
    location.href="/login.html";
}
let form = document.querySelector("form");
form.addEventListener("submit",  (e) => {
    e.preventDefault();

    if(!localStorage.getItem("users")) {
        alert("No user found")
    }else {
        let users = JSON.parse(localStorage.getItem("users"));

        let username=document.getElementById("username");
        let email=document.getElementById("email");
        let password=document.getElementById("password");

        let existingUser = users.find(
            (index)=>
                index.username === username.value.trim() &&
                index.email === email.value.trim() &&
                index.password === password.value.trim()
        );
        if(existingUser) {
            localStorage.setItem("currentUser", JSON.stringify(existingUser));
            location.href = "/login.html";
        }else {
            alert("Username, Email hoặc Password không chính xác");
    }
    }
});