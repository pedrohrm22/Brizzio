const input = document.getElementById("img")
const rota = window.location.pathname

const troca = document.querySelector(".troca")
const pos = document.querySelector(".pos")

let elemntsWidth
let index = []
let moveImg = []
let filescount = 0
const files = document.getElementById("files")
 let currentCategory = sessionStorage.getItem("category")
 console.log(sessionStorage.getItem("category"))
 console.log("categoria",currentCategory)

 let ind=[]
 if(sessionStorage.getItem("category") !== null){
    ind.push(currentCategory)
    console.log(ind)

 }else{
    ind.push("all")
    console.log(ind)
 }
fetch('/galery/?category=' + ind[0])
.then(res =>res.text())
.then(html =>
{files.innerHTML= html}
)
input.addEventListener("change", async ()=>{
filescount = input.files.length
const data = new FormData()
for(const arq of input.files){
if(!arq) return

data.append("img", arq)
}
data.append("category", ind[0])

const req = await fetch('/galery', {
method: 'POST',
body: data

})
})

pos.addEventListener("click", ()=>{
  moveImg = index
  index = []
})
troca.addEventListener("click", async()=>{
    console.log(moveImg)
console.log(index)
console.log(ind)
sessionStorage.setItem("category", ind[0])


if(moveImg && index){

const req = await fetch("/change", {
method: 'POST',
headers: {"Content-Type" : "application/json"},
body: JSON.stringify({index:moveImg, pos:index, category:ind})



})


const dados = await req.json()



location.assign(location.href)

}
})













