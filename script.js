//let a = 10;
//let b = 100;

//console.log("10 < 100", a < b);
//a **= 5;
//b += 5;
//console.log("a =", a);
//console.log("b =", b);
//let num = prompt("Enter a student:(0-100)");
//let grade ;

//if (num >= 90 && num <= 100) {
  //grade = "A";
//} else if (num >= 70 && num <= 89) {
  //grade = "B";
//}else if (num >= 60 && num <= 69) {
  //grade = "C"  ;
//}else if (num >= 50 && num <= 59) {
  //grade = "D";
//} else if (num >= 0 && num <= 49) {
 // grade = "F";
//}
//console.log("according to the score:", grade);

//LOOPS

//for (let count = 1; count <= 10000; count++) {
  //console.log("hellow:");
//}

//for loop

//let hero = ["spiderman", "ironman", "thor", "hulk", "captain america", "black widow"];
//for (let index = 0; index < hero.length; index++) {
  //console.log(hero[index]);
//}

//for of loop

//let fruits = ["apple", "banana", "mango", "grapes", "orange"];
//for (let fruit of fruits) {
  //console.log(fruit.toUpperCase());
//}
// let marks = [45, 67, 89, 90, 34, 78, 56];
//  let total = 0;
  //for (let mark of marks) {
    //total += mark;
    //let average = total / marks.length;
    //  console.log(`average = ${average}`);
  //}

 //let items = [100, 200, 300, 400, 500];
  //let i= 0;
 //for (let v of items) {
  //let offerPrice = v/10;
   //items[i] = items[i]-offerPrice
   //console.log(`offer price at index ${i} = ${items[i]}`);
  //++;
 //

  //for (let i = 0; i < items.length; i++) {
    //let offerPrice = items[i]/10;
    //items[i] -= offerPrice;
    //console.log(items);
    //}     


// arrays mehod 
//let colors = ["red", "green", "blue"];
//console.log(colors);
//let deletedColor = colors.pop();
//console.log(colors);
//console.log("deleted color:", deletedColor);
//console.log(colors.toString());

//concat method

//let marvel = ["spiderman", "ironman", "thor"];
//let dc = ["batman", "superman", "flash"];
//let indianheroes = ["bahubali", "krrish", "dangal"];
//let heroes = marvel.concat(dc, indianheroes);
//let val = marvel.shift("thor");
//console.log("delete" , val);


//slice method

//let animals = ["cat", "dog", "elephant", "tiger", "lion", "giraffe"];
//console.log(animals);
//let slicedAnimals = (animals.slice(1));
//console.log("sliced animals:", slicedAnimals);


// functions

//function countvowels(str) {
 // let count = 0;
  //for (const char of str) {
  //if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
    // }
    //count++;
  //}

 // console.log( count);
  //return count;
//}

//arrow function

//const countvowels2 = (str) => {
  //let count = 0;
  //for (const char of str) {
    //if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
      //count++;
    //}
  //}
  //return count;
//};


// for each loop in arrays

//let numbers = [67, 45, 23, 89, 12 , 90];
//let calcsquare = (num) => {
 // console.log(num * num);
//};
//numbers.forEach(calcsquare);


//some more arrays mehods
  //filter

  //let marks = [22,89,90,99,98,45,50,97];
   //let newArr = marks.filter((num) => {
    //return num > 90;
   //});
   //console.log(newArr);

   //let n = prompt("enter a number");

   //let arr = [];
   //for(let i=1; i<=n; i++) {
  //arr[i-1] = i;
  //}
  // console.log(arr);
  // reduce method
  //let sum = arr.reduce ((prev , curr) => {
    //return prev + curr;
  //});
  //console.log(sum);

  // factorial using reduce method
  //let factorial = arr.reduce ((prev , curr) => {
    //return prev * curr;
  //});
  //console.log("factorial:", factorial);