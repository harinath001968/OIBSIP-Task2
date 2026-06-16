const roles = [
    "Web Developer",
    "Data Science Student",
    "Aspiring Entrepreneur"
];

const typingElement =
document.getElementById("typing");

let roleIndex = 0;

function addRole(){

    if(roleIndex < roles.length){

        const line =
        document.createElement("div");

        line.textContent =
        roles[roleIndex];

        typingElement.appendChild(line);

        roleIndex++;

        setTimeout(addRole,800);

    }

}

addRole();
const hiddenElements =
document.querySelectorAll(".hidden");

const observer =
new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach((el)=>
observer.observe(el));