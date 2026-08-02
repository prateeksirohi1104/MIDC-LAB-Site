const feeOptions = document.querySelectorAll('.fee-option');
const paymentDetails = document.getElementById('paymentDetails');
const selectedAmount = document.getElementById('selectedAmount');
const selectedCategory = document.getElementById('selectedCategory');
const selectedPlan = document.getElementById('selectedPlan');

feeOptions.forEach((option) => {
  option.addEventListener('click', () => {
    feeOptions.forEach((item) => item.classList.remove('selected'));
    option.classList.add('selected');

    selectedAmount.textContent = option.dataset.amount;
    selectedCategory.textContent = option.dataset.category;
    selectedPlan.textContent = option.dataset.plan;
    paymentDetails.hidden = false;
    paymentDetails.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
