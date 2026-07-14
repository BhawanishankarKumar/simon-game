let gameseq = [];
let userseq = [];
 
let btns = ["purple","plum","orange","blue"];
let start = false;
let level = 0;
 let h2 = document.querySelector('h2');

document.addEventListener("keypress",function(){
    if(start==false){
        console.log("game start");
        start = true;
        levelup();
    }
})

function gameFlash(btn){
    btn.classList.add("Flash");
    setTimeout(function(){
        btn.classList.remove("Flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}

function levelup(){
    userseq = [];
    level++;
    h2.innerText =  `Level ${level}`;

    let randIdx = Math.floor(Math.random()*3);
    let randcolor = btns[randIdx];
    let randbtn = document.querySelector(`.${randcolor}`);
    // console.log(randIdx);
    // console.log(randcolor);
    // console.log(randbtn);
    gameseq.push(randcolor);
    // console.log(gameseq);
    
    gameFlash(randbtn);

}
function checkAns(idx){
// console.log("current level : ",level);
console.log(idx);
if(userseq[idx]===gameseq[idx]){
    if(userseq.length ===gameseq.length){
        setTimeout(levelup,1000);
    }
}
else{
    h2.innerHTML =  `game over! your score is <b> ${level} </b> <br>press any key to start game `; 
    document.querySelector("body").style.backgroundColor = "red" ;
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor = "white" ;
    },150);
    reset();
}
}
function btnpress(){
   let btn = this;
   userFlash(btn);
   usercolor = btn.getAttribute("id");
   console.log(usercolor);
   userseq.push(usercolor);
   checkAns(userseq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}


function reset(){
    start = false;
    gameseq =[];
    userseq = [];
    level = 0;
}