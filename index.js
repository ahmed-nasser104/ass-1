// question 1
// let number = +"123";
// number += 7;
// console.log(number);
//===================================
// question 2
// let inValid;
// if (inValid == 0 || inValid == "" || inValid == null || inValid) {
//   console.log("invalid");
// } else {
//   console.log("valid");
// }
//===================================
// question 3
// for (let i = 0; i < 10; i++) {
//   if (i % 2 == 0) {
//     continue;
//   } else {
//     console.log(i + " ");
//   }
// }
//===================================
// question 4
// const array = [1, 2, 3, 4, 5, 6, 7, 8];
// let evenValues = array.filter((el) => el % 2 == 0);
// console.log(evenValues);
//===================================
// question 5
// const arrayOne = [1, 2, 3, 4, 5];
// const arrayTwo = [6, 7, 8, 9, 10];
// const merged = [...arrayOne, ...arrayTwo];
// console.log(merged);
//===================================
// question 6
// const day = 1;
// switch (day) {
//   case 1:
//     console.log("it's monday");
//     break;
//   case 2:
//     console.log("it's tuesday");
//     break;
//   case 3:
//     console.log("it's wensday");
//     break;
//   case 4:
//     console.log("it's thursday");
//     break;
//   case 5:
//     console.log("it's friday");
//     break;
//   case 6:
//     console.log("it's saturday");
//     break;
//   case 7:
//     console.log("it's sunday");
//     break;
//   default:
//     break;
// }
//===================================
// question 7
// const array = ["a", "ab", "abc"];
// const getlength = array.map((el) => el.length);
// console.log(getlength);
//===================================
// question 8
// const calcDev = (number) => {
//   number % 3 == 0 && number % 5 == 0
//     ? console.log("divisible by both")
//     : console.log("not divisible by both");
// };
// calcDev(15);
//===================================
// question 9
// const convertToSquare = (num) => {
//   return Math.pow(num, 2);
// };
// console.log(convertToSquare(5));
//===================================
// question 10
// const destruct = ({ name, age }) => {
//   return `${name} is ${age} years old`;
// };
// const info = {
//   name: "ahmed",
//   age: 19,
// };
// console.log(destruct(info));
//===================================
// question 11
// const calcSum = (...num) => {
//   let sum = 0;
//   for (let i = 0; i < num.length; i++) {
//     sum += num[i];
//   }
//   return sum;
// };
// console.log(calcSum(2, 2, 2, 2));
//===================================
// question 12
// const takePromis = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("success");
//     }, 3000);
//   });
// };
// takePromis().then((res) => console.log(res));
//===================================
// question 13
// const array = [500, 300, 120, 145, 1000];
// let maxNumber = array[0];
// const getMaxNumber = () => {
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] > maxNumber) {
//       maxNumber = array[i];
//     }
//   }
//   return maxNumber;
// };
// console.log(getMaxNumber());
//===================================
// question 14;
// const showKeys = (keys) => {
//   return console.log(Object.keys(keys));
// };
// showKeys({ name: "ahmed", age: 19 });
//===================================
// question 15;
// let string = "The quick brown fox";
// let splitString = string.split(" ");
// console.log(splitString);
//===================================
// essay questions
// difference between forEach and for...of?
// const array = [1, 2, 3, 4, 5];
// array.forEach((el) => console.log(el)); // for each is a method in array
// for (const el of array) {
// it's a natrual loop like basic for loop
//   console.log(el);
// }
// the difference
// for (const el of array) {
//   // i can use break , continue
//   if (el == 2) continue;
//   if (el == 3) break;
//   console.log(el);
// }
// but forEach
// array.forEach((el) =>{
//     if (el==2) {
//         break;
//         continue; // you can't use break or continue
//     }
// });
//===================================
// hoising
// hoising means الرفع
// console.log(x);
// var x = 20;
// الي بيحصل بظبت كالاتي:
// var x;
// console.log(x);
// x = 20;
// اما بقى ال let , const قصة تانية خالص
// console.log(x); // Cannot access 'x' before initialization
// let x = 20;
// الي بيحصل انها بتدخل مرحلة اسمها ال tdz (temporary dead zone)
//TDZ ->>> فترة زمنية بيدخلها الكود لما يبقى متخون الذاكرة بس لو السطر بتاعه موصلنهوش
//hoisting not only for let , var , const  , --- , it also for function
//ex
// print(); // النوع ده بيقبل ال hosing عادي
// function print() {
//   console.log("hellow");
// }
// massage(); //  Cannot access 'massage' before initialization   زي ال let , const ->>> بيدخل في مرحلة ال TDZ
// const massage = function print() {
//   return console.log("hellow");
// };
// massage(); // نفس الكلام  ->>>  Cannot access 'massage' before initialization   زي ال let , const ->>> بيدخل في مرحلة ال TDZ
// const massage = () => {
//   return console.log("hellow");
// };
//===================================
// differences between == and ===
// == compare only with value
//ex:
// const num1 = 2;
// const num2 = "2";
// console.log(num1 == num2); // true
// === copmare value and data type
//ex
// const num1 = 2;
// const num2 = "2";
// console.log(num1 === num2); // false
//===================================
// try / catch
// بنحاول نستخدمها عشان الكود ميضربش و يدينا error
//ex
// try {
//   console.log(x); // error
// } catch (error) {
//   console.log("x isn't defined yet");
// }
// in async , await , ->>> we use try and catch because maybe data not return true maybe error accour
// const fetchData = async () => {
//   try {
//     const data = await fetch("url");
//     return data.json();
//   } catch (error) {
//     console.log(error);
//   }
// };
//===================================
// conversion
// معناها لما ال انا الي احاول غير نوع ال data type بنفسي
//ex
// const number = "3";
// console.log(Boolean(number));
// console.log(String(number));
// console.log(Number(number));
// coercion
// لما js تغيرها نوعها لوحدها من غير ما اغير انا حاجة
//ex
// console.log("3" + 2); // ال js هنا اتعاملت مع ال 2 اكنها string
// console.log(3 + "2"); // حتى لو جربت تغير الترتيب برضوا بتغير نوعها اكنها string
// console.log("3" - 2); // اما الباقي زي  * , / , - في بتغير نوعها ل number
// console.log("3" * 2); // اما الباقي زي  * , / , - في بتغير نوعها ل number
// console.log("3" / 2); // اما الباقي زي  * , / , - في بتغير نوعها ل number
