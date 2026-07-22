// ==========================================
// CHRONOX - DIGITAL CLOCK & STOPWATCH
// JAVASCRIPT
// ==========================================



// ================= DIGITAL CLOCK =================


function updateClock(){

    const now = new Date();


    let hours = now.getHours();

    let minutes = now.getMinutes();

    let seconds = now.getSeconds();



    let ampm = hours >= 12 ? "PM" : "AM";


    hours = hours % 12;

    hours = hours ? hours : 12;



    hours = hours < 10 ? "0"+hours : hours;

    minutes = minutes < 10 ? "0"+minutes : minutes;

    seconds = seconds < 10 ? "0"+seconds : seconds;



    document.getElementById("clock").innerHTML =
    `${hours}:${minutes}:${seconds} ${ampm}`;



    const options = {

        weekday:'long',

        year:'numeric',

        month:'long',

        day:'numeric'

    };


    document.getElementById("date").innerHTML =
    now.toLocaleDateString("en-US", options);


}



setInterval(updateClock,1000);


updateClock();







// ================= STOPWATCH =================



let hours = 0;

let minutes = 0;

let seconds = 0;

let milliseconds = 0;


let timer = null;





function updateStopwatch(){


    milliseconds++;



    if(milliseconds === 100){

        seconds++;

        milliseconds = 0;

    }



    if(seconds === 60){

        minutes++;

        seconds = 0;

    }



    if(minutes === 60){

        hours++;

        minutes = 0;

    }



    document.getElementById("hours").innerHTML =
    hours < 10 ? "0"+hours : hours;


    document.getElementById("minutes").innerHTML =
    minutes < 10 ? "0"+minutes : minutes;


    document.getElementById("seconds").innerHTML =
    seconds < 10 ? "0"+seconds : seconds;


    document.getElementById("milliseconds").innerHTML =
    milliseconds < 10 ? "0"+milliseconds : milliseconds;


}





// START BUTTON


document
.getElementById("startBtn")
.addEventListener("click",()=>{


    if(timer === null){

        timer=setInterval(updateStopwatch,10);

    }


});






// PAUSE BUTTON


document
.getElementById("pauseBtn")
.addEventListener("click",()=>{


    clearInterval(timer);


    timer=null;


});







// RESET BUTTON


document
.getElementById("resetBtn")
.addEventListener("click",()=>{


    clearInterval(timer);


    timer=null;



    hours=0;

    minutes=0;

    seconds=0;

    milliseconds=0;



    document.getElementById("hours").innerHTML="00";

    document.getElementById("minutes").innerHTML="00";

    document.getElementById("seconds").innerHTML="00";

    document.getElementById("milliseconds").innerHTML="00";


});







// ================= THEME SWITCH =================



document
.getElementById("themeBtn")
.addEventListener("click",()=>{


    document.body.classList.toggle("light-mode");



    let icon=document.querySelector("#themeBtn i");



    if(
    document.body.classList.contains("light-mode")
    ){

        icon.className="fa-solid fa-sun";

    }

    else{

        icon.className="fa-solid fa-moon";

    }


});