const setaesq = document.getElementById("seta2")
const setadir = document.getElementById("seta1")
const firstImg = document.querySelector(".imgTop1")
const imgs = document.querySelectorAll(".imgTop")

let rect = firstImg.getBoundingClientRect()
let topf = rect.top
let bottom = rect.bottom
let left = rect.left
let right = rect.right
let width = rect.width
let rectSeta = setaesq.getBoundingClientRect()
let setawidth = rectSeta.width
let setaHeight = rectSeta.height

setaesq.style.visibility = "hidden"
setaesq.style.position = "fixed"
setadir.style.position = "fixed"

setaesq.style.top = topf+(bottom - topf)/2 - setaHeight/2 + "px"
setaesq.style.left = left - setawidth + "px"
setadir.style.top = topf+(bottom - topf)/2 - setaHeight/2 + "px"
setadir.style.left = right + "px"
let currentImg = 0
imgs.forEach(e => {
if(e !== imgs[0])  {
e.style.visibility = "hidden"
e.style.position = "absolute" 
 }
});

setadir.addEventListener("click", function(){
    setaesq.style.visibility = ""
imgs[currentImg+1].style.visibility = ""
imgs[currentImg].style.visibility = "hidden"
imgs[currentImg].style.left = left - width- 10 + "px"
imgs[currentImg+1].style.left = left + "px"

if(currentImg === imgs.length -2){
    setadir.style.visibility = "hidden"
}
currentImg = currentImg+1
})


setaesq.addEventListener("click", function(){
     setadir.style.visibility = ""
imgs[currentImg-1].style.visibility = ""
imgs[currentImg].style.visibility = "hidden"
imgs[currentImg].style.left = right + 10 + "px"
imgs[currentImg-1].style.left = left + "px"

if(currentImg===1){
setaesq.style.visibility = "hidden"   
}
currentImg = currentImg-1
})

