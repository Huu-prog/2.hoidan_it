
console.log("luyện code");
//bài tập 1

// const tinhtong = (n) => {
//     let  sum = 0 ; 
//     for(let i = 1 ; i < n; i++) {
//      sum = sum + i ; 
//     }
//   return sum;
// }

// console.log(tinhtong(10))


//bài tập 2

// 1*1 
// 1*2
// ...
// const bangcuuchuong = () => {
//     for(let i = 1 ; i <= 9 ; i ++){
//         console.log(`bang ${i}`)
//      for(let j = 1 ; j <= 10 ;j++){

//         let kq = `${i} * ${j} = ${i * j}` ;
//         console.log(kq)
//      }
//     }
// }
// (bangcuuchuong())

//bai tap 3

// const songuyento = (n) => {
//     if( n <= 1){
//         return (`${n} ko phai so nguyen to`);
//         console.log("============================")
//     }
//         for(let i = 0; i < Math.sqrt(n) ; i++){
//             if(n % i === 0){
//                 return false
//                 console.log("============================")
//             }else{
//                  console.log (`${n} la so nguyen to`);
//             }
//             return true
//     }
// }

// console.log(songuyento(0));

//bai tap 4 
// 1. Sử dụng split(''):
// Chuyển chuỗi thành một mảng các ký tự.
// Ví dụ: "hello".split('') sẽ trả về ['h', 'e', 'l', 'l', 'o'].
// 2. Sử dụng reverse():
// Đảo ngược thứ tự các phần tử trong mảng.
// Ví dụ: ['h', 'e', 'l', 'l', 'o'].reverse() sẽ trả về ['o', 'l', 'l', 'e', 'h'].
// 3. Sử dụng join(''):
// Nối các phần tử của mảng lại thành một chuỗi mới.
// Ví dụ: ['o', 'l', 'l', 'e', 'h'].join('') sẽ trả về "olleh".

// const daonguocchuoi = (str) => {
//      console.log(str.split)// Chuyển chuỗi thành một mảng các ký tự.
//      console.log(str.reverse) //Đảo ngược thứ tự các phần tử trong mảng.
//       console.log(str.reverse)//Nối các phần tử của mảng lại thành một chuỗi mới.
//     return str.split('').reverse().join('');
   
// }

// console.log(daonguocchuoi("hello"));
// console.log(daonguocchuoi("my duyen"));

//bai tap 5

// const tinhgiaithua = (n) => {
//     if(n < 0){
//         return false;
//     }
//     if( n === 0 || n === 1){
//         return 1;

//     }else{
//         return n * tinhgiaithua(n - 1);
//     }
// }

// console.log(tinhgiaithua(3));

//bai tap 6

// 🔒 const = "khóa lại", không đổi

// 🔄 let = cho phép đổi giá trị

// 🧨 var = tránh dùng (hoạt động không rõ ràng)

// const demkytutrongchuoi = (chuoi,kytu) => {
//     return chuoi.split(kytu).length - 1;
// }



// console.log("so luong trong chuoi la: ",demkytutrongchuoi("qqqqqqqqqqqqqqqqqqqsgqg","q"));




















