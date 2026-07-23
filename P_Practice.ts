
function findnumberCountInArray(arr: string[]) {

    let map = new Map<string, number>();
    for (let e of arr) {
        map.set(e, (map.get(e) || 0) + 1);
    }
    console.log(map);
}

findnumberCountInArray(['pass', 'fail', 'pass', 'fail', 'pass', 'fail', 'pass', 'fail']);


function duplicate(str: Array<string | number>) {
    let seen = new Set<string | number>();
    let duplicate = new Set<string | number>();
    for (let e of str) {

        if (seen.has(e)) {
            duplicate.add(e);
        } else {
            seen.add(e);
        }
    }
    console.log(duplicate);
}
duplicate(['pass', 'fail', 'pass', 'fail', 'pass', 'fail', 'pass', 'fail', 1, 2, 3, 1, 2, 3, 4]);