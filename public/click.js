const imgs = document.querySelectorAll(".img1")
let clicked
let currentIndex
let down
let posx
let posy
let time
let nextImg
let prevImg
let fixedposx
let width
let height
let left
let pointers = new Map()
let H
let Hs
let scale
let pointXratio
let pointYratio
let referenceX
let referenceY
let discountX
let discountY
console.log(imgs)
imgs.forEach(e => {
e.addEventListener("click", (ev) =>{
if(!clicked){
e.style.position = "fixed" 
e.style.height = "80vh"
e.style.width = "95vw"
e.style.top = "50%"
e.style.left = "50%"
e.style.transform = "translate(-50%,-50%)"
clicked = true
const elements = Array.from(imgs)
currentIndex = elements.indexOf(ev.target)
console.log(currentIndex)
}
})
})

document.addEventListener("pointerdown",(e) => {
if(clicked){
pointers.set(e.pointerId, {
    x: e.clientX,
    y: e.clientY
})
console.log(currentIndex)
if(pointers.size>=2){
let [p1,p2] = pointers.values()
H = Math.hypot(p1.x - p2.x, p1.y - p2.y)

if(p1.x>=p2.x){
referenceX = p2.x
} else{
referenceX = p1.x
}
if(p1.y>=p2.y){
referenceY = p2.y
} else{
referenceY = p1.y
}
discountX= ((Math.abs(p1.x-p2.x)/2)+referenceX)
discountY=  ((Math.abs(p1.y-p2.y)/2)+referenceY)
pointXratio = discountX/window.innerWidth
pointYratio = discountY/window.innerHeight
}
let rect = imgs[currentIndex].getBoundingClientRect()
down = true
posx = e.clientX
fixedposx = posx 
posy = rect.top
width = rect.width
left = rect.left
height = rect.height
time = Date.now()/1000
}

})
document.addEventListener("pointermove",(e) => {
if(down){
if(pointers.size === 2){
 pointers.set(e.pointerId, {
    x: e.clientX,
    y: e.clientY
})
let [p1,p2] = pointers.values()
Hs = Math.hypot(p1.x - p2.x, p1.y - p2.y)   
scale = Hs/H

imgs[currentIndex].style.width = (width*scale - width)*(pointXratio/(1-pointXratio))+ width+ (width*scale - width) + "px"
imgs[currentIndex].style.height = (width*scale - width)*(pointXratio/(1-pointXratio)) +height+ (width*scale - width) + "px"
imgs[currentIndex].style.left = - (width*scale - width)*(pointXratio/(1-pointXratio))+ "px"
imgs[currentIndex].style.top = - (width*scale - width)*(pointXratio/(1-pointXratio)) + "px"


} else{
let d = posx - e.clientX
let timeVariation = Date.now()/1000 - time
imgs[currentIndex].style.left = left -fixedposx +e.clientX + "px"
imgs[currentIndex].style.top = posy + "px"
imgs[currentIndex].style.transform = ""
if(currentIndex<imgs.length -1){
imgs[currentIndex+1].style.visibility = ""
imgs[currentIndex+1].style.height = "80vh"
imgs[currentIndex+1].style.width = "80vh"
imgs[currentIndex+1].style.position = "fixed" 
imgs[currentIndex+1].style.top = posy + "px"
imgs[currentIndex+1].style.left = window.innerWidth -fixedposx +e.clientX + "px"
}
if(currentIndex>0){
imgs[currentIndex-1].style.visibility = ""
imgs[currentIndex-1].style.height = "80vh"
imgs[currentIndex-1].style.width = "80vh"
imgs[currentIndex-1].style.position = "fixed" 
imgs[currentIndex-1].style.top = posy + "px"
imgs[currentIndex-1].style.left = e.clientX - fixedposx - width+ "px"
}

console.log(d/timeVariation)
if(d!==0){
    posx = e.clientX
    time = Date.now()/1000
    if(d/timeVariation > 190){
nextImg = true
} else{
nextImg = false
}
 if(d/timeVariation < -190){
prevImg = true
} else{
prevImg = false
}
}
}
}
})
document.addEventListener("pointerup",(e) => {
    console.log(prevImg)
    if(clicked){
    if(nextImg && currentIndex !== imgs.length - 1){
imgs[currentIndex+1].style.visibility = ""
imgs[currentIndex+1].style.height = "80vh"
imgs[currentIndex+1].style.width = "80vh"
imgs[currentIndex+1].style.position = "fixed" 
imgs[currentIndex+1].style.top = "50%"
imgs[currentIndex+1].style.left = "50%"
imgs[currentIndex+1].style.transform = "translate(-50%,-50%)"
imgs[currentIndex].style.visibility = "hidden"
currentIndex = currentIndex+1    
}
 else if(prevImg && currentIndex !== 0){
imgs[currentIndex-1].style.visibility = ""
imgs[currentIndex-1].style.height = "80vh"
imgs[currentIndex-1].style.width = "80vh"
imgs[currentIndex-1].style.position = "fixed" 
imgs[currentIndex-1].style.top = "50%"
imgs[currentIndex-1].style.left = "50%"
imgs[currentIndex-1].style.transform = "translate(-50%,-50%)"
imgs[currentIndex].style.visibility = "hidden"
currentIndex = currentIndex-1    
} else{
imgs[currentIndex].style.visibility = ""
imgs[currentIndex].style.height = "80vh"
imgs[currentIndex].style.width = "80vh"
imgs[currentIndex].style.position = "fixed" 
imgs[currentIndex].style.top = "50%"
imgs[currentIndex].style.left = "50%"
imgs[currentIndex].style.transform = "translate(-50%,-50%)"
if(currentIndex < imgs.length-1){
imgs[currentIndex+1].style.visibility = "hidden"
}
if(currentIndex>0){
imgs[currentIndex-1].style.visibility = "hidden"
}
}
prevImg = false    
nextImg = false
down = false
    }
})
    
