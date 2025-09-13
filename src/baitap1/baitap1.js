
console.log("bai tap basic");

const diem = (math,van,anh) => {

    return (math + van + anh) / 3 ; 
    
    
    
};

const xl = (diem_tb) => {

    if(diem_tb === 9 && diem_tb <= 10){
        return "xuat xac";
    }else if(diem_tb === 8 &&diem_tb <= 9){
        return "gioi";
    }else if(diem_tb ===6.5 && diem_tb <=8 ){
        return "kha";
    }else{
        return "trung binh";
    }
    
    
};
const math = 7;
const van = 8;
const anh =9 ;

const xeploai = diem (math,van,anh)
console.log(`"diemtrungbinh:" ${diem(math,van,anh)}`);
console.log(`"xep loai: ${xl(xeploai)}`);

