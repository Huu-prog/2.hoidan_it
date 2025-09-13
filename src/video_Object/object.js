
console.log("object")

//cú pháp khai báo đối tượng

// let obj_name ={
//     key: value
// };


let thongtin = {
    FullName : "Thạch Thanh Hữu", 
    age: 24,
    Address: {
        city:"trà vinh",
        country : "vĩnh long"
    }
}

console.log(thongtin)

//truy cập giá trị của một object
let person = {
    name: "Thạch Thanh Hữu",
    age:25
}
console.log(person.name)
//cập nhật thuộc tính object 
person.ages = "24"
person.Address = "Trà vinh"
console.log(person)
//xóa thuộc tính bên trong object
delete person.age;
console.log(person)