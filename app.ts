let mesg: string = "hello world";
console.log(mesg);

let id: string|number;


let arr: number[] = [1,2,3,4,5];
console.log(arr);

let arr1: Array<number> = [3,4,5,67];
console.log(arr1);

let arr2: Array<number | string> = [3,4,5,67,'j','hi'];
console.log(arr2);

let arr3: [number,string] = [3,'d'];
console.log(arr3);

let obj: { name:string, age:number, iPerm:boolean, city:string} = { name:'sand', age:10, iPerm: true, city: 'london'};
console.log(obj.city);

type obj1 = { name:string, age:number, iPerm:boolean, city:string};

let user: obj1 = { name:'sand', age:10, iPerm: true, city: 'london'};

console.log(user.city);

type newType = number | string;

let use: newType = 10;
use = "200OK";
console.log(use);