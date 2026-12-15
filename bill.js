// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;

const isEvenFriends = friends % 2 === 0;
const canPayShareAndPositiveBill = wallet >= eachShare && bill > 0;
const isLeftoverZero = leftover ===0;

console.log(`Bill: ${bill}, Leftover: ${leftover}, Each sHAre: ${eachShare}`);
console.log(`Even friends count: ${isEvenFriends}`);
console.log(`Can pay share and bill > 0: ${canPayShareAndPositiveBill}`);
console.log(`Leftover is zero: ${isLeftoverZero}`);

//Number("ten") returns NaN (Not-a-Number) because "ten" cannot be parsed as a numeric value
console.log(Number("ten"));