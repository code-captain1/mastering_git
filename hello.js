const prompt = require('prompt-sync')({sigint: true});

const num1 = Number(prompt('Write first num: '));
const num2 = Number(prompt('Write second num: '));

class Sum{
    constructor(num1,num2){
        this.first = num1;
        this.second = num2;
    }

    Addition(first,second){
        return first+second;
    }
}

console.log(Sum.Addition)