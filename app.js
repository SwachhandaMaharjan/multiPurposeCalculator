console.log("File Loaded");

const arithmetic = require("./arithmeticSection"); // importing arithmetic module
const trigonometry = require("./trigonometrySection"); // importing trigonometric module
const emi = require("./emiCalculator"); // importing emi module
const currencyService = require("./currencyConverter"); // importing currency module
const timeConverter = require("./timeConverter"); // importing time module
const distanceConverter = require("./distanceConverter"); // importing distance module
const massConverter = require("./massConverter"); // importing mass converter
const stats = require("./statistics"); // importing statistics module
const taxBracket = require("./taxBracket"); // importing tax bracket module

const readline = require('readline');
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// main menu
function mainMenu() {
    console.log("\n======================");
    console.log("   NODE CALCULATOR");
    console.log("======================");
    console.log("1. Arithmetic");
    console.log("2. Statistics");
    console.log("3. Trigonometry");
    console.log("4. Logarithms");
    console.log("5. Unit Converter");
    console.log("6. EMI Calculator");
    console.log("7. Tax Calculator");
    console.log("8. Exit");
    console.log("======================");

    r1.question("Choose an option: ", (choice) => {
        switch (choice) {
            case "1":
                arithmeticMenu();
                break;
            case "2":
                // Assuming statisticsMenu exists in your file or statistics module
                if (typeof statisticsMenu === 'function') statisticsMenu();
                else { console.log("Statistics module selected"); mainMenu(); }
                break;
            case "3":
                trigonometryMenu();
                break;
            case "4":
                // Assuming logmenu exists in your file
                if (typeof logmenu === 'function') logmenu();
                else { console.log("Logarithmic module selected"); mainMenu(); }
                break;
            case "5":
                unitMenu();
                break;
            case "6":
                emiMenu();
                break;
            case "7":
                taxBracketMenu();
                break;
            case "8":
                console.log("Thanks For Your Visit! Now get Out");
                r1.close();
                break;
            default:
                console.log("Invalid choice");
                mainMenu();
        }
    });
}

// arithmetic section
function arithmeticMenu() {
    console.log("\n--- Arithmetic ---");
    console.log("1. Add");
    console.log("2. Subtract");
    console.log("3. Multiply");
    console.log("4. Divide");

    r1.question("Choose operation: ", (choice) => {
        r1.question("Enter first number: ", (numOne) => {
            r1.question("Enter second number: ", (numTwo) => {
                numOne = Number(numOne);
                numTwo = Number(numTwo);

                let result;
                switch (choice) {
                    case "1":
                        result = arithmetic.add(numOne, numTwo);
                        break;
                    case "2":
                        result = arithmetic.diff(numOne, numTwo);
                        break;
                    case "3":
                        result = arithmetic.product(numOne, numTwo);
                        break;
                    case "4":
                        result = arithmetic.division(numOne, numTwo);
                        break;
                    default:
                        result = "Invalid Choice";
                }
                console.log("result: ", result);
                mainMenu();
            });
        });
    });
}

// trigonometric section 
function trigonometryMenu() {
    console.log("\n--- Trigonometric ---");
    console.log("1. sine");
    console.log("2. cosine");
    console.log("3. tangent");
    console.log("4. cosec");
    console.log("5. secant");
    console.log("6. cotangent");

    r1.question("Choose Operation: ", (choice) => {
        r1.question("Enter The Hypotenuse side: ", (hypotenuse) => {
            r1.question("Enter Perpendicular Side: ", (perpendicular) => {
                r1.question("Enter the Base Side: ", (base) => {
                    let ratio;
                    switch (choice) {
                        case "1":
                            ratio = trigonometry.sine(perpendicular, hypotenuse);
                            break;
                        case "2":
                            ratio = trigonometry.cosine(base, hypotenuse);
                            break;
                        case "3":
                            ratio = trigonometry.tangent(perpendicular, base);
                            break;
                        case "4":
                            ratio = trigonometry.cosec(hypotenuse, perpendicular);
                            break;
                        case "5":
                            ratio = trigonometry.secant(hypotenuse, base);
                            break;
                        case "6":
                            ratio = trigonometry.cotangent(base, perpendicular);
                            break;
                        default:
                            ratio = "Not a Valid Choice";
                    }
                    console.log("the ratio is: ", ratio);
                    mainMenu();
                });
            });
        });
    });
}

