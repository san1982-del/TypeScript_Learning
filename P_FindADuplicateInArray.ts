//2. Find Duplicate in Number Array
//Set is a type of collection which only stores unique values.

const arr = [1,2,3,4,2,4,1,2,5,3,1,4,2,1,3,4]
const seen = new Set<number>();
const duplicates = new Set<number>();
for (const num of arr) {
    if (seen.has(num)) {
        duplicates.add(num);
    } else {
        seen.add(num);
    }
}
console.log([...duplicates]);

//filter returns the element of array that passes the condition.
const arr1 = [1,3,2,4,6,3,8,6,3,0,1,2,6,4,9,1];
const duplicates1 = arr1.filter(
    (item, index) => arr1.indexOf(item) !== index
);
console.log(duplicates1);
console.log([...new Set(duplicates1)]);
