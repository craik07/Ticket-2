function validateWithdrawal() {
    let balance = Number(document.getElementById("balance").value)
    let withdrawAmount = Number(document.getElementById("withdrawAmount").value)

    let resultText

    if (balance < 0) {
        resultText = "blocked" 
    } else if (withdrawAmount > balance) {
        resultText = "denied"  
    } else {
        resultText = "approved"
    }

    document.getElementById("result").textContent = resultText
}