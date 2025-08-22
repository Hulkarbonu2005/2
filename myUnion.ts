// let score : number | string | boolean =33 ;
// score = 44 ;
// score = "55" ;  
// score = true ;
// // console.log("score is ",score); 
// type User = {
//     name: string,
//     id: number
// }  

// type Admin = {
//     username: string,
//     id: number
// }  

// let hitesh: User | Admin = { name: "Hitesh", id: 1 };  
// hitesh = { username: "Hitesh", id: 1 };      

// function getDbId(id: number | string) {
//     if (typeof id =="string"){
//         id.toLowerCase( )
//     }
// }


// // Example calls:
// getDbId(101);       // DB id is : 101
// getDbId("user123"); // DB id is : user123
// // Array
// Oddiy massivlar
// const data: number[] = [1, 2, 2, 0, 2];              // faqat raqamlar
// const data2: string[] = ["1", "2", "2", "0", "2"];   // faqat stringlar

// // Har bir element string yoki number yoki boolean bo‘lishi mumkin
// const data3: (string | number | boolean)[] = [1, 2, 3, "4", "5", true, false];
// // let pi = 3.14; // pi ning qiymati o‘zgarmaydi
// // pi= 3.15;
// let satAllotment :"aleased" | "sold" | "pending" ;
// satAllotment = "aleased" ;  
// satAllotment = "sold" ;     
// satAllotment = "pending" ;