
let colorCodes = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e", "f"];

const changeColor = () =>{

    let box = document.getElementById("box")
    let randomColor = "#"

    for(let i = 0; i<6; i++){
        let randNo = Math.floor(Math.random()*16)
        randomColor += colorCodes[randNo]
    }

    box.style.backgroundColor = randomColor
}

document.getElementById("changeColor").addEventListener("click", changeColor);