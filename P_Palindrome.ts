
function isPalindrome(str: string) {
    let left = 0;
    let right = str.length - 1;
    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}
console.log(isPalindrome('madam'));

function checkPlaindrome(str: string): boolean {

    const norma = str.toLowerCase();
    return norma === norma.split('').reverse().join('');

}
console.log(checkPlaindrome('madcsdcam'));