// ✅ Change Text and Style
document.getElementById("mainHeading").innerText = "Welcome to DOM!";
document.getElementById("para").style.color = "green";

// ✅ Replace Text with Bold HTML
document.getElementById("info").innerHTML = "<strong>This is bold text now!</strong>";

// ✅ Style Multiple Elements
let notes = document.getElementsByClassName("note");
for (let i = 0; i < notes.length; i++) {
  notes[i].style.fontStyle = "italic";
}

// ✅ Add a new paragraph
let newPara = document.createElement("p");
newPara.innerText = "This paragraph was added using JavaScript!";
document.getElementById("container").appendChild(newPara);

// ✅ Change Image source
document.getElementById("myImage").src = "https://images.pexels.com/photos/863963/pexels-photo-863963.jpeg?cs=srgb&dl=pexels-blaque-x-863963.jpg&fm=jpg";

// ✅ innerHTML, innerText, textContent

// h1
let heading = document.getElementById("main-heading");
console.log(heading.innerText);
heading.innerHTML = 'Welcome <span>Student</span>';

// p class
let desc = document.getElementsByClassName("description")[0];
desc.textContent = "DOM is powerful";
desc.style.color = "blue";

// buttons
let buttons = document.querySelectorAll("button");
buttons[1].innerText = "Clicked!";

// span inside div
let span = document.querySelector("div span");
console.log("innerText:", span.innerText);
console.log("textContent:", span.textContent);

// ✅ Generate 5x5 Table
let table = document.createElement("table");
table.border = "1";

for (let i = 1; i <= 5; i++) {
  let row = document.createElement("tr");

  for (let j = 1; j <= 5; j++) {
    let cell = document.createElement("td");
    cell.innerText = j;
    row.appendChild(cell);
  }

  table.appendChild(row);
}

document.body.appendChild(table);