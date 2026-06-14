const start = document.querySelector(".start");
const stop = document.querySelector(".stop");
const msg = document.getElementById("message");

let intervalID;

start.addEventListener("click", () => {
    if (!intervalID){
        intervalID = setInterval (() => {
            console.log("JavaScript работает!");
        },2000);
    }
});

stop.addEventListener("click", () => {
    clearInterval(intervalID);
    intervalID = null;
});

setTimeout(() => {
      msg.textContent = "Сообщение удалено";
    }, 5000);

