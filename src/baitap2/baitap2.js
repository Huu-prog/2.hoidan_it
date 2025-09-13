console.log("bai tap 2")

//tạo mãng product chứ danh sách 5 sản phẩm,mỗi sản phẩm là một object có các thuộc tính

const product = [
    { name:"T-shirt" , price: 200, instock:true },
    { name:"áo polo", price:250, instock:true },
    { name:"áo thun" , price:129, instock:false },
    { name:"áo con hổ" ,price:525, instock:true },
    { name:"áo con bò", price:300, instock:false },
];

console.log(product)

//câu 1:in ra tên sản phẩm đầu tiên
console.log("câu 1")
const firstkey = product[0];
console.log("sản phẩm đầu tiên có tên là: ",firstkey.name);


//câu 2:thay đổi giá trị sản phẩm thứ 2 thành 150 và in ra tất cả các sản phẩm

console.log("câu 2");

const updateprice_2 = product[1];

updateprice_2.price = 150;

console.log(updateprice_2)

//câu 3: thêm 1 sản phẩm mới vào cuối mảng và in ra tất cả sản phẩm
console.log("câu 3")
product.push = ({name:"áo con trâu",price:290,instock:false});
console.log(product)

// console.log("new produc:",product);

//câu 4: xóa sản phẩm cuối cùng và in ra tất cả sản phẩm
console.log("câu 4")

last_product=product.pop();
console.log(last_product)
console.log(product)

//câu 5: dùng forEach để in ra tát cả sản phẩm
console.log("câu 5")
Object.values(product).forEach((values) => {
    console.log(values.name);
});

//câu 6: dùng map để tạo mảng chỉ chứa giá sản phẩm
console.log("câu 6")
let new_product = product.map((item,index) =>{
    return item.price 
});
console.log("price:",new_product)


// console.log(new_product)

//===============================

// const products = [
//   { name: "sports car" },
//   { name: "laptop" },
//   { name: "phone" },
// ];

// products.map((product) => {
//   product.price = 100;
// });
// console.log(products)

//câu 7: dùng filter để lấy sản phẩm còn hàng 
console.log("câu 7")
let filter_product = product.filter((item,index)=>{
    return item.instock === true;
});
console.log(filter_product)

// //câu 8: dùng for in để duyệt qua sản phẩm thông tin đầu tiên
console.log("câu 8")
let first_product = product[0]

for(let key in first_product){
    console.log(key,first_product[key])
    
}
