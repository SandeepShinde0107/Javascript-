
function nonRepeatingNumber(arr) {
    let result = 0;
    for (let num of arr) {
        result ^= num;
    }
    return result;
}

const arr = [4, 3, 2, 4, 1, 3, 2];
console.log(nonRepeatingNumber(arr));