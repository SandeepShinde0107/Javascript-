function printRow(n) {
    if (n === 0) return "";
    if (n === 1) return "1";
    return n + " " + printRow(n - 1) + " " + n;
}

function printPattern(n) {
    if (n === 0) return;
    console.log(printRow(n));
    printPattern(n - 1);
}

printPattern(5);