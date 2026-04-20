const acbtn = document.querySelector('#AC');
const delbtn = document.querySelector('#DEL');
const equalbtn = document.querySelector('#equal');
const display = document.querySelector('#display');
const digits = document.querySelectorAll('.digits');
const operators = document.querySelectorAll('.operator');

const fnObject = {
    '+' : function add(add1, add2){
            return add1+add2;},
    '-' : function sub(sub1, sub2){
            return sub1-sub2;},
    '/' : function divide(num, den){
            return num/den; 
            },
    'X' : function mul(mul1, mul2){
            return mul1*mul2;}                         
    };


function operate(num1,num2,fn){
    num1 = Number(num1);
    num2 = Number(num2);
    if(num2 === 0 && fn === fnObject['/']){
        alert('Cannot divide by zero! I am not God !');
        acbtn.click();
    } else {return Number(fn(num1,num2).toFixed(2));

    };
};

let num1Str = '';
let num2Str = '';
let operatorFn = undefined;
let resultToggle = false;

acbtn.addEventListener('click', () => {
        display.textContent = '';
        num1Str = '';
        num2Str = '';
        operatorFn = undefined;
        resultToggle = false;
});

digits.forEach((digit) => {
    digit.addEventListener('click', () => {    
    if(operatorFn === undefined && (num1Str.includes('.') === false || !(digit.textContent === '.'))){
        num1Str = num1Str + digit.textContent;
        display.textContent = num1Str;
    } else if(!(operatorFn === undefined) && (num2Str.includes('.') === false || !(digit.textContent === '.')) && resultToggle === false){
        num2Str = num2Str + digit.textContent;
        display.textContent = num2Str;
    } else if(!(resultToggle === false)){
        acbtn.click();
        num1Str = num1Str + digit.textContent;
        display.textContent = num1Str;
    }
    });
});

operators.forEach((operator) => {
    operator.addEventListener('click', (e) => {
            if(num2Str === ''){
                operatorFn = fnObject[e.target.textContent];
            } else{
                let result = operate(num1Str,num2Str,operatorFn);
                display.textContent = result === undefined ? '' : result ;
                num1Str = `${display.textContent}`;
                num2Str = '';
                operatorFn = fnObject[e.target.textContent];
                resultToggle = false;
            }    
        });
});

equalbtn.addEventListener('click', () => {
    if(!(num1Str === '') && !(num2Str === '')){
        let result = operate(num1Str,num2Str,operatorFn);
        display.textContent = result === undefined ? '' : result ;
        resultToggle = true;
    };

});

delbtn.addEventListener('click', () => {
   if(operatorFn === undefined){
        num1Str = num1Str.slice(0,-1);
        display.textContent = num1Str;
    } else{
        num2Str = num2Str.slice(0,-1);
        display.textContent = num2Str;
    } 
});

// keyboard support
document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') acbtn.click();
    if(e.key === 'Backspace') { e.preventDefault(); delbtn.click(); };
    if(e.key === 'Enter') { e.preventDefault(); equalbtn.click(); };
    if('0123456789.'.includes(e.key)) {
        digits.forEach((digit) => {
            if(digit.textContent === e.key) digit.click();
        });
    }
    if('/*-+'.includes(e.key)) {
        operators.forEach((operator) => {
            if(operator.textContent === e.key && !(e.key === '*') && !(e.key === '/')) operator.click();
            if(e.key === '/' && operator.textContent === '/') { e.preventDefault(); operator.click(); }
            if(e.key === '*' && operator.textContent === 'X') operator.click();
        });
    }
});


