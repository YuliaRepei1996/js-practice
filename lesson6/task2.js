// const isAdult = function (age) {
//     if (age>=18) {
//         return true;
//     } else {
//         return false
//     }
// }
// console.log("25-year person is adult: " + isAdult(25));
// console.log("15-year person is adult: " + isAdult(15)); 

const isAdult = age => age>=18; // Спрощений варіант- arrow function
console.log("25-year person is adult: " + isAdult(25));
console.log("15-year person is adult: " + isAdult(15)); 