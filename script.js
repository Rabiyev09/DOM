// 1

let message = document.getElementById("message");
message.textContent = "Добро пожаловать в JavaScript!";



// 2

let boxes = document.getElementsByClassName("box");
for (let i = 0; i < boxes.length; i++) {
boxes[i].style.backgroundColor = "green";
}



// 3

let text = document.querySelector("#text");
text.textContent = "Новый текст через querySelector";

let boxesQuery = document.querySelectorAll(".box");

boxesQuery.forEach(function(box){
box.style.border = "1px solid blue";
});



// 4

let highlights = document.querySelectorAll(".highlight");

highlights.forEach(function(p){
p.style.color = "red";
});