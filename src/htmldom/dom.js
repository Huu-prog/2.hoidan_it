
console.log("dom html");

const text_element = document.getElementById("text_h1");
const btn_change = document.getElementById("change_btn");
const btn_back = document.getElementById("back_btn");



const handle_onchange = btn_change.addEventListener("click", () => {
    text_element.innerText = "minh la huu ne";
    text_element.style.color="red";
    text_element.style.background="red";
    text_element.classList.add("text","huu");
});



const handle_element = btn_back.addEventListener("click", () => {
    text_element.innerHTML = "<h1>xin chao ne <br /> toi la huu</h1>";
    text_element.style.color="black";
    text_element.classList.remove("text","huu");
});

////////////////////////////////////////////////////////////////




