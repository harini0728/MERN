let balance = 5000;

// Bank Transfer Promise
function bankTransfer(amount) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (amount <= 0) {
        reject("Enter a valid amount");
      } 
      else if (amount > balance) {
        reject("Insufficient balance");
      } 
      else {
        balance -= amount;
        resolve("Transfer successful!");
      }
    }, 2000); // bank processing delay
  });
}

// Button Click Event
document.getElementById("transferBtn").addEventListener("click", () => {
  const amount = Number(document.getElementById("amount").value);
  const msg = document.getElementById("msg");

  bankTransfer(amount)
    .then(success => {
      document.getElementById("balance").innerText = balance;
      msg.style.color = "green";
      msg.innerText = success;
    })
    .catch(error => {
      msg.style.color = "red";
      msg.innerText = error;
    });
});
