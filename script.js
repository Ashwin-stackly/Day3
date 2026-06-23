console.log("Task-->1");
var employeeName = prompt("Enter employee name");
var employeeAge = prompt("Enter employee age");
var employeeDept = prompt("Enter employee department");
var employeeSal = prompt("Enter employee salary");
var employeeObj = {
    name : employeeName,
    age : employeeAge,
    dept : employeeDept,
    salary : employeeSal
}

console.log(employeeObj.name);
console.log(employeeObj.age);
console.log(employeeObj.dept);
console.log(employeeObj.salary);

if(employeeObj.salary >30000){
    console.log("Eligible for bonus");
    
}
else{
    console.log("Not eligible for bonus");
}

console.log("Task-->2");
var productName = prompt("Enter product name");
var productPrice = prompt("Enter product price");
var productQty = prompt("Enter product quantity");

let totalPrice = productPrice * productQty;

if(totalPrice > 5000){
    let discount = totalPrice * 0.1;
    console.log("Discount: " + discount);
    finalPrice = totalPrice - discount;
    console.log("Final Price: " + finalPrice);
}
else{
    console.log("No discount applicable");
    console.log("Final Price: " + totalPrice);
}


console.log("Task-->3");

let studentName = prompt("Enter student name");
let mark = prompt("Enter student mark");

if(mark >=90){
    console.log("Grade A");  
}
else if(mark >= 75 && mark < 90){ 
    console.log("Grand B");
    

}

else if(mark >= 50 && mark < 75){
    console.log("Grade C");
}
else{
    console.log("Fail");
}

 console.log("Task-->4");

 let userName = prompt("enter user name")
 let balance = prompt("enter your account balance");
 let withdrawalAmount = prompt("enter withdrawal amount");

 if(balance >=withdrawalAmount ){
    console.log("Transaction Successful");
 }
 else{
    console.log("Insufficient Balance");
    
 }

console.log("Task-->5");

let username = "admin";
let password = "12345";

let name = prompt("enter user name");
let pass = prompt("enter password");

if(username == name && password == pass){
    console.log("Login Successful");
}
else{
    console.log("Invalid user name or password");
    
}

console.log("Task-->6");

let foods = ["pizza","burger","dosa","idly","french fries","briyani","chicken rice","egg rice","chicken noodles"];

console.log("First item : "+foods[0]);
console.log("last item : "+foods[foods.length-1]);
console.log("total no of items : "+foods.length);


for(let a of foods){
    console.log(a);
    
}

console.log("Task-->7");

let empObj = {
    name : "ashwin",
    age :"21",
    dept : "full stack",
    salary : "40000",
    experience : "1 month"
}

for(let b in empObj){
    console.log(b,": "+ empObj[b]);
    
}

console.log("Task-->8");

let color = prompt("enter color")

switch(color){
    case "red" :
        console.log("Stop");
        break;
    case "yellow" : 
        console.log("Ready");
        break;
    case "green" :
        console.log("Go");
        break;
    default :
        console.log("Invalid signal");    
         
}

console.log("Task-->9");

let age = prompt("enter your age ");

if(age >= 60){
    console.log("Senior Citizen");
    
}
else if(age >= 20 && age < 60){
    console.log("Adult");   
}
else if (age >= 13 && age < 20){
    console.log("Teenager"); 
}
else {
    console.log("Child");
    
}


console.log("Task-->10");

let employeName = prompt("enter your name ");
let attendance = confirm("are you present today?");

console.log("welcome "+employeName);
(attendance) ? console.log("Attendance : present") : console.log("Attendace : absent ");





