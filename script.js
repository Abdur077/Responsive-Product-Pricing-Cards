const billingToggle = document.getElementById("billing-toggle");
const monthlyLabel = document.getElementById("monthly-label");
const yearlyLabel = document.getElementById("yearly-label");
const priceAmounts = document.querySelectorAll(".amount");
const billingCycles = document.querySelectorAll(".billing-cycle");

function updateBilling() {
  const yearly = billingToggle.checked;

  priceAmounts.forEach(price => {
    price.textContent = yearly ? price.dataset.yearly : price.dataset.monthly;
  });

  billingCycles.forEach(label => {
    label.textContent = yearly ? "yearly" : "monthly";
  });

  monthlyLabel.classList.toggle("active", !yearly);
  yearlyLabel.classList.toggle("active", yearly);
  billingToggle.setAttribute(
    "aria-label",
    yearly ? "Switch to monthly billing" : "Switch to yearly billing"
  );
}

billingToggle.addEventListener("change", updateBilling);
updateBilling();
