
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

function countDuplicate(result:string){
    let map1:Map<string,number> = new Map();
    let map2:Map<string,number> = new Map();
    for(let e of result){
        map1.set(e,(map1.get(e)||0)+1);
        if((map1.get(e)||0)>1){
            map2.set(e,map1.get(e)||0)
        }
    }
    console.log(map2);
    for (const[key,value] of map2){
        if(value>1){
            console.log(key);
        }
    }
    
}
countDuplicate('aaabbbsmaaoopplllllll');


