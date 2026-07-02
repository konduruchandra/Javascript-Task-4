//🟢 Task 1 - Company Welcome Function
function company(){
    console.log("Welcome to Stackly IT");
}
company();




//🟢 Task 2 - Employee Details

function employeeDetails(name, department, salary){
    console.log("Employee Name: " + name);
    console.log("Employee Department: " + department);  
}

employeeDetails("Naveen", "IT", 30000);


//🟢 Task 3 - Calculate Bonus

function calculateBonus(salary, bonus){
    let totalSalary = salary + bonus;
    console.log("Total Salary: " + totalSalary);
}

calculateBonus(30000, 5000);




//🟢 Task 4 - Student Result

function studentResult(input){
    if (input >= 35){
        console.log("Result: Pass");
    }
    else{
        console.log("Result: Fail");
    }
}

studentResult(40);




//🟢 Task 5 - Return Employee Name 

function getEmployeeName() {
    return "Naveen";
}

let employeeName = getEmployeeName();

console.log(employeeName);




//🟢 Task 6 - Product Price

function getProductPrice(){
    return "25000";
}

let price = getProductPrice();
let gst = price * 0.15;

let finalPrice = price * gst;


console.log("Price:", price);
console.log("GST:", gst);
console.log("Final Price:", finalPrice);




//🟢 Task 7 - Scope

//Q: 1. var a will be printed.

//Q: 2. No error will be thrown because var is function scoped and can be accessed outside the block.
       // If we console of let b and const c , Variables b and c is not defined, so it will throw an error. Those are need to be called inside the block function.

//Q: 3."let b" and "const c" is a block scope variables, it need to be called inside the block scope.




//🟢 Task 8 - Hoisting

console.log(a);
var a = 100;

//Reason : The output is undefined , because var is hoisted and initialized with undefined.

console.log(b);
let b = 200;

//Reason : The output is ReferenceError, because let is hoisted but remains in the Temporal Dead Zone until its declaration is executed.




//🟢 Task 9 - Named Function

function greet() {
    console.log("Good Morning");
}
greet();



//🟢 Task 10 - Anonymous Function

let welcome = function(){
    console.log("Welcome Employees");
};

welcome();


//🟢 Task 11 - Arrow Function

let training = () => {
    console.log("JavaScript Training");
};

training();



//🟢 Task 12 - Return Function

function returning(){
    return "Welcome Stackly";
}

let companyIT = returning();
console.log(companyIT);



//🟢 Task 13 - Higher Order Function

function function1(){
    console.log("DashBoard Loaded");
}

function function2(callback){
    console.log("Login Successful");
    callback();
}

function2(function1);



//🟢 Task 14 - Callback Function

function orderRecieved(callback){
    console.log("Order Recieved");
    callback();
}

function preparingFood(callback){
    console.log("Preparing Food");
    callback();
}

function orderDelivered(){
    console.log("Order Delivered");
}

orderRecieved(function(){
    preparingFood(function(){
        orderDelivered();
    });
});



//🟢 Task 15 - Generator Function

function* couponGenerator(){
    yield "10% Discount";
    yield "20% Discount";
    yield "30% Discount";
    yield "Better Luck Next Time";
}

let coupons = couponGenerator();

console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);



//🟢 Task 16 - Return + Generator

function* fruitys(){
    yield "Apple";
    yield "Orange";
    yield "Banana";
}

let fruit = fruitys();

console.log(fruit.next().value);
console.log(fruit.next().value);
console.log(fruit.next().value);   


//🟢 Task 17 - Currying

function discount(price){
    return function(discountPercentage){
        let finalPrice = price - (price * discountPercentage / 100);
        console.log("Final Price : ", finalPrice);
    };
}

discount(1000)(10); 



//🟢 Task 18 - Company Salary

function companySalary(baseSalary){
    return function(bonus){
        return function(allowance){
            let totalSalary = baseSalary + bonus + allowance;
            console.log("Total Salary: " + totalSalary);
        }
    }
}

companySalary(30000)(5000)(2000);




//🟢 Task 19 - Real-Time Login System

function enterUsername(){
    console.log("Enter Username");
    verifypassword();
}

function verifypassword(){
    console.log("Verify Password");
    loginSuccessful();
}

function loginSuccessful(){
    console.log("Login Successful");
    loadDashboard();
}   

function loadDashboard(){
    console.log("Dashboard Loaded");
}

enterUsername();




//⭐ Mini Project (Based on Your Syllabus) - Employee Salary Management System

// 1. Display employee details.
const employee = {
    id: 101,
    name: "Naveen",
    department: "IT",
    salary: 30000,
    bonus: 5000
};
console.log(employee);

function displayEmployeeDetails(emp) {
    console.log("Employee ID: " + emp.id);
    console.log("Employee Name: " + emp.name);
    console.log("Employee Department: " + emp.department);
    console.log("Employee Salary: " + emp.salary);
    console.log("Employee Bonus: " + emp.bonus);
}
displayEmployeeDetails(employee);

// 2. Calculate total salary with bonus (Return final salry)
function calculateSalary(salary, bonus) {
    return salary + bonus;
}

let totalSalary = calculateSalary(employee.salary,employee.bonus);

//return final salary
console.log("Total Salary with Bonus: " + totalSalary); 

//4. use an arrow function to print a welcome message

    const printWelcomeMessage = () => {
        console.log("Welcome");
    }
    printWelcomeMessage();


//5.Use an anonymous function to print the department
(function() {
    console.log("Department: " + employee.department);
}())


// 6.use a higher-order function to stimulate login.
function dashboard(){
    console.log("Dashboard Loaded");
}
function login(callback){
    console.log("Login Successful");
    callback(); 
}
login(dashboard);


//7.Use a callback function to load the employee dashboard.
function loadDashboard(){
    console.log("Dashboard Loaded");
}

function login(callback){
    console.log("Login Successful");
    callback();
}

login(loadDashboard);


//8.Use a generator function to provide monthly bonus coupons.
function* bonusCoupons() {
    yield "Coupon-1";
    yield "Coupon-2";
    yield "Coupon-3";
}

let coupons = bonusCoupons();

console.log(coupons.next().value);
console.log(coupons.next().value);
console.log(coupons.next().value);


//9. Apply tax calculation using currying.
function taxCalculation(tax) {
    return function (price) {
        return price + (price * tax / 100);
    };
}

let calculateGST = taxCalculation(18);

console.log(calculateGST(25000));


// Print the final employee report.
console.log("\n========== Employee Report ==========");
console.log("Employee Name :", employee.name);
console.log("Department    :", employee.department);
console.log("Basic Salary  :", employee.salary);
console.log("Bonus         :", employee.bonus);
console.log("Total Salary  :", totalSalary);
console.log("After Tax     :", calculateGST(totalSalary));
console.log("=====================================");