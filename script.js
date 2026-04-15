// Date & Time
setInterval(()=>{
document.getElementById("datetime").innerHTML = new Date();
},1000);

// FAQ Toggle
function toggle(el){
let p = el.nextElementSibling;
p.style.display = (p.style.display === "block") ? "none" : "block";
}

// Form Submit Popup
function submitForm(){
alert("Form submitted successfully!");
return false;
}
let questions = document.querySelectorAll(".faq-question");

questions.forEach(btn => {
    btn.addEventListener("click", function () {

        let answer = this.nextElementSibling;

        // toggle open/close
        if(answer.style.display === "block"){
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
    });
});