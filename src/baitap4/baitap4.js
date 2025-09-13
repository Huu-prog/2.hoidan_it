
console.log("bai tap 4");

//call api with async/await

// fetch("http://localhost:8000/users")
// .then(res => res.json())
// .then(data =>  console.log(data))


const fetchData = async () => {
        const response = await fetch("http://localhost:8000/users")
        const data = await response.json(); // Assuming the API returns JSON
        console.log(data);
        

        //insert
        const tbody = document.querySelector("#users tbody");
        if(data && data.length){
            data.forEach ((name,index) => {
                tbody.innerHTML += `
                    <tr>
                        <td>${name.id}</td>
                        <td>${name.name}</td>
                        <td>${name.email}</td>
                    </tr>
                `
            });
        }


};
fetchData(); // Gọi hàm (nhớ gọi hàm để kêu api nhe anh trai yêu dấu)



