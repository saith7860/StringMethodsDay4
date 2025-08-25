// Length Property
let text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let length = text.length;
// console.log(length);


// CharAt() method
let text1 = "HELLO WORLD";
let char = text1.charAt(2);
// console.log(char);


// [] accessing index
let text2 = "HELLO WORLD";
let ch = text2[2];
// console.log(ch);


// Concat---Joins two or more strings like + operator
let word = "Hello";
let word1 = "World";
let text3 = word+ ' '+word1
// console.log(text3);

// Extracting String parts
// 1.Slice Method
// slice(start,end)
let para='I love someone';
let slicedPart=para.slice(2,6);
// console.log(slicedPart);


// slice(start);
let slice=para.slice(2);
// console.log(slice);

// slice(negative)  it will counts from end of string
let endSlice=para.slice(-2)
// console.log(endSlice);

// UpperCase
let gretting="Hello World!";
let upper= gretting.toUpperCase();
// console.log(upper);

// LowerCase
let lower='LOVE JS2WEB'.toLowerCase();
// console.log(lower);

// Trim method
let value='            I love my mom             ';
// console.log(value);
let trimValue=value.trim();
// console.log(trimValue);

// Repeat method
let newValue='Hello Shaheer!';
let repeatValue=newValue.repeat(4);
console.log(repeatValue);

// Replace Method
let paragraph='I am a student of university of enginnering and technology lahore ';
console.log(paragraph);

let changeLocation=paragraph.replace('lahore','faislabad');
console.log(changeLocation);
// Replace ALL
let newPara='I love Cats.Cats are very cute.Cats love to play';
let replaceAll=newPara.replaceAll('Cats','Dogs');
console.log(replaceAll);
