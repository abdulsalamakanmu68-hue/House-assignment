
const canvas = document.querySelector("#myCanvas");
const ctx = canvas.getContext("2d");



//  House
ctx.fillStyle = "beige"; 
ctx.fillRect(100, 100, 300, 300); //  base of the house

// Roof
ctx.fillStyle = 'red'; 
ctx.beginPath();
ctx.moveTo(80, 100);
ctx.lineTo(420, 100);
ctx.lineTo(250, 0);
ctx.fill();
// window

ctx.fillStyle = 'blue';
ctx.beginPath();
ctx.arc(175, 150, 25, 0, 2 * Math.PI);
ctx.fill();

ctx.beginPath();
ctx.arc(325, 150, 25, 0, 2 * Math.PI);
ctx.fill();
ctx.fillRect(150, 200, 50, 50);
ctx.fillRect(300, 200, 50, 50); 
ctx.fillRect(150, 270, 50, 50);
ctx.fillRect(300, 270, 50, 50);
ctx.fillRect(150, 340, 50, 50);
ctx.fillRect(300, 340, 50, 50);

ctx.fillStyle = 'black';
ctx.fillRect(225, 300, 50, 100); // Door


const canvas2 = document.querySelector("#myCanvas2");
const ctx2 = canvas2.getContext("2d");
 let x = 0;
let speed = 6;
let radius = 50;
function animate(){
    ctx2.clearRect(0, 0, canvas2.width, canvas2.height);
    ctx2.beginPath();
    ctx2.arc(x, 50, radius, 0, 2 * Math.PI);
    ctx2.fill();
    x += speed;
    if (x + radius >= canvas2.width){
        speed = -speed;
        ctx2.fillStyle = "red";
        x = canvas2.width - radius; // Correct position
    } else if (x - radius <= 0){
        speed = -speed;
        ctx2.fillStyle = "blue";
        x = radius; // Correct position
    }
    requestAnimationFrame(animate);
}
animate();






















// ctx,clerRect(0, 0, canvas.width, canvas.height);
// ctx.fillStyle = "blue";
// ctx.fillRect(50, 50, 100, 50);


// ctx.beginPath(); 
// ctx.arc(100, 100, 40, 0, 2 * Math.PI);
// ctx.fillStyle = "red";
// ctx.fill();
// ctx.fillText("hello mother fucker", 70, 105);

// canvas.addEventListener("click", (event) => {
//     ctx.fillRect(event.clientX, event.clientY, 10, 10)
// })
// ctx.moveTo(20, 20);
// ctx.lineTo(150, 100);
// ctx.stroke();