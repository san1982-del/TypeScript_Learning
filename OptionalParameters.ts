

//optional param: using the ?
//always will be the last parameter
//if we dont pass anything while calling function it will print undefined.
function printData(name: string, age?:number): void{
    console.log(name);
    console.log(age);
}
printData('tom');
printData('tom',30);

//designing a prototype : signature of the function
function combination(a:number, b:number):number;
function combination(a:string, b:number):string;
function combination(a:number, b:string):string;
function combination(a:any, b:any):any{
    return a+b;
};

console.log(combination(10,20));
console.log(combination('hi',20));
