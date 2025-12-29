const naam = document.querySelector("#name");
const designation = document.querySelector("#designation");
const project = document.querySelector("#project");
const exp = document.querySelector("#experience");
const img = document.querySelector("img");

let employees;
let currentind = 0;


function showEmployee(index) {
    img.src = employees[index].img;
    naam.textContent = employees[index].name;
    designation.textContent = employees[index].designation;
    project.textContent = employees[index].project;
    exp.textContent = employees[index].yearofExperience;
}

fetch("gallery.json")
    .then(response => response.json())
    .then(gallery => {
        employees = gallery;
        showEmployee(currentind);
    });


const leftarrow = document.querySelector("#left");
const rightarrow = document.querySelector("#right");

leftarrow.addEventListener('click', () => {
    if (currentind === 0) {
        currentind = employees.length - 1;
    } else {
        currentind -= 1;
    }
    showEmployee(currentind);
});

rightarrow.addEventListener("click", () => {
    if (currentind == employees.length - 1) {
        currentind = 0;
    } else {
        currentind += 1;
    }
    showEmployee(currentind);
});