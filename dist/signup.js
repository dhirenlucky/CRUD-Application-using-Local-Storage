const btn = document.querySelector("button");
let username = document.querySelector("#name");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let existingusermsg = document.querySelector(".existinguser");
let users = [];
const existinguserlist = localStorage.getItem("users");
if (existinguserlist) {
    users = JSON.parse(existinguserlist);
}
let idnumber = 0;
btn.addEventListener("click", (e) => {
    e.preventDefault();
    let existinguser = false;
    for (let user of users) {
        if (user.email === email.value) {
            existinguser = true;
            break;
        }
    }
    if (existinguser === true) {
        existingusermsg.innerText = "A user already exist with this email address";
        existingusermsg.style.color = "red";
        existingusermsg.style.display = "block";
    }
    else {
        let newuser = {
            userid: Date.now(),
            name: username.value,
            email: email.value,
            password: password.value,
        };
        users.push(newuser);
        localStorage.setItem("users", JSON.stringify(users));
        window.location.href = "../login.html";
    }
});
export {};
//# sourceMappingURL=signup.js.map