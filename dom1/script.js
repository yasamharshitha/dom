let heading=document.getElementById("main-heading")
console.log(heading.innerText);

heading.innerHTML="Welcome <span>Student</span>"
let para=document.getElementsByClassName("description")
para[0].textContent="DOM is powerful"
para[0].style.color="blue"
let button=document.querySelectorAll("button")
button[1].innerHTML="Clicked!"
