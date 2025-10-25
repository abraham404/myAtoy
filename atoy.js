/**
 * @param {string} s
 * @return {number}
 */
const myAtoi = (s) => {
    const arrayStr = s.split("");
    let result = [];
    let flagNegative = false;
    let resultNumber = 0;
    const LOWERLIMIT = -(2**31);
    const UPPERLIMIT = (2**31) - 1;

    let start = 0;
    while (start < arrayStr.length && arrayStr[start] === ' ') start++;

    if (
        
        (start >= arrayStr.length || (isNaN(arrayStr[start]) && arrayStr[start] !== '-' && arrayStr[start] !== '+'))
        ||
        
        ((arrayStr[start] === '+' || arrayStr[start] === '-') &&
         (arrayStr[start+1] === '+' || arrayStr[start+1] === '-'))
        ||
        
        ((arrayStr[start] === '+' || arrayStr[start] === '-') &&
         (isNaN(arrayStr[start+1]) || arrayStr[start+1] === ' '))
    ){
        return 0;
    }

    for(let i = start; i < arrayStr.length; i++){   
        const char = arrayStr[i];

        
        if(result.length > 0 && (isNaN(Number(char)) || char === ' ')){
            break;
        }

        if((Number(char) || char === '0')){
            result.push(char);
        } 
        
        else if((char === '+' || char === '-') && (Number(arrayStr[i+1]) || arrayStr[i+1] === '0') && result.length === 0){
            if(char === '-') flagNegative = true;
        } 
        
        else if(result.length === 0){
            return 0;
        }
    }

    if(flagNegative){
        resultNumber = Number('-' + result.join(''));
        return resultNumber < LOWERLIMIT ? LOWERLIMIT : resultNumber;
    } else {
        resultNumber = Number(result.join(''));
        return resultNumber > UPPERLIMIT ? UPPERLIMIT : resultNumber;
    }
};

console.log(myAtoi("   +0 123")); // 0
console.log(myAtoi("--2323"));    // 0
console.log(myAtoi("-122"));      // -122
console.log(myAtoi("dd54"));      // 0
console.log(myAtoi("  -42"));     // -42
console.log(myAtoi("4193 with words")); // 4193
