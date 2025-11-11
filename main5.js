const calculateBtn = document.getElementById("calculateBtn");
const resultDiv = document.getElementById("result");

calculateBtn.addEventListener("click", () => {
  const amount = parseFloat(document.getElementById("amount").value);
  const interest = parseFloat(document.getElementById("interest").value);
  const years = parseFloat(document.getElementById("years").value);

  if (
    !amount ||
    !interest ||
    !years ||
    amount <= 0 ||
    interest <= 0 ||
    years <= 0
  ) {
    alert("Please enter valid values!");
    return;
  }

  const monthlyRate = interest / 12 / 100;
  const months = years * 12;

  // EMI Formula: [P x R x (1+R)^N] / [(1+R)^N-1]
  const emi =
    (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - amount;

  resultDiv.innerHTML = `
        <p><strong>Monthly EMI:</strong> ₹${emi.toFixed(2)}</p>
        <p><strong>Total Interest:</strong> ₹${totalInterest.toFixed(2)}</p>
        <p><strong>Total Payment:</strong> ₹${totalPayment.toFixed(2)}</p>
      `;
});
