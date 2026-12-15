/**let Delay = document.getElementById("ID1");
Delay.innerText = "Press me NOW";

setTimeout(function() {
  Delay.innerText = "Ouch";
}, 3000);**/
const Head = document.getElementByClassName("header");
Head.addEventListener("mouseover", function() {this.style.backgroundColor = "blue"});
Head.addEventListener("mouseout", function(){this.style.backgroundColor = ""});

document.getElementById("ID1").addEventListener("click", function(){document.getElementById("ID1").innerText="Ouch"});

form.addEventListener("submit", function () { 
  alert("Your data has not been submitted")
});

