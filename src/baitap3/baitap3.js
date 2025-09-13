
console.log("bai tap 3")

const input_user = document.getElementById("input_user");
const input_pass = document.getElementById("input_pass");
const submit = document.getElementById("submit");
const show_user = document.getElementById("show_user_name");
const show_pass = document.getElementById("show_pass")
const success = document.getElementById("success");

submit.addEventListener("click",() =>{
    // console.log(input_user.value)
     show_user.innerHTML = `<b>  ${input_user.value} </b>`;
     show_user.style.color = "red";
     show_pass.innerHTML = `<b> ${input_pass.value} </b>`;
     show_pass.style.color ="blue";
     console.log(success);
     
     const messuser = "huu";
     const messpass = "1234"
        if(messuser === input_user.value && messpass === input_pass.value ){
             window.location.href = "succes.html"
             alert("login success");
        }else{
             
            alert("login fail");
        }
});




































