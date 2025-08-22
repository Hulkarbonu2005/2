// // let greeting: string = "Helloo Hulkarbonu";
// // let lowerGreeting = greeting.toLowerCase();

// // console.log("Asl:", greeting);       // Helloo Hulkarbonu
// // console.log("Kichik:", lowerGreeting); // helloo hulkarbonu
// // let userId: number = 12345;
// // userId.toFixed(2); // 12345.00
// // Hero type
// // Hero type
// // Hero type
// interface Hero {
//   name: string;
//   age: number;
// }

// let hero: Hero;

// function getHero(): Hero {
//   return { name: "hulkar", age: 10 };
// }

// hero = getHero();
// console.log(hero.age); // 10

// // addTwo function
// function addTwo(num: number): number {
//   return num + 2;
// }
// console.log(addTwo(5)); // 7

// // getUpper function
// function getUpper(val: string): string {
//   return val.toUpperCase();
// }
// console.log(getUpper("hulkar")); // HULKAR

// // signUpUser function
// function signUpUser(name: string, email: string, password: string, age?: number): void {
//   console.log("User signed up with name:", name);
//   console.log("Email:", email);
//   console.log("Password:", password);
//   if (age) {
//     console.log("Age:", age);
//   }
// }

// // loginUser function (arrow function)
// let loginUser = (name: string, email: string, isPaid: boolean = false): void => {
//   console.log("User logged in with:", name, email, "Paid:", isPaid);
// };

// // Calling the functions
// signUpUser("hulkar", "hulkarbopnu@efsy.com", "123456");
// loginUser("H", "Hz@H.COM");

// // Another addTwo
// function addTwos(num: number): number {
//   return num + 2;
// }

// function getValue(myValue: number): boolean | string {
//   if (myValue > 10) {
//     return true;
//   }
//   return "200 ok";
// }

// // Test
// console.log(addTwos(5));       // 7
// console.log(getValue(15));     // true
// console.log(getValue(5));      // "200 ok"

// // Greeting
// const getHello = (s: string): string => {
//   return `Hello ${s}`;
// };

// const heros = ["thor", "spiderman", "hulk"];
// const heroMessages = heros.map((hero) => `hero is ${hero}`);

// console.log(getHello("hulkar"));  // Hello hulkar
// console.log(heroMessages);        // [ 'hero is thor', 'hero is spiderman', 'hero is hulk' ]

// // Error handling
// function consoleError(errmsg: string): void {
//   console.log(errmsg);
// }

// function handleError(errmsg: string): never {
//   throw new Error(errmsg);
// }

// // User type
// interface User {
//   name: string;
//   email: string;
//   isActive: boolean;
// }


// const User = {
//     name: "Hulkar",
//     email: "hulkarbonur@gmail.com", // ✅ to‘g‘ri yozildi
//     isActive: true
// }

// function createUser({ name, email, isActive }: { name: string, email: string, isActive: boolean }): void {
//     console.log(`User created: ${name}, Active: ${isActive}`);
// }

// createUser(User);
// // User created: Hulkar, Active: true

// // createCourse function
// function createCourse(): { name2: string; price: number } {
//   return { name2: "TypeScript", price: 100 };
// }

// console.log(createCourse()); // { name2: "TypeScript", price: 100 }
// type NewUser = {
//    id : string
//    name: string
//    email: string
//    isActive: boolean
// }

// function updateNewUser(user : NewUser): NewUser {
//     // faqat isActive ni true qilib qaytaryapmiz
//     return { ...user, isActive: true }
// }

// // Example usage:
// const updated = updateNewUser({ id: '1', name :"Ali", email :"ali@mail.com", isActive:false })
// console.log(updated)
// // Natija: { id: '1', name: 'Ali', email: 'ali@mail.com', isActive: true }
