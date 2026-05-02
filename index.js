"use strict";
console.log("----- A.T.M Management System -----");
var correctpin = 2107;
var enteredpin = 2107;
var balance = 25000;
var choices = [1, 2, 3, 1, 4];
var i = 0;
var withdrawAmount = 2000;
var depositAmount = 5000;
if (enteredpin == correctpin) {
    console.log("Your Pin is verified");
    while (true) {
        let choice = choices[i];
        console.log("\n Selected Option:", choice);
        switch (choice) {
            case 1:
                console.log(`Balance:₹ ${balance}`);
                break;
            case 2:
                if (withdrawAmount > balance) {
                    console.log("Insufficient Balance");
                }
                else {
                    balance -= withdrawAmount;
                    console.log(`Withdrawn:₹ ${withdrawAmount}`);
                }
                break;
            case 3:
                balance += depositAmount;
                console.log(`Deposited:₹ ${depositAmount}`);
                break;
            case 4:
                console.log("Exit");
                break;
        }
        if (choice === 4) {
            break;
        }
        i++;
    }
}
else {
    console.log("Wrong pin");
}
