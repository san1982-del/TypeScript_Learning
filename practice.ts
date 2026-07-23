

//count character frequency in a string

function countCharacter(str:string){

    let map:Map<string,number> = new Map();
    if (str.length == 0 || str == null){
        console.log('provide valid string');
    }else{
    for (let e of str){
    map.set(e,((map.get(e)||0)+1));
        }
    }
console.log(map)

}

countCharacter('stringchecker');

