var heading = document.getElementById("head");
var button1 = document.getElementById("but");
var paragraph = document.getElementById("para");
var button2 = document.getElementById("but1");
function more(){
heading.style.display = "block";  
button1.style.display = "none";
paragraph.style.display = "block"; 
button2.style.display = "block";

}
function Less(){
heading.style.display = "block";  
button1.style.display = "block";
paragraph.style.display = "none"; 
button2.style.display = "none";
}
var body = document.getElementById("body");
var container = document.getElementById("container");
var mode = document.getElementById("mode");
function Dark(){
if (body.style.backgroundColor == "black"){ 
body.style.backgroundColor = "white";
body.style.color = "black";
}else{
body.style.backgroundColor = "black";
body.style.color = "white";
}

}
