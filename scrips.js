const btnRandom1 = document.querySelectorAll("#random-btn1")

function moverAleatoriamente(btn1){
    btn1.style,fontWeight = "bolder";
    btn1.stlyle.position = "absolute";
    btn1.stlyle.top = Math.floor(Math.random() * 90 + 5) + "%";
    btn1.stlyle.left = Math.floor(Math.random() * 90 + 5) + "%";
}

btnRandom1.addevntListener("mouseenter", function (e) {
    moverAleatoriamente(e.target)
})