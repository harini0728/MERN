
let storeduser = "Harini";
let storedpass = "12345";
let balance = 5000;


const form = document.getElementById("bankform");


form.addEventListener("submit", function (event) {
    event.preventDefault();

   
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;
    let amount = Number(document.getElementById("amount").value);

 if (user !== storeduser && pass !== storedpass) {
    alert("Invalid Username and Password");
    
} else if (user !== storeduser) {
    alert("Invalid Username");
    
} else if (pass !== storedpass) {
    alert("Wrong Password");
    
}

   
    if (amount <= 0) {
        alert("Enter a valid amount");
        
    }

    
    if (amount > balance) {
        alert("Insufficient Balance");
        
    }

    
    function bankProcess() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {

                let serverWorking = true; // change to false to test reject

                if (serverWorking) {
                    balance -= amount;
                    resolve("Transfer Successful!");
                } else {
                    reject("Transaction Failed. Try again later.");
                }

            }, 2000);
        });
    }

    async function handleTransfer() {
        try {
            let message = await bankProcess();
            alert(message);
            alert("Remaining Balance: ₹" + balance);
        } catch (error) {
            alert(error);
        }
    }

    handleTransfer();
});
