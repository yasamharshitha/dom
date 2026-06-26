let timeElement=document.getElementById("time");
let dateElement=document.getElementById("date");
let is24Hour = false;
let toggleBtn = document.getElementById("toggle-btn");
toggleBtn.addEventListener("click", () => {
    is24Hour = !is24Hour;
    if (is24Hour) {
        toggleBtn.textContent = "Switch to 12-hour format";
    } else {
        toggleBtn.textContent = "Switch to 24-hour format";
    }

});
function updateTime() {

    const now = new Date();

    hours=now.getHours();
    minutes=now.getMinutes();
    seconds=now.getSeconds();

    let period="";

    if(!is24Hour){
        period = hours >= 12 ? "PM" : "AM";
        hours=hours % 12;
        hours = hours === 0 ? 12 : hours;
    }
    

    day=now.getDate();
    month=now.getMonth()+1;
    year=now.getFullYear();

    hours=String(hours).padStart(2,"0");
    minutes=String(minutes).padStart(2,"0");
    seconds=String(seconds).padStart(2,"0");
    timeElement.textContent=`${hours}:${minutes}:${seconds}${period}`;
    dateElement.textContent=`${day}:${month}:${year}`;
}
updateTime();
setInterval(updateTime,1000);