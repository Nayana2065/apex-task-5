function showForm(){

document.getElementById("bookingForm").style.display="block";

}



/* rating */

function rate(star){

let stars = star.parentElement.children;

for(let i=0;i<stars.length;i++){
stars[i].classList.remove("active");
}

for(let i=0;i<=Array.from(stars).indexOf(star);i++){
stars[i].classList.add("active");
}

}



/* checklist */

function addTask(){

let input=document.getElementById("taskInput");

if(input.value==="") return;

let li=document.createElement("li");

li.innerHTML=input.value+
"<span class='delete' onclick='this.parentElement.remove()'>X</span>";

document.getElementById("taskList").appendChild(li);

input.value="";

}



/* dark mode */

document.getElementById("modeToggle").onclick=function(){

document.body.classList.toggle("dark");

};


//submit button
function submitForm(){

alert("🎉 Your trip request has been submitted successfully!");

document.getElementById("bookingForm").style.display="none";

}

function contactPopup(){

alert("✅ Message sent successfully!");

}

