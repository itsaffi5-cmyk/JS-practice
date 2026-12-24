// Question 1
document.write("<h2>Question 1</h2>");

var a = 10;

document.write("The value of a is: " + a + "<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");


// Question 2
document.write("<h2>Question 2</h2>");

var a = 2;
var b = 1;

var result = --a - --b + ++b + b--;

document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result + "<br>");


// Question 3
document.write("<h2>Question 3</h2>");

var userName = prompt("Enter your name");

document.write("Hello " + userName + "! Welcome to our website.");


// Question 5
document.write("<h2>Question 5</h2>");

var number = prompt("Enter a number");

if (number === "" || number === null) {
    number = 5;
}

number = Number(number);

document.write("Multiplication Table of " + number + "<br><br>");

document.write(number + " x 1 = " + (number * 1) + "<br>");
document.write(number + " x 2 = " + (number * 2) + "<br>");
document.write(number + " x 3 = " + (number * 3) + "<br>");
document.write(number + " x 4 = " + (number * 4) + "<br>");
document.write(number + " x 5 = " + (number * 5) + "<br>");
document.write(number + " x 6 = " + (number * 6) + "<br>");
document.write(number + " x 7 = " + (number * 7) + "<br>");
document.write(number + " x 8 = " + (number * 8) + "<br>");
document.write(number + " x 9 = " + (number * 9) + "<br>");
document.write(number + " x 10 = " + (number * 10) + "<br>");


// Question 6
document.write("<h2>Question 6</h2>");

var subject1 = prompt("Enter first subject name");
var subject2 = prompt("Enter second subject name");
var subject3 = prompt("Enter third subject name");

var totalMarks = 100;

var marks1 = Number(prompt("Enter obtained marks in " + subject1));
var marks2 = Number(prompt("Enter obtained marks in " + subject2));
var marks3 = Number(prompt("Enter obtained marks in " + subject3));

var total = marks1 + marks2 + marks3;
var percentage1 = marks1 / totalMarks * 100;
var percentage2 = marks2 / totalMarks * 100;
var percentage3 = marks3 / totalMarks * 100;
var percentage = total / 300 * 100;

document.write("<table border='1' cellpadding='8'>");

document.write("<tr>");
document.write("<th>Subject</th>");
document.write("<th>Total Marks</th>");
document.write("<th>Obtained Marks</th>");
document.write("<th>Percentage</th>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subject1 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marks1 + "</td>");
document.write("<td>" + percentage1 + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subject2 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marks2 + "</td>");
document.write("<td>" + percentage2 + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subject3 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marks3 + "</td>");
document.write("<td>" + percentage3 + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<th>Total</th>");
document.write("<th>300</th>");
document.write("<th>" + total + "</th>");
document.write("<th>" + percentage.toFixed(2) + "%</th>");
document.write("</tr>");

document.write("</table>");