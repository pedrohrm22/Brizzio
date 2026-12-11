const nav = document.querySelectorAll(".nav")
let ind = []
nav.forEach((e,i)=> {
e.addEventListener("click",async ()=>{
console.log("clicou")
if(i===0){
ind[0] = "all"
}else{
ind[0] = i-1}
console.log(ind)
sessionStorage.setItem("category", ind[0])
await fetch('/?category=' + ind[0])
.then(res =>res.text())
.then(html =>
{files.innerHTML= html}
)
})
})