//Continuous elements
//Subarray problems
//Longest substring
//Maximum sum

function maximumSumSubArray(arr: number[]) {

    let size = 4;
    let windowSum = 0;
    for (let i = 0; i < size; i++) {
        windowSum += arr[i] ?? 0;
    }
    let maxSum = windowSum;
    for (let j = size; j < arr.length; j++) {
        windowSum = windowSum - (arr[j - size] ?? 0) + (arr[j] ?? 0);
        maxSum = Math.max(maxSum, windowSum);
    }
    console.log(maxSum);
}
maximumSumSubArray([1, 2, 1, 2, 3, 4, 5, 2, 1]);

function longestStringInArray(arr: string[]) {
    
    let maxLength = 0;
    for (let i = 0; i < arr.length; i++) {
        
        if(arr[i]!.length > maxLength){
            maxLength = arr[i]!.length;
        }
    }
    console.log(maxLength);
    
}
longestStringInArray(['asd', 'as', 'aasasd', 'aasd', 'a']);



