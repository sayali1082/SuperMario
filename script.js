
let letter = document.querySelector(".press h1");
let parent = document.querySelector(".press");
let box = document.querySelector(".box");

let position = 0;
let jump = 0;

document.addEventListener("keydown", function(event){
    letter.textContent = event.key;
    if(event.key === "a"|| event.key === "ArrowLeft"){
        
        position -=40;
        box.style.left = position +"px";
    }
    else if(event.key === "s" || event.key === "ArrowDown"){
        jump +=10;
        box.style.bottom = "240px";
    }

    else if(event.key === "d" || event.key === "ArrowRight"){
        
        position += 40;
        box.style.left = position + "px";
       
    }

    else if(event.key === "w" || event.key === "ArrowUp"){
        // box.style.bottom="350px";
        jump =350;
        
        jump += 120;
        box.style.bottom = jump + "px";

        setTimeout(function(){
            jump =0;
            box.style.bottom = "240px";
        },200)
    }
   
})

let turtle = document.querySelector(".turtle");
let pos =1220;
let direction = 1;
let c = 0;

setInterval(()=>{
    pos -= 2*direction;
    turtle.style.left = pos + "px";
    c++;

    if(c===200){
        direction *= -1;
        c = 0;
    }

},10);

let mushroom = document.querySelector(".mushroom");
let posi =900;
let direct = 1;
let ci = 0;

setInterval(()=>{
    posi += 2*direct;
    mushroom.style.left = posi + "px";
    ci++;

    if(ci===200){
        direct *= -1;
        ci = 0;
    }

},10);







// moving cursor

// let cursor = document.querySelector(".cursor");

// parent.addEventListener("mousemove",(e)=>{
//     cursor.style.top =e.clientY + "px";
//     cursor.style.left =e.clientX + "px";

// })




let world = document.querySelector("#world");
let worldX = 0;