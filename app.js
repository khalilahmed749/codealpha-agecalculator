 function calculateAge() {
      const d = parseInt(document.getElementById('day').value);
      const m = parseInt(document.getElementById('month').value);
      const y = parseInt(document.getElementById('year').value);

      if (!d || !m || !y) {
        document.getElementById('result').innerText = "Please fill all fields correctly.";
        return;
      }

      const dob = new Date(y, m - 1, d);
      const today = new Date();

      let years = today.getFullYear() - dob.getFullYear();
      let months = today.getMonth() - dob.getMonth();
      let days = today.getDate() - dob.getDate();

      if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += prevMonth;
      }

      if (months < 0) {
        years--;
        months += 12;
      }

      document.getElementById('result').innerText =
        `Age: ${years} years, ${months} months, ${days} days`;
    }