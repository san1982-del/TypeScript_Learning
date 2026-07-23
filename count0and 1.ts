

let results = [1,0,0,0,0,0,1,1,1,0,0,0,0,1,1,1,1]

let count0 = 0;
let count1 = 0;
for (let e of results){
    if(e==0){
        count0++;
    }else if(e==1){
        count1++;
    }
}
console.log(`Pass count is :` +count0 +` Fail count is:` +count1);

   let n = 'string';
    let m = Array.from(n);
    let newArray = [];
console.log(m.toString());
   for(let i = m.length-1; i>=0; i--){
  //  console.log(m[i]);
    newArray.push(m[i]);

   }

   console.log(newArray.toString());

   let obj: { [key: string]: any } = {
    name:"sandeep",
    age:30,
    gender: 'M',
    location: "bali",
    address : {
        streetname: "sunnydrive",
        streetnum: 70,
        city:"london" 
    },

    devices:['phone', 'laptop', 'ipad']

}

for(let key in obj){

    console.log(obj[key]);
}


