

let p1 = new Promise((resolved, rejected)=>{
    resolved(5)
})
p1.then(result=>console.log(result));

function fetchUser(){
   return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            let user = { name:"sandy", age:30 };
            resolve(user);
        },3000);
    });
};
//promise is returned that’s why we can use .then
fetchUser().then((result:any)=>{ let userage = result.age
    console.log(userage)});

class Employee{ name: any; salary: any; age: any; isperm: any}