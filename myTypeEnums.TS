    
//  let rgb1:[ number,number,number] = [255,0,255] ;
//  type users = [number,string,boolean] ; 
//  const newUser: users = [1,"Hitesh",true] ;
//  newUser[1]= "hc.com" ;
//  newUser.push(true) ;
// // console.log(newUser) ;
// enum Role {
//     SuperAdmin, // 0
//     Admin,      // 1
//     HR          // 2
// }

// let userRole: Role = Role.Admin;

// console.log(userRole);       // 1
// console.log(Role.SuperAdmin) // 0
// console.log(Role.HR)         // 2
interface User {
    dbId: number;
    name: string;
    age: number;
    isActive: boolean;
}

const HITESH: User = { dbId: 22, name: "Hitesh", age: 22, isActive: true };
interface UserType { 
    githubToken: string;
}
const hites : User & UserType = { dbId: 22, name: "Hitesh", age: 22, isActive: true, githubToken: "github" };