const btn = document.querySelector("button") as HTMLButtonElement;
let username = document.querySelector("#name") as HTMLInputElement;
let email = document.querySelector("#email") as HTMLInputElement;
let password = document.querySelector("#password") as HTMLInputElement;
let existingusermsg = document.querySelector(".existinguser") as HTMLParagraphElement;

interface User {
    userid: number;
    name: string;
    email: string;
    password: string;
}

let users: User[] = [];

const existinguserlist = localStorage.getItem("users");
if (existinguserlist) {
    users = JSON.parse(existinguserlist);
}

let idnumber = 0;



btn.addEventListener("click", (e) => {
    e.preventDefault();
    let existinguser: boolean = false;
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
        let newuser: User = {
            userid: Date.now(),
            name: username.value,
            email: email.value,
            password: password.value,
        }

        users.push(newuser);

        localStorage.setItem("users", JSON.stringify(users));

        window.location.href = "../login.html";
    }

})



