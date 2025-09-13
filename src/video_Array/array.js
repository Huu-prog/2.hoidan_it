
console.log("array")

//khai bao mang 

const array = ['tao' , 'buoi' ,'dua hau'];

console.log(array)

//them phan tu vao mang

array.push('bo'); //them phan tu vao cuoi mang
array.unshift('apple');//them phan tu vao dau mang


console.log(array)

//xoa mot phan tu trong mang 

array.pop(array); //xoa phan tu cuoi mang
console.log(array)

array.shift(array)//xoa phan tu dau mang
console.log(array);

//duyet mang qua vong lap 

const array1 = ["toi", "la" , "mot" , "con" , "nguoi"]

for(i = 0 ; i < array1.length ; i++){
    console.log("index:",i , "value:",array1);
}

// //duyet mang qua foreach
// //cu phap : name.forEach(() => {
    
// });

const array2= ["toi", "la" ,"mot", "con","vat"]

array2.forEach((element,value) => {
    console.log(value,element,)
});

//map
//cu phap
// let newArray = array.map(function(element,index,number) =>{
//     return gia tri moi
// })

let array3 = array2.map((element,index,number) => {
    return "nuoi","con";
})
console.log(array3)

//lọc phân tử mảng (filter)

let array4 = [12,14,15,16,61]

console.log(array4)

let arrayFilter = array4.filter ((item) => {
    return item > 15
})

console.log(arrayFilter)
                            //===========Kết thúc array======================

