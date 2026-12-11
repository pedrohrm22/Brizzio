const nav = document.querySelectorAll(".nav")
let length1 = Number(sessionStorage.getItem("length"))
let img = document.querySelectorAll(".img1")
if(sessionStorage.getItem("length") === null){
    length1 = img.length
}
for (let i = 0; i < length1; i++) {
const selectorbox = document.createElement("div") 
const rect = img[i].getBoundingClientRect() 

if(i ===0){
elemntsWidth = rect.width
}
selectorbox.style.position = "absolute"
selectorbox.style.height = 0.1*elemntsWidth+ "px"
selectorbox.style.width = 0.1*elemntsWidth+ "px"
selectorbox.style.left = rect.right - 0.1*elemntsWidth -1+ "px"
selectorbox.style.top = rect.top + 1 + "px"
selectorbox.style.backgroundColor="white" 
selectorbox.style.border = "0.5px solid black"
selectorbox.classList.add("selectorBox")
selectorbox.addEventListener("click", ()=>{
selectorbox.style.backgroundColor="blue"   
index.push(length1 - i-1)
})
document.body.appendChild(selectorbox)
console.log(selectorbox)
}

nav.forEach((e,i)=> {
e.addEventListener("click",async ()=>{
console.log("clicou")
if(i===0){
ind[0] = "all"
}else{
ind[0] = i-1}
console.log(ind)
sessionStorage.setItem("category", ind[0])
await fetch('/galery/?category=' + ind[0])
.then(res =>res.text())
.then(html =>
{files.innerHTML= html}
)
console.log(files.innerHTML)
function navigate(){
elemntsWidth = null
index = []
moveImg = []
const img = document.querySelectorAll(".img1")

const selectorBox = document.querySelectorAll(".selectorBox")

selectorBox.forEach(e => {
    e.remove()
    })
console.log("funcionando")
sessionStorage.setItem("length", img.length)
console.log(JSON.stringify({i: 40}))
img.forEach((e,i) => {
const selectorbox = document.createElement("div")
const rect = e.getBoundingClientRect() 

if(i ===0){
elemntsWidth = rect.width
}
selectorbox.style.position = "absolute"
selectorbox.style.height = 0.1*elemntsWidth+ "px"
selectorbox.style.width = 0.1*elemntsWidth+ "px"
selectorbox.style.left = rect.right - 0.1*elemntsWidth -1+ "px"
selectorbox.style.top = rect.top + 1 + "px"
selectorbox.style.backgroundColor="white" 
selectorbox.style.border = "0.5px solid black"
selectorbox.classList.add("selectorBox")
selectorbox.addEventListener("click", ()=>{
selectorbox.style.backgroundColor="blue"   
index.push(img.length - i -1)
})
document.body.appendChild(selectorbox)

});
}
navigate()
})

})


