// PRACTICE

function evaluateLoan (
    creditScore : number, 
    income : number,
    isEmployed : boolean,
    customerName : string,
    debtToIncomeRatio : number
) : void {
    console.log("Loan evaluation Result for: " +customerName);
    // other way of printing header: console.log(`Loan evaluation result for: ${customerName}`);

 // Step 1: Check credit score
    if (creditScore >750){
        // If credit score is above 750, the loan is automatically approved
        console.log("Excellent Credit score. The Loan is automatically approved.");
    }
        else if (creditScore >=650){
            // If credit score is between 650 and 750, further checks are needed
        // Step 2: Check income
            if (income >=50000){
                // If income is at least $50,000, check employment status
                if (isEmployed) {
                     // Step 3: Check debt-to-income ratio
                    if (debtToIncomeRatio < 40.0){
                        // If DTI ratio is less than 40%, approve the loan
                        console.log("Loan approved. Meets all criteria");
                    }else {
                         // If DTI is 40% or greater, deny the loan
                        console.log("Loan Rejected. Debt-To-Income Ratio is high.");
                    }
                }else {
                    // If the customer is unemployed, deny the loan
                    console.log("Loan Rejected. Customer is unemployed.");
                }

            }else {
                // If income is less than $50,000, deny the loan
                console.log("Loan rejected. Income is less than 50000");
            }
        }else {
             // If credit score is below 650, deny the loan
            console.log("Loan Rejected. Credit score is too low.")
    }

}

evaluateLoan(
    720,
    55000.0,
    true,
    "John Doe",
    35
);

export{};
