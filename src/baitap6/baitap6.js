
console.log("baitap6 ")

//tạo hàm gọi Api asyn await
const fetchblogs = async () =>{
    const res = await fetch ("http://localhost:8000/blogs");
    console.log(res);
    const data = await res.json();
    // console.log(data)

    //render data lên table
    const tbody = document.querySelector("#blogs tbody");
    
    //lập for each để duyệt các phần tử
    if(data && data.length){
        data.forEach((blog, index) => {
            tbody.innerHTML += `
                <tr>
                    <td>${blog.id}</td>
                    <td>${blog.title}</td>
                    <td>${blog.author}</td>
                    <td>${blog.content}</td>
                    <td><button class="delete-blog" data-id=${blog.id}>XOA</button></td>
                </tr>
            `
        });
    }
}
//taoj hamf add new row
const addrowtoEnd = (blog) => {
    const tablebody = document.querySelector("#blogs tbody");

    //tao phan tu dong moi 
    const newRow = document.createElement('tr');

    //gan html cho dong
       newRow.innerHTML += `
                <tr>
                    <td>${blog.id}</td>
                    <td>${blog.title}</td>
                    <td>${blog.author}</td>
                    <td>${blog.content}</td>
                    <td><button class="delete-blog" data-id=${blog.id}>XOA</button></td>
                </tr>
            `;
        //thêm dòng vào cuối bảng
        tablebody.appendChild(newRow);
        // gán sự kiện onclick cho sự kiện vừa tạo
        const btn = document.querySelector(`[data-id="${blog.id}"]`);
        // console.log(btn)
         btn.addEventListener("click",async() => {
                const id = btn.getAttribute("data-id");
                 // call api to create delete blog
                const rawResponse = await fetch(`http://localhost:8000/blogs/${id}`, {
                method: 'DELETE',
                headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
                }
         });
            const row = btn.closest('tr');
            row.remove();
            
        })
}
//tạo hàm để lưu data mới
const handleAddnewBlogs = () => {
    //tạo event cho nút khi người dùng hành động save
    const title = document.getElementById("title");
    const author = document.getElementById("author");
    const content = document.getElementById("content");
    const saveblog = document.getElementById("saveblog");
    

    saveblog.addEventListener("click", async () =>{
        // console.log(title.value , author.value, content.value)

        // call api to create new blog
        const rawResponse = await fetch('http://localhost:8000/blogs', {
                method: 'POST',
                headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title:title.value ,
                    author: author.value,
                    content: content.value
                                })
            });
            const data = await rawResponse.json();
            //goi ham
            addrowtoEnd(data);
            console.log("phan hoi create api: ", data);
    })

}

//taoj ham delete
const handldeletebtn = () => {
   //timf tat ca cac phan tu
    //chắc chắn sẽ xảy ra lỗi khi hiển thị nodelist rỗng vì bất đồng bộ với fetchblog(gọi hàm bên dưới vì chạy từ trên xuống dưới)
    const btns = document.querySelectorAll(".delete-blog");
    // console.log(btns)
    //check dieu kien  
    if(btns){
        
        btns.forEach((btns,index) => {
            console.log(btns,index)
            btns.addEventListener ("click",async() =>{
                const id = btns.getAttribute("data-id");
                 // call api to create delete blog
                const rawResponse = await fetch(`http://localhost:8000/blogs/${id}`, {
                method: 'DELETE',
                headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
                },
            });
            const data = await rawResponse.json();
            // console.log("check data: ",data)
            //DELETE html Row

            const row = btns.closest('tr');
            row.remove();
            })
        })
    }
}
//gọi hàm API
fetchblogs().then(() =>{
    handldeletebtn();
});
//gọi hàm add new
handleAddnewBlogs();

