
console.log("forin")

//cú pháp
//for in: duyệt qua thuộc tính
// for (let key in object) {
//  console.log(key, object[key]);
// }

const thongtin = {
    name: "Thach thanh huu",
    age: 24 ,
    address: "tra vinh"
};
console.log(thongtin)

for(let key in thongtin){(
   
    console.log(key,thongtin[key])

);}
console.log(" ============================ ===============================");
console.log("for of");

//cú pháp for of
// for of: duyệt qua giá trị
// for (let value of iterable) {
//  console.log(value);
// };
const newtext = "";
for (let value of Object.values(thongtin)){
   
    console.log(value);
}