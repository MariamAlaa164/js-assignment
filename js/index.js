// 1- Write a program that allow to user enter number then printit

// var userAge = window.prompt("write your age");
// console.log(userAge);




// 2- Write a program that take number from user then print yes if that number can divide by 3
//  and 4 otherwise print no

// var numb = +window.prompt("Enter a number");
// if( numb % 3 == 0 || numb % 4 == 0){
// console.log("Yes");
// }
// else{
//     console.log("No")
// }



// 3- Write a program that allows the user to insert 2 integers then print the max

// var numb1 = +window.prompt();
// var numb2 = +window.prompt();

// if( numb1 > numb2 ){
//     console.log(numb1)
// }
// else{
//     console.log(numb2)
// }







// 4- Write a program that allows the user to insert an integer then print negative if it is
// negative number otherwise print positive.


// var numb = +window.prompt("Enter a number");
// if( numb < 0  ){
//     console.log("negative");
// }
// else{
//     console.log("positive");
// }







// 5- Write a program that take 3 integers from user then print the max element
// and the min element.

// var numb1 = +prompt();
// var numb2 = +prompt();
// var numb3 = +prompt();

// if ( numb1 > numb2 && numb1 > numb3 ){
//     console.log( "Max element =" + numb1 )
// }
// if ( numb1 < numb2 && numb1 < numb3 ){
//     console.log( "Min element =" + numb1 )
// }
// if ( numb2 > numb1 && numb2 > numb3 ){
//     console.log( "Max element =" + numb2 )
// }
// if ( numb2 < numb1 && numb2 < numb3 ){
//     console.log( "Min element =" + numb2 )
// }
// if ( numb3 > numb1 && numb3 > numb2 ){
//     console.log( "Max element =" + numb3 )
// }
// if ( numb3 < numb1 && numb3 < numb2 ){
//     console.log( "Min element =" + numb3 )
// }



// 6- Write a program that allows the user to insert integer number then
// check If a number is oven or odd

// var numb = +prompt();
// if( numb % 2 == 0){
// console.log( numb + " Even")
// }
// else{
//    console.log( numb + " Odd") 
// }







// 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
// then print vowel otherwise print consonant

// var character = window.prompt();
// if( character == "a" || character == "e" || character == "i" || character == "o" || character == "u"   ){
//     console.log("vowel")
// }
// else{
//     console.log("consonant")
// }
 

// 9- Writeaprogramthat allowsusertoinsertintegerthenprintallnumbersbetween1to
// that’s number

// var numb = +window.prompt("Enter a number");
// for( var i=1; i<=numb; i++  ){
//    console.log(i)
// }








// 10- Write a program that allows userto insert integer then print a multiplication table up to 12.

// var numb = +window.prompt("Enter a number");
// for(var i = 1; i<=12; i++){
//     console.log(numb*i);
// }







// 11- Write a program that allows to user to insert number then print all even numbers between 1 to this number

// var numb = +window.prompt("Enter a number");
// for(var i = 1; i<=numb; i++){
//     if(i % 2 ===0){
//         console.log(i)
//     }
// }





// 12- Write a program that take two integers then print the power

// var numb1 = +window.prompt("Enter a number");
// var numb2 = +window.prompt("Enter a number");
// console.log(numb1**numb2);






// 12- Write a program to enter marks of five subjects and calculate total, average and percentage.

// var numb1 = +window.prompt("Enter subject degree");
// var numb2 = +window.prompt("Enter subject degree");
// var numb3 = +window.prompt("Enter subject degree");
// var numb4 = +window.prompt("Enter subject degree");
// var numb5 = +window.prompt("Enter subject degree");

// var total = numb1+ numb2+ numb3+ numb4+ numb5;
// var avg = total / 5;
// var percentage = (total / 500) * 100;
// console.log("Total = " + total);
// console.log("Average = "+ avg);
// console.log("Percentage = " + percentage);









// 13-Write a program to input month number and print number of days in that month.
// var month = +prompt("enter month number");
// if ( month==1 || month==3 || month==5 || month==7 || month==8 || month==10 || month==12 ){
//     console.log("31 days");
// }
// else if(month==4 || month== 6 || month==9 || month== 11){
//     console.log("30 days")
// }
// else if(month== 2){
//     console.log("28 days")
// }


// 14- Write a program to input marks of five subjects
// Physics, Chemistry, Biology, Mathematics and Computer
// , Find percentage and grade
// Percentage >= 90%: Grad A
// Percentage >= 80%: Grad B
// Percentage >= 70%: Grad C
// Percentage >= 60%: Grad D
// Percentage >= 40%: Grad E
// Percentage < 40%: Grad F
// ____________________________________


//  var Physics = +prompt("enter Physics mark");
//  var Chemistry = +prompt("enter Chemistry mark");
//  var Biology = +prompt("enter Biology mark");
//  var Mathematics = +prompt("enter Mathematics mark");
//  var Computer = +prompt("enter Computer mark");

// var total = Physics + Chemistry + Biology + Mathematics + Computer;
// var percentage = (total / 500) * 100;

// if (percentage >= 90){
//     console.log( percentage + " % " + " Grede A");
// }
// else if (percentage >= 80){
//     console.log(percentage + " % " + " Grede B");
// }
// else if (percentage >= 70){
//     console.log(percentage + " % " + " Grede C");
// }
// else if (percentage >= 60){
//     console.log(percentage + " % " + " Grede D");
// }
// else if (percentage >= 40){
//     console.log(percentage + " % " + " Grede E");
// }
// else if (percentage < 40){
//     console.log(percentage + " % " + " Grede F");
// }



                                //   switch


// 15- Write a program to print total number of days in month

// var month = prompt("Enter month number");

// switch (month) {
//   case "1":
//   case "3":
//   case "5":
//   case "7":
//   case "8":
//   case "10":
//   case "12":
//     console.log("31 days");
//     break;

//   case "4":
//   case "6":
//   case "9":
//   case "11":
//     console.log("30 days");
//     break;

//   case "2":
//     console.log("28 days");
//     break;
// }




// 16- Write a program to check whether an alphabet is vowel or consonant

// var letter = prompt("Enter an alphabet:");

// switch (letter) {
//   case "a":
//   case "e":
//   case "i":
//   case "o":
//   case "u":
//     console.log(letter + " is a Vowel");
//     break;

//   default:
//     console.log(letter + " is a Consonant");
// }



// 17- Write a program to find maximum between two numbers

// var a = +prompt("Enter first number:");
// var b = +prompt("Enter second number:");

// switch (true) {
//   case (a > b):
//     console.log(a + " is greater");
//     break;

//   case (b > a):
//     console.log(b + " is greater");
//     break;

//   default:
//     console.log("Both numbers are equal");
// }



// 18- Write a program to check whether a number is even or odd

// var numb = +prompt("Enter a number:");

// switch (numb % 2) {
//   case 0:
//     console.log(numb + " is Even");
//     break;

//   case 1:
//     console.log(numb + " is Odd");
//     break;
// }


// 19- Write a program to check whether a number is positive or negative or zero

// var numb = +prompt("Enter a number:");

// switch (true) {
//   case (numb > 0):
//     console.log(numb + " is Positive");
//     break;

//   case (numb < 0):
//     console.log(numb + " is Negative");
//     break;

//   case (numb == 0):
//     console.log("The number is Zero");
//     break;
// }


// 20- Write a program to create Simple Calculator

// var num1 = prompt("Enter first number:");
// var num2 = prompt("Enter second number:");

// var op = prompt("Enter operator (+, -, *, /):");

// switch (op) {
//   case "+":
//     console.log(num1 + " + " + num2 + " = " + (Number(num1) + Number(num2)));
//     break;

//   case "-":
//     console.log(num1 + " - " + num2 + " = " + (Number(num1) - Number(num2)));
//     break;

//   case "*":
//     console.log(num1 + " * " + num2 + " = " + (Number(num1) * Number(num2)));
//     break;

//   case "/":
//     console.log(num1 + " / " + num2 + " = " + (Number(num1) / Number(num2)));
//     break;

// }
