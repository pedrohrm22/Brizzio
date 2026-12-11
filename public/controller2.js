const input1 = document.querySelectorAll(".img")
const submit = document.getElementById("submit")



submit.addEventListener("click",async ()=>{
    const data = new FormData()
input1.forEach((e,i) => {

if(e.files.length>0){
data.append("img1", e.files[0])
data.append("category1", String(i))
}
})

const req = await fetch('/home', {
method: 'POST',
body: data


})

location.reload()
})

