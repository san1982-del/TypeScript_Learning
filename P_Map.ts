
//Map<K, V>
//Key-Value pairs ([key, value])
//•	Counting occurrences
//•	Finding duplicates
//•	Frequency analysis
//•	Character counting
//set(), get(), has(), delete()
//Fast data lookup via a custom key
//Keys must be unique; values can duplicate



function removeDuplicateInArray(arr: Array<string>) {
    let map = new Map<string, number>();
    for (let e of arr) {
        map.set(e, (map.get(e) || 0) + 1);
    }
    for (const [key, value] of map) {
        if (value > 1) {
            map.delete(key)
        }
    }
    console.log(map);
    console.log(...new Map(map));
}
removeDuplicateInArray(['pass', 'fail', 'pass', 'fail', 'pass', 'fail', 'stuck'])

function findDuplicateInStringArray(arr: Array<string>) {
    let map = new Map<string, number>();
    for (let e of arr) {
        map.set(e, (map.get(e) || 0) + 1);
    }
    for (const [key, value] of map) {
        if (value > 1) {
            console.log(key);
        }
    }
}
findDuplicateInStringArray(['pass', 'fail', 'pass', 'fail', 'pass', 'fail', 'stuck'])


function findDuplicateInNumberArray(arr: Array<number>) {
    let map = new Map<number, number>();
    for (let e of arr) {
        map.set(e, (map.get(e) || 0) + 1);
    }
    for (const [key, value] of map) {
        if (value > 1) {
            console.log(key);
        }
    }
}
findDuplicateInNumberArray([1, 2, 1, 2, 3, 4, 5, 2, 1])


function findNumberFrequencyInArray(arr: Array<number>) {
    let map = new Map<number, number>();
    for (let e of arr) {
        map.set(e, (map.get(e) || 0) + 1);
    }
    console.log(map);
    console.log([...new Map(map)])
}
findNumberFrequencyInArray([1, 2, 1, 2, 3, 4, 5, 2, 1])

function countCharacterFrequencyInString(str: string) {
    let map = new Map<string, number>();
    for (let e of str) {
        map.set(e, (map.get(e) || 0) + 1);
    }
    console.log(map);
}
countCharacterFrequencyInString('My name is Sandeep');

function findFirstNonRepeatedCharacter(str: string) {
    let map = new Map<string, number>();
    for (let e of str) {
        map.set(e, (map.get(e) || 0) + 1);
    }

    for (const e of str) {
        if (map.get(e) === 1){
            console.log(e);
            break;
        }
    }
}
findFirstNonRepeatedCharacter('aassddfkkllee');