//split()//join()//substring()//slice()//splice()//replace()//trim()//toLowerCase()//toUpperCase()
//filter()//map()//reduce()


//reverse a string using reverse() function. split() and join() are used in it.
function reverseString(str: string) {
    if (str == null || str.length == 0){
        console.log("provide a vaid sting");
    }else{
    let reversedString = str.split('').reverse().join('');
    console.log(reversedString);
    }
}
reverseString('playwright');

//reverse a string using for loop  function.
function reverseStringUsingForLoop(str: string) {
    let reversedstring = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversedstring += str[i];
    }
    console.log(reversedstring);
}
reverseStringUsingForLoop('playwright');

//reverse a line with multiple words
function reverseLineUsingForLoop(str: string) {
    let splitLineArray = str.split(' ');
    let reversedstring = '';
    for (let i = splitLineArray.length - 1; i >= 0; i--) {
        reversedstring = reversedstring + ' ' + splitLineArray[i];
    }
    console.log(reversedstring);
}
reverseLineUsingForLoop('playwright is a tool');

//Count Vowels
function countVowels(str:string){
    let count = 0;
    const vowels  = 'aeiouv'
    for(let e of str){
        if(vowels.includes(e)){
            count++;
        }
    }
    console.log(count);
}
countVowels('playwright');


