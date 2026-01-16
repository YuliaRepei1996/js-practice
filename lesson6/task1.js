function calculateArea (width, height) {
    return width * height; 
}
console.log (calculateArea (10.5, 15.8)); // Function declaration 

let calculateArea = function (width, height) {  // Function expression
    return width*height; 
}
console.log (calculateArea (10.5, 15.8)); 

let calculateArea = (width, height) => width * height  // Arrow fucnction
console.log (calculateArea (10.5, 15.8)); 