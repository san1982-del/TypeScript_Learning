
//primitive data types:

let num: number = 0;
let word: string = "hello";
let flag: boolean = true;
let distance : bigint = 100n;
console.log(num);//0
console.log(word);//hello
console.log(flag);//true
console.log(distance);//100n
console.log(typeof num);//number

let testValue: any;
testValue = 10;
testValue = "hi";
console.log(testValue);
console.log(typeof testValue);

//unknown: similar to any

//void : no return from the function
function print(): void {
    console.log("hello print");
}
print();

function getMarks(strname: string): void {
    console.log(strname + " hello print");
}
getMarks("tom");

// //never: is representing a value that will never occur, will never happen..
// // ...error, infinite loop
// function throwElementError(locator: string): never{
//     throw new Error(locator + " is not found error...")
// }
// throwElementError("#btn");

//union types:
let id: number|string;
id = 10;
id = "ten";
console.log(id);

//arrays
let marks: number[] = [10,20,30,40];
console.log(marks.length);
console.log(marks);

let names: Array<string> = ['aa', 'bb']
let names1: Array<string|number> = ['aa', 'bb', 30]

//Tupple - Fixed length array with specific types
let myUser: [string, number] = ['tom', 30];

//object:  
let newUser2: {name: string, salary: number, isActive: boolean, city: String} = {
    name: 'tom',
    salary: 13,
    isActive: true,
    city: 'london'
}
console.log(newUser2);

//custom type for the object: using type alias
type userType = {name: string, salary: number, isActive: boolean, city: String}; 
let newUser: userType = {
    name: 'tom',
    salary: 13,
    isActive: true,
    city: 'london'
}
console.log(newUser);

//readonly - we cannot delete, modify the read only key variable.
type userType1 = {readonly name: string, salary: number, isActive: boolean, city: String}; 
let newUser1: userType1 = {
    name: 'tom',
    salary: 13,
    isActive: true,
    city: 'london'
}
console.log(newUser1, newUser);

//creating your oown types

type orderType = string | number;
let StatusCode: orderType = 200;
StatusCode = '200 ok';
console.log(StatusCode);
