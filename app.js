let gameseq = [];
let userseq = [];

let btns = ["yellow","red","purple","green"];
let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("game is started");
        started = true;

        levelup();
    }
    
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function (){
        btn.classList.remove("flash");
    },200);

}


function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function (){
        btn.classList.remove("userflash");
    },200);

}

function levelup() {
    userseq = [];
    level++;
    h2.innerText = `level${level}`;

    //random btn choose

    let randIdx = Math.floor(Math.random()*4);
    let randcolor = btns[randIdx];
    let randbtn = document.querySelector(`.${randcolor}`)
    // console.log(randIdx);
    // console.log(randcolor);
    // console.log(randbtn);
    gameseq.push(randcolor);
    console.log(gameseq)
    gameFlash(randbtn);
}

function checkAns(idx){
    //console.log("cur level :", level);
    // let idx = level - 1;

    if(userseq[idx] === gameseq[idx]){
        // console.log("same value");
        if(userseq.length == gameseq.length ){
            setTimeout(levelup,1000);
        }
    } else {
            h2.innerHTML = `Game Over! your score was <b>${level}</b> <br> press any key to start.`;
            document.querySelector("body").style.backgroundColor = "red";
            setTimeout(function(){
                document.querySelector("body").style.backgroundColor = "white";

            },100);
            reset();
    }
}

function btnpress() {
   // console.log(this);
    let btn = this;
    userFlash(btn);

    usercolor = btn.getAttribute("id");
    console.log(usercolor);
    userseq.push(usercolor);

    checkAns(userseq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click", btnpress);
}
 function reset() {
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
 }

