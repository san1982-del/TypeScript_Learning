
console.log(`\'My Name is\' + name + \' and I am \'+ age + \'years old.\'`);
let n=6;
function checkday( num: number){
switch (num) {
    case 1:
        console.log('Monday');
        break;
        case 2:
        console.log('Tue');
        break;
        case 3:
        console.log('Wed');
        break;

    default:
        console.log('invalid num');
        break;
}
}
checkday(4);

//q52

for(let i=1; i<=10; i++){

    console.log(i)

}

//54
let q=10;
while(q>0){
    console.log(q);
    q--;
}

//56

for(let i=20; i>0; i--){
    if(i%2==0){
        console.log(i);
    }
}

//59
let l=0;
for(let i=100; i>0; i--){    
    l=l+i;
}
console.log(l);

//61
let arr1 = Array.from('array');
let arr2 = Array.of(10,20,30);
let arr7 = [1,'a',false];
console.log(arr1);
console.log(arr2);
console.log(arr7);

let arr = [1,2,3,4,5];
console.log(typeof arr);
console.log(arr.reverse());
arr.push(2);
arr.unshift(0);
arr.pop();
arr.shift();
arr.splice(0,2,50,60)
console.log(arr);
let rearr = arr.slice(3,4)
console.log(rearr);
console.log(rearr.indexOf(4));


let arr4 = [
    [1,2,3],
    [5,6,7],
    [8,9,10,11],
    [12,13,14,15,16,17]
] as const;

// console.log(arr4.length);
// console.log(arr4[1][1]);
// console.log(arr4.flat());
//sec8-q3
for(let i=0;i<arr4.length;i++){
    for (let j=0; j<arr4[i].length; j++){
        console.log(arr4[i][j]);
    }
}

let ar: number[] = [1,2,3];
console.log(ar);

let arstr: string[] = ['a','b','c'];
console.log(arstr);

let armix: Array<number | string | boolean> = [19,true];
console.log(armix);

let user = {
    age:3,
    city:'london'
}
console.log(user.age);
user.email ='ss@ss.com';
console.log(user);
for (let key in user){

    console.log(key, ':' ,user[key]);
}

function getStudentMarks(studentname:string) : number {

    if(studentname=='sand'){
        return 90;
    }else if(studentname=='wqe'){
        return 80;
    }else{
        return -1;
    }
};

console.log(getStudentMarks('sajhnd'));

console.log(getStudentMarks.length);


let loginpage = {

    usernmae:"ss",
    password:'dd',
    login(uname:string){
    console.log(loginpage.usernmae);
}
}

loginpage.login('ss');