// emi calculator
function emiMenu() {
    console.log("\n----------EMI Calculator-----------");
    r1.question("Enter the amount You Borrowed: ", (principle) => {
        r1.question("Enter the time period of your loan: ", (time) => {
            r1.question("Enter your interest rate: ", (rate) => {
                principle = Number(principle);
                rate = Number(rate);
                time = Number(time);
                
                let emiValue = emi.amount(principle, rate, time);
                console.log("The EMI You have to pay is: ", emiValue);
                
                let emiPerMonth = emi.amooutPerMonth(principle, rate, time);
                console.log("The EMI per month is: ", emiPerMonth);
                mainMenu();
            });
        });
    });
}

// unit conversion section 
function unitMenu() {
    console.log("\n--- Unit Converter ---");
    console.log("1. Distance Converter");
    console.log("2. Time Converter");
    console.log("3. Mass Converter");
    console.log("4. Currency Converter");
    
    r1.question("Choose option: ", (choice) => {
        switch (choice) {
            case "1":
                // Assuming distanceMenu exists
                if (typeof distanceMenu === 'function') distanceMenu();
                else { console.log("Distance menu selected"); mainMenu(); }
                break;
            case "2":
                timeMenu();
                break;
            case "3":
                // Assuming massMenu exists
                if (typeof massMenu === 'function') massMenu();
                else { console.log("Mass menu selected"); mainMenu(); }
                break;
            case "4":
                currencyMenu();
                break;
            default:
                unitMenu();
        }
    });
}

// currency conversion
function currencyMenu() {
    console.log("\n--- Currency Converter ---");
    console.log("1. NPR -> USD");
    console.log("2. USD -> NPR");
    console.log("3. Back");

    r1.question("Choose option: ", (choice) => {
        if (choice === "3") return mainMenu();
        
        r1.question("Enter amount: ", (amount) => {
            amount = Number(amount);
            let result;

            switch (choice) {
                case "1":
                    result = currencyService.NPRTOUSD(amount);
                    break;
                case "2":
                    result = currencyService.USDTONPR(amount);
                    break;
                default:
                    console.log("Invalid choice");
                    return currencyMenu();
            }

            console.log("Result:", result);
            mainMenu();
        });
    });
}

// time conversion
function timeMenu() {
    console.log("\n--- Time Converter ---");
    console.log("1. seconds -> minutes");
    console.log("2. seconds -> hour");
    console.log("3. Back");
    
    r1.question("Choose option: ", (choice) => {
        if (choice === "3") return mainMenu();
        
        r1.question("Enter the Time in Seconds: ", (timeInSeconds) => {
            let amount = Number(timeInSeconds);
            let convertedTime;
            
            switch (choice) {
                case "1":
                    convertedTime = timeConverter.secondsToMinutes(amount);
                    break;
                case "2":
                    convertedTime = timeConverter.secondsToHours(amount);
                    break;
                default:
                    console.log("Invalid choice");
                    return timeMenu();
            }
            console.log("Result:", convertedTime);
            mainMenu();
        });
    });
}

// Tax Bracket Section
function taxBracketMenu() {
    console.log("\n--- Tax Bracket Calculator ---");
    console.log("1. Single Male");
    console.log("2. Single Female");
    console.log("3. Married Citizen");
    
    r1.question("Choose Status: ", (choice) => {
        if (choice !== "1" && choice !== "2" && choice !== "3") {
            console.log("Invalid choice");
            return taxBracketMenu();
        }

        r1.question("Enter your total income: ", (incomeInput) => {
            const income = Number(incomeInput);

            if (isNaN(income) || income < 0) {

             console.log("Please enter a valid positive number.");return taxBracketMenu();}let taxAmount;switch (choice) {case "1":taxAmount = taxBracket.singleMale(income);break;case "2":taxAmount = taxBracket.singleFemale(income);break;case "3":taxAmount = taxBracket.marriedCitizen(income);break;}console.log("The calculated tax is: Rs.", taxAmount.toFixed(2));mainMenu();});});}// ==========================================// THIS RUNS THE ENTIRE APPLICATION// ==========================================mainMenu();