const emailinput = document.querySelector("#email") as HTMLInputElement;
const passwordinput = document.querySelector("#password") as HTMLInputElement;
const alertmsg = document.querySelector(".alert") as HTMLParagraphElement;
const btn = document.querySelector("button") as HTMLButtonElement;

interface User {
    userid: number;
    name: string;
    email: string;
    password: string;
}

const usersdata = localStorage.getItem("users");

const users: User[] = usersdata ? JSON.parse(usersdata) : null;

btn.addEventListener("click", (e) => {
    e.preventDefault();

    let wrongentry = true;
    for (let user of users) {
        if (user.email === emailinput.value) {
            if (user.password === passwordinput.value) {
                wrongentry = false;
                window.location.href = "../Gallery_View/gallery.html"
            }
            break;
        }

    }

    if (wrongentry) {
        alertmsg.style.display = "block";
        alertmsg.innerText = "The email or password you specified are not correct";
        alertmsg.style.color = "red";
    }
})
