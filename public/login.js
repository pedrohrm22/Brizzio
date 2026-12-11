const email = document.getElementById("email")
const senha = document.getElementById("senha")
let valueEmail
let valueSenha
email.addEventListener("change",async(e) => {

valueEmail = e.target.value.trimEnd()
})
senha.addEventListener("change",async(e) => {

valueSenha = e.target.value.trimEnd()
})

const enter = document.getElementById("enter")
enter.addEventListener("click",async() => {

const form = new FormData()
form.append("email",valueEmail)
form.append("senha",valueSenha)
const req = await fetch("/login", {
method: 'POST',
body: form,
credentials:"same-origin"


})
if(req.redirected){
    window.location.href = "/home"
}
})


