let username = document.querySelector("#username")
let email = document.querySelector("#email")
let contact = document.querySelector("#contact")
let password = document.querySelector("#password")
let signupBtn = document.querySelector("#signupbatton")
let loginEmail = document.querySelector("#loginEmail")
let loginPassword = document.querySelector("#loginPassword")
let loginBtn = document.querySelector("#loginbatton")
let message = document.querySelector("#message")



signupBtn.addEventListener("click", function(){

    let user = {

        username: username.value,
        email: email.value,
        contact: contact.value,
        password: password.value

    }

    localStorage.setItem("user", JSON.stringify(user))

    message.textContent = "Signup Successful"

})


loginBtn.addEventListener("click", function(){
    let savedUser = JSON.parse(localStorage.getItem("user"))
    if(
        loginEmail.value === savedUser.email &&
        loginPassword.value === savedUser.password
    ){
        message.textContent = "Login Successful"
    }
    else{
        message.textContent = "Please Sign Up First"
    }
})