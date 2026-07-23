

let numberArray: number[] = [10,10,30,40];
let mapArray = numberArray.map((n)=>n/2);
console.log(mapArray);
let filterArray = numberArray.filter((n)=>(n%2==0));
console.log(filterArray);
let reducearray = numberArray.reduce((ini,n)=>ini*n,1);
console.log(reducearray);

let productdata = ['apple macbook', 'apple ish', 'samsung galaxy','canon', 'apple air' ];

let appleArray = productdata.filter((n)=> n.includes('apple'))
                                    .filter(e=>e.endsWith('air'))
                                    .map(j=>j.replace("air","mac"));

console.log(appleArray);