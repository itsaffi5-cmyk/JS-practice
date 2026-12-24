// QUESTION 1 & 2
document.write("<h2>Q1 & Q2: Mathematical Operations</h2>");

var num1 = 3;
var num2 = 5;

var sum = num1 + num2;
var sub = num1 - num2;
var mul = num1 * num2;
var div = num1 / num2;
var mod = num1 % num2;

document.write("Sum of 3 and 5 is " + sum + "<br>");
document.write("Subtraction is " + sub + "<br>");
document.write("Multiplication is " + mul + "<br>");
document.write("Division is " + div + "<br>");
document.write("Modulus is " + mod + "<br>");


// QUESTION 3
document.write("<h2>Q3: Variable Operations</h2>");

var a;

document.write("Value after variable declaration is " + a + "<br>");

a = 5;

document.write("Initial value: " + a + "<br>");

a++;

document.write("Value after increment is: " + a + "<br>");

a = a + 7;

document.write("Value after addition is: " + a + "<br>");

a--;

document.write("Value after decrement is: " + a + "<br>");

var remainder = a % 3;

document.write("The remainder is: " + remainder + "<br>");


// QUESTION 4
document.write("<h2>Q4: Movie Ticket Price</h2>");

var ticketPrice = 600;
var tickets = 5;

var totalCost = ticketPrice * tickets;

document.write("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR<br>");


// QUESTION 5
document.write("<h2>Q5: Multiplication Table</h2>");

var number = 4;

document.write("Table of " + number + "<br>");

for (var i = 1; i <= 10; i++) {
    document.write(number + " x " + i + " = " + (number * i) + "<br>");
}


// QUESTION 6
document.write("<h2>Q6: Temperature Converter</h2>");

var celsius = 25;

var fahrenheit = (celsius * 9 / 5) + 32;

document.write(celsius + "°C is " + fahrenheit + "°F<br>");

var fahrenheit2 = 70;

var celsius2 = (fahrenheit2 - 32) * 5 / 9;

document.write(fahrenheit2 + "°F is " + celsius2 + "°C<br>");


// QUESTION 7
document.write("<h2>Q7: Shopping Cart</h2>");

var price1 = 650;
var price2 = 100;

var quantity1 = 3;
var quantity2 = 7;

var shippingCharges = 100;

var total = (price1 * quantity1) +
            (price2 * quantity2) +
            shippingCharges;

document.write("Price of item 1 is " + price1 + "<br>");
document.write("Quantity of item 1 is " + quantity1 + "<br>");
document.write("Price of item 2 is " + price2 + "<br>");
document.write("Quantity of item 2 is " + quantity2 + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br>");
document.write("Total cost of your order is " + total + "<br>");


// QUESTION 8
document.write("<h2>Q8: Marks Sheet</h2>");

var totalMarks = 980;
var marksObtained = 804;

var percentage = (marksObtained / totalMarks) * 100;

document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%<br>");


// QUESTION 9
document.write("<h2>Q9: Currency Converter</h2>");

var dollar = 10;
var riyal = 25;

var totalCurrency = (dollar * 104.80) + (riyal * 28);

document.write("Total Currency in PKR: " + totalCurrency + "<br>");

// Question 10
document.write("<h2>Question 10</h2>");

var number = 10;

var result = (number + 5) * 10 / 2;

document.write("Initial Number: " + number + "<br>");
document.write("Result: " + result + "<br>");


// Question 11
document.write("<h2>Question 11: Age Calculator</h2>");

var currentYear = new Date().getFullYear();
var birthYear = 2005;

var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("They are either " + age1 + " or " + age2 + " years old.<br>");


// Question 12
document.write("<h2>Question 12: The Geometrizer</h2>");

var radius = 20;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br>");


// Question 13
document.write("<h2>Question 13: Lifetime Supply Calculator</h2>");

var favoriteSnack = "chocolate chip";
var currentAge = 15;
var maximumAge = 65;
var amountPerDay = 3;

var totalAmount = (maximumAge - currentAge) * amountPerDay;

document.write("Favourite Snack: " + favoriteSnack + "<br>");
document.write("Current age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maximumAge + "<br>");
document.write("Amount of snacks per day: " + amountPerDay + "<br>");

document.write("You will need " + totalAmount + " " + favoriteSnack + " to last you until the ripe old age of " + maximumAge);