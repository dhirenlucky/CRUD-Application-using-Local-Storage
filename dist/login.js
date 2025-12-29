const emailinput = document.querySelector("#email");
const passwordinput = document.querySelector("#password");
const alertmsg = document.querySelector(".alert");
const btn = document.querySelector("button");
const usersdata = localStorage.getItem("users");
const users = usersdata ? JSON.parse(usersdata) : null;
btn.addEventListener("click", (e) => {
    e.preventDefault();
    let wrongentry = true;
    for (let user of users) {
        if (user.email === emailinput.value) {
            if (user.password === passwordinput.value) {
                wrongentry = false;
                window.location.href = "../Gallery_View/gallery.html";
            }
            break;
        }
    }
    if (wrongentry) {
        alertmsg.style.display = "block";
        alertmsg.innerText = "The email or password you specified are not correct";
        alertmsg.style.color = "red";
    }
});
export {};
//# sourceMappingURL=login.js.map