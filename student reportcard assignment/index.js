// Student Information

var studentName = prompt("Enter Student Name:");
var rollNumber = prompt("Enter Roll Number:");
var studentClass = prompt("Enter Class:");

// Subject Marks

var english = Number(prompt("Enter English Marks:"));
var maths = Number(prompt("Enter Maths Marks:"));
var science = Number(prompt("Enter Science Marks:"));
var computer = Number(prompt("Enter Computer Marks:"));
var urdu = Number(prompt("Enter Urdu Marks:"));

// Calculate Total

var totalMarks = 500;

var obtainedMarks = english + maths + science + computer + urdu;

var percentage = (obtainedMarks / totalMarks) * 100;

// Grade Calculation

var grade;

if (percentage >= 80) {
    grade = "A+";
}
else if (percentage >= 70) {
    grade = "A";
}
else if (percentage >= 60) {
    grade = "B";
}
else if (percentage >= 50) {
    grade = "C";
}
else if (percentage >= 40) {
    grade = "D";
}
else {
    grade = "F";
}

// Pass or Fail

var result;

if (english >= 40 && maths >= 40 &&
    science >= 40 && computer >= 40 &&
    urdu >= 40) {
    result = "PASS";
}
else {
    result = "FAIL";
}

// Display Report Card

document.body.innerHTML = `
<div class="report-card">

    <h1>STUDENT REPORT CARD</h1>
    <h2>Academic Result 2026</h2>

    <div class="student-info">
        <b>Student Name:</b> ${studentName}<br>
        <b>Roll Number:</b> ${rollNumber}<br>
        <b>Class:</b> ${studentClass}
    </div>

    <table>
        <tr>
            <th>Subject</th>
            <th>Obtained Marks</th>
            <th>Total Marks</th>
        </tr>

        <tr>
            <td>English</td>
            <td>${english}</td>
            <td>100</td>
        </tr>

        <tr>
            <td>Maths</td>
            <td>${maths}</td>
            <td>100</td>
        </tr>

        <tr>
            <td>Science</td>
            <td>${science}</td>
            <td>100</td>
        </tr>

        <tr>
            <td>Computer</td>
            <td>${computer}</td>
            <td>100</td>
        </tr>

        <tr>
            <td>Urdu</td>
            <td>${urdu}</td>
            <td>100</td>
        </tr>
    </table>

    <div class="result">
        Total Marks: ${totalMarks}<br>
        Obtained Marks: ${obtainedMarks}<br>
        Percentage: ${percentage.toFixed(2)}%<br>
        Grade: ${grade}<br>
        Result: ${result}
    </div>

    <div class="footer">
        <p>End of Report Card</p>
    </div>

</div>
`;