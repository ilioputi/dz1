'use strict'
const salaries = {  
    ivan: 1200,  
    maria: 1500,  
    petr: 1100,  
    anna: 1600  
};  
  
let totalSum = 0;  
  
for (let employee in salaries) {  
    totalSum += salaries[employee];  
}  
console.log(`Общая сумма зарплат: ${totalSum}`);  