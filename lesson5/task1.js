let averageGrade = 87; 
let gradeName = '';
if (averageGrade < 60) {
    gradeName = 'Not Satisfactory';
} else if (averageGrade >= 60 && averageGrade <= 70) {
    gradeName = 'Satisfactory';
}  else if (averageGrade >= 71 && averageGrade <= 80) {
    gradeName = 'Good';
}  else if (averageGrade >= 81 && averageGrade <= 90) {
    gradeName = 'Very Good';
}  else if (averageGrade >= 91 && averageGrade <= 100) {
    gradeName = 'Excellent';
}
console.log (gradeName); 