
var num1 = 10;
var num2 = 5;

document.write("<h2>Addition</h2>");
document.write("Sum = " + (num1 + num2) + "<br><br>");



document.write("<h2>Arithmetic Operations</h2>");
document.write("Subtraction = " + (num1 - num2) + "<br>");
document.write("Multiplication = " + (num1 * num2) + "<br>");
document.write("Division = " + (num1 / num2) + "<br>");
document.write("Modulus = " + (num1 % num2) + "<br><br>");

var number = 10;

document.write("<h2>Increment & Decrement</h2>");
document.write("Initial Value: " + number + "<br>");

number++;
document.write("After Increment: " + number + "<br>");

number--;
document.write("After Decrement: " + number + "<br><br>");

var ticketPrice = 600;
var totalTickets = 5;
var totalCost = ticketPrice * totalTickets;

document.write("<h2>Movie Ticket Cost</h2>");
document.write("Total Cost = " + totalCost + " PKR<br><br>");

var tableNum = 4;

document.write("<h2>Multiplication Table of 4</h2>");

for (var i = 1; i <= 10; i++) {
    document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}

document.write("<br>");

var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;

document.write("<h2>Temperature Converter</h2>");
document.write(celsius + "°C is " + fahrenheit + "°F<br>");

var fahr = 70;
var cel = (fahr - 32) * 5/9;

document.write(fahr + "°F is " + cel + "°C<br><br>");

var item1 = 500;
var item2 = 300;
var quantity1 = 2;
var quantity2 = 3;
var shipping = 100;

var totalBill = (item1 * quantity1) + (item2 * quantity2) + shipping;

document.write("<h2>Shopping Cart</h2>");
document.write("Total Bill = " + totalBill + " PKR<br><br>");


var totalMarks = 500;
var obtainedMarks = 425;

var percentage = (obtainedMarks / totalMarks) * 100;

document.write("<h2>Student Percentage</h2>");
document.write("Percentage = " + percentage + "%<br><br>");


var dollars = 10;
var riyal = 25;

var pkr = (dollars * 278) + (riyal * 74);

document.write("<h2>Currency Conversion</h2>");
document.write("Total in PKR = " + pkr + "<br><br>");

var value = 10;

var result = ((value + 5) * 10) / 2;

document.write("<h2>Arithmetic Expression</h2>");
document.write("Result = " + result + "<br><br>");

var currentYear = 2025;
var birthYear = 2005;

var age = currentYear - birthYear;

document.write("<h2>Age Calculator</h2>");
document.write("Your Age is " + age + "<br><br>");

var radius = 7;
var circumference = 2 * 3.142 * radius;
var area = 3.142 * radius * radius;

document.write("<h2>Circle Calculation</h2>");
document.write("Circumference = " + circumference + "<br>");
document.write("Area = " + area + "<br>");