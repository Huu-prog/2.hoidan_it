
console.log("localstorage")

const nameElement = document.getElementById("name");
const btn = document.getElementById("btn");

const save_name = document.getElementById("save_name");
const prev = localStorage.getItem("huuthach");
if(prev) {
    save_name.innerHTML = prev;
}

btn.addEventListener("click" ,() =>{
    console.log(nameElement.value)
    const showname = document.getElementById("show_name")
    showname.innerText = nameElement.value
    const local = localStorage.setItem("huuthach",nameElement.value)
})
