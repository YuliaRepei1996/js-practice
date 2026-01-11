let averageGrade = 77; 
let gradeName = '';
switch (true) {
  case averageGrade < 60:
    gradeName = 'Not Satisfactory';
    break;
 case averageGrade >= 60 && averageGrade <= 70:
    gradeName = 'Satisfactory';
    break;
 case averageGrade >= 71 && averageGrade <= 80:
    gradeName = 'Good';
    break; 
 case averageGrade >= 81 && averageGrade <= 90:
    gradeName = 'Very Good';
    break;
case averageGrade >= 91 && averageGrade <= 100:
    gradeName = 'Excellent';
    break;
 default:
    gradeName = 'Invalid grade';
}
console.log(gradeName);