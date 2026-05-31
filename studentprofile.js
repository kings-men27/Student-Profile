
//Variable for student profile and data types.
let FirstName = 'ThankGod';
const lastName ='Friday';

let age = 20;
const studentId = "STU-00123";
//Gpa should remain constant.
const gpa = 4.5;
let isEnrolled = true;
let graduationData = null;

//logging all variables.
console.log("First Name:", FirstName);
console.log("Last Name:", lastName);
console.log("Age:", age);   
console.log("Student ID:", studentId);
console.log("GPA:", gpa);
console.log("Is Enrolled:", isEnrolled);
console.log("Graduation Date:", graduationData);

//Reassigning values to variables.
FirstName = 'TG';
console.log("Updated First Name:", FirstName);

//Arithmetic operations on student scores.
let Totalscore = 0;
console.log("Initial Total Score:", Totalscore);
// Adding scores for the first test.
Totalscore += 45; 
console.log("After First Test", Totalscore);
// Adding scores for the second test.
Totalscore += 30; 
console.log("After Second Test", Totalscore);
//Deducting points for late submission.
Totalscore -= 5; 
console.log("After Late Submission Deduction", Totalscore);
//Doubling the total score for extra credit.
Totalscore *= 2; 
console.log("After Extra Credit", Totalscore);
//Incrementing by 1.
Totalscore++;
console.log("After Incrementing", Totalscore);
//Find a remainder when dividing by 7.
Totalscore %= 7; 
console.log("Remainder when divided by 7:", Totalscore);


//Type conversion.
let studentAge = "19";
let examScore = "74.5"; 
let passmark = "50";
let studentName = "101";

studentAge = parseInt(studentAge);    
examScore = parseFloat(examScore);
passmark = Number(passmark);
studentName = String(studentName);

console.log("Student Age (number):", studentAge);
console.log("Exam Score (number):", examScore);
console.log("Pass Mark (number):", passmark);
console.log("Student Name (string):", studentName);
console.log("Is Student Passed?", examScore >= passmark);

//CONDITIONAL STATEMENTS
//Using if/else/else if statements to determine student performance.

let score = 73
if(score >= 70){
    console.log("score: 73 | Grade: A-Distinction");
}
else if(score >= 60){
    console.log("score: 73 | Grade: B-Merit");
}
else if(score >= 50){
    console.log("score: 73 | Grade: c-Pass");
}
else if(score >= 40){
    console.log("score: 73 | Grade: D-Near Pass");
}
else{
    console.log("score: 73 | Grade: F-Fail");
}

//test 2
//let score2 = 85

//if(score2 >= 70){
//    console.log("score: 85 | Grade: A-Distinction");
//}
//else if(score2 >= 60){
//    console.log("score: 85 | Grade: B-Merit");
//}  
//else if(score2 >= 50){
//    console.log("score: 85 | Grade: c-Pass");
//}
//else if(score2 >= 40){
//    console.log("score: 85 | Grade: D-Near Pass");
//}
//else{
//    console.log("score: 85 | Grade: F-Fail");
//}

//test 3
//let score3 = 45
//if(score3 >= 70){
//    console.log("score: 45 | Grade: A-Distinction");
//}
//else if(score3 >= 60){
//    console.log("score: 45 | Grade: B-Merit");
//}
//else if(score3 >= 50){
//    console.log("score: 45 | Grade: c-Pass");
//}
//else if(score3 >= 40){
//    console.log("score: 45 | Grade: D-Near Pass");
//}
//else{
//    console.log("score: 45 | Grade: F-Fail");
//}


// SWITCH STATEMENT
// TEST 1
let month = 5;
switch (month) {
    case 1:
        console.log("Month: January");
        break;
    case 2:
        console.log("Month: February");
        break;
    case 3:
        console.log("Month: March");
        break;
    case 4:
        console.log("Month: April");
        break;
    case 5:
        console.log("Month: May");
        break;
    case 6:
        console.log("Month: June");
        break;
    case 7:
        console.log("Month: July");
        break;
    case 8:
        console.log("Month: August");
        break;
    case 9:
        console.log("Month: September");
        break;
    case 10:
        console.log("Month: October");
        break;
    case 11:
        console.log("Month: November");
        break;
    case 12:
        console.log("Month: December");
        break;
    default:
        console.log("Invalid month");
}

//test 2
//let month = 5;
//switch (month) {
//    case 1:
//        console.log("Month: January");
//        break;
//    case 2:
//        console.log("Month: February");
//        break;
//    case 3:
//        console.log("Month: March");
//        break;
//    case 4:
//        console.log("Month: April");
//        break;
//    case 5:
//        console.log("Month: May");
//        break;
// default:
//        console.log("Invalid month");
//} 

//test 3
//let month = 15;
//switch (month) {
//    case 1:
//        console.log("Month: January");
//        break;
//    case 2:
//        console.log("Month: February");
//        break;
//    case 3:
//        console.log("Month: March");
//        break;
//    case 4:
//        console.log("Month: April");
//        break;
//    case 5:
//        console.log("Month: May");
//        break;
//    case 6:
//        console.log("Month: June");
//        break;
//    case 7:
//        console.log("Month: July");
//        break;
//    case 8:
//        console.log("Month: August");
//        break;
//    case 9:
//        console.log("Month: September");
//        break;
//    case 10:
//        console.log("Month: October");
//        break;
//    case 11:
//        console.log("Month: November");
//        break;
//    case 12:
//        console.log("Month: December");
//        break;
//    default:
//        console.log("Invalid month");
//}