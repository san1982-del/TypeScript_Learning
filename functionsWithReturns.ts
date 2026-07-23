//with timeout
function getNumber() : Promise<number>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve(100);
        },3000);
    })
};

getNumber().then((result)=>console.log(result));

//Without timeout
function getnum(): Promise<number>{
    return Promise.resolve(100);
}

getNumber().then((result)=>console.log(result));

type objType =  {name:string, age:number};
function getObject(): Promise<objType>{

    return new Promise((resolve, reject)=>{

        let user = {
            name:'tom',
            age:30
        }
        resolve(user);
    })
}
getObject().then((result)=>console.log(result));

async function getMyUserData() {
    let user = await getObject();
    console.log(user);
}
getMyUserData();