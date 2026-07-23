//error or exception : Error class

//any unwanted situation coming bcz of our code.
//1 - Open Browser
//2 -- error -- terminated -- browser = 'sand'
//handling the error -- try - catch block/finally
//no handling -- throw new error
//3 --enter the url
//4 -click on button

function div(a:number, b:number):number{

    if(b===0){
        throw new Error("can not be divided by zero")
    }
    return a/b;
};

let r1=div(10,5);
console.log(r1);