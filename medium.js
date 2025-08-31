//Q1
function isPalindrome(str){

    // (/\s/g is used to remove all spaces in the string)
    str = str.replace(/\s/g, '').toLowerCase();
    //split is used to divide a string into a integer
    //join is used to combine all elements
    const reversedstr = str.split('').reverse().join('');
    return str === reversedstr;
}
console.log(isPalindrome("madam"));

//Q2
function countVowels(str){
    str = str.toLowerCase();
    const vowels = "aeiou";
    let count = 0;

    for(let char of str){
        if(vowels.includes(char)){
            count++;
        }
    }
    return count;
    
}

function calculatesumtime(n){
    const starttime = performance.now();
    let sum = 0;
    for(let i =0;i<=n;i++){
        sum = sum+1;
    }
    const endtime = performance.now();
    const time = endtime - starttime;
    return time;
}
console.log(calculatesumtime(100));