const acbtn = document.querySelector('#AC');
const delbtn = document.querySelector('#DEL');
const equalbtn = document.querySelector('#equal');
const display = document.querySelector('#display');
const digits = document.querySelectorAll('.digits');
const operators = document.querySelectorAll('.operator');

function add(add1, add2){
    return add1+add2;
}

function sub(sub1, sub2){
    return sub1-sub2;
}

function divide(num, den){
    return num/den;
}

function mul(mul1, mul2){
    return mul1*mul2;
}

function operate(num1,num2,operation){
    return operation(num1,num2)
}

let num1Str = '';
let num2Str = '';
let operatorFn = undefined;

acbtn.addEventListener('click', () => {
    display.textContent = '';
    num1Str = '';
    num2Str = '';
    operatorFn = undefined;
    alert('Your calculator has started !');
});

digits.forEach((digit) => {
    digit.addEventListener('click', () => {
    if(operatorFn === undefined){
        num1Str = num1Str + digit.textContent;
        console.log(num1Str);
    } else{
        num2Str = num2Str + digit.textContent;
        console.log(num2Str);
    }
    });
});

operators.forEach((operator) => {
    if(operator.textContent === '+'){
        operator.addEventListener('click', () => {
            operatorFn = add;
            console.log(operatorFn);    
        });
    }else if(operator.textContent === '-'){
        operator.addEventListener('click', () => {
            operatorFn = sub;
            console.log(operatorFn);    
        });
    }else if(operator.textContent === 'X'){
        operator.addEventListener('click', () => {
            operatorFn = mul;
            console.log(operatorFn);    
        });
    }else if(operator.textContent === '/'){
        operator.addEventListener('click', () => {
            operatorFn = divide;
            console.log(operatorFn);    
        });
    }        
});

equalbtn.addEventListener('click', () => {
    let a = Number(num1Str);
    let b = Number(num2Str);
    display.textContent = operate(a,b,operatorFn);
});




