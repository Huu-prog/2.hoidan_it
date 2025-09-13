console.log("bai tap 5");

//lấy giá trị id từ html

const inputElement = document.getElementById("input");
const btnsubmit = document.getElementById("btn");

if (btnsubmit) {
  //tạo event khi người dùng nhập vào btn
  btnsubmit.addEventListener("click", () => {
    const savelist = {
      id: Math.random(),
      name: inputElement.value,
    };
    // console.log(inputElement.value)
    // savelist.name = inputElement.value;
    const currentuserStr = localStorage.getItem("user");
    // tồn tại user
    if (currentuserStr) {
      //conver string sang object
      const currentuser = JSON.parse(currentuserStr);

      //push thêm user
      currentuser.push(savelist);
      localStorage.setItem("user", JSON.stringify(currentuser));
    } else {
      localStorage.setItem("user", JSON.stringify([savelist]));
    }
    window.location.href = "success.html";
  });
}


const genratetodoTB = () => {
  //b1: lấy data từ local
  const todolistSTR = localStorage.getItem("user");
  //chuyển string sang dạng object
  const todolistparse = JSON.parse(todolistSTR);
//   console.log(todolistSTR);

  //insert data lên html

  const tbody = document.querySelector("#todoList tbody");

  if (todolistparse && todolistparse.length) {
    todolistparse.forEach((user, index) => {
      tbody.innerHTML += `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>
                <button data-id=${user.id} 
                        class="btn-delete"
                >
                DELETE
                </button>
            </td>
        </tr>
        `;
    });
  }
};
genratetodoTB();

const deleteBTN = document.querySelectorAll(".btn-delete")

if(deleteBTN) {
    deleteBTN.forEach((btn,index) =>{
        console.log(btn,index)
        btn.addEventListener("click",() =>{
            const id = btn.getAttribute("data-id")
            handleDelete(id);
        })
    });

} 
// console.log(deleteBTN)

//funtion listtodo ra ngoài để xóa

const handleDelete = (id) => {
    const todolistSTR = localStorage.getItem("user");
    if(todolistSTR) {
        const todolist = JSON.parse(todolistSTR);
          console.log(todolist,id)
        const newList = todolist.filter((user,index) => user.id + "" !== id);
        
        localStorage.setItem("user",JSON.stringify(newList));
        window.location.reload();
    }
}

