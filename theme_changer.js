let mode = document.querySelector("button");
mode.innerText = "click me";
let curmode = "light";
mode.addEventListener("click", () => {
    if (curmode === "light") {
        curmode = "dark";
        document.querySelector("body").style.backgroundColor = "black";
        document.querySelector("button").style.backgroundColor = "white";
        document.querySelector("button").style.color = "red";
    } else {
        curmode = "light";
        document.querySelector("body").style.backgroundColor = "white";
        document.querySelector("button").style.backgroundColor = "green";
        document.querySelector("button").style.color = "white";
    }
    console.log(curmode);
});