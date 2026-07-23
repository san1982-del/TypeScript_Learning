
//Set<T>
// Individual values
//Set stores a collection of unique values.
//All elements must be unique
//Tracking unique items / removing duplicates
//add(), has(), delete()


function removeDuplicateInArray(arr: Array<string>) {
    let set = new Set<string>;
    for (let e of arr) {
        set.add(e);
    }
    console.log(set);
    console.log([... new Set(set)]);
}
removeDuplicateInArray(['pass','fail','pass','fail','pass','fail','stuck'])

function findDuplicateInArray(arr: Array<string>) {
    let seen = new Set<string>;
    let duplicate = new Set<string>;
    for (let e of arr) {
        if(seen.has(e)){
            duplicate.add(e);
        }else{
            seen.add(e);
        }
    }
    console.log(duplicate);
    console.log([... new Set(duplicate)]);
}
findDuplicateInArray(['pass','fail','pass','fail','pass','fail','stuck']);