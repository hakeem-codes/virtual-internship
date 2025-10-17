function calculateGPA() {
      const sub1 = parseFloat(document.getElementById('subject1').value) || 0;
      const sub2 = parseFloat(document.getElementById('subject2').value) || 0;
      const sub3 = parseFloat(document.getElementById('subject3').value) || 0;

      const gpa = (sub1 + sub2 + sub3) / 3;
      const result = document.getElementById('result');

      if (isNaN(gpa) || gpa === 0) {
        result.textContent = "Please enter all grade points.";
        result.style.color = "red";
      } else {
        result.textContent = "Your GPA is: " + gpa.toFixed(2);
        result.style.color = "#16a34a";
      }
    }