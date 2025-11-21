var btn = document.querySelector("button");
var main = document.querySelector("main");


var images = [
    "1.jpg",  
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg"
];

btn.addEventListener("click", function () {

    var img = document.createElement("img");

  
    var randomIndex = Math.floor(Math.random() * images.length);

 
    img.src = images[randomIndex];

    
    var x = Math.random() * 100;
    var y = Math.random() * 100;

    img.style.height = "100px";
    img.style.width = "100px";
    img.style.position = "absolute";
    img.style.left = x + "%";
    img.style.top = y + "%";
    img.style.borderRadius = "10px";


    img.style.transform = "rotate(" + (Math.random() * 360) + "deg)";

    main.appendChild(img);
});
