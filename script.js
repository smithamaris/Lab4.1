
  // Task 1:
  
  // Check if either firstName or lastName is missing (empty string, null, or undefined)

function formatFullName(firstName, lastName) {
  if (!firstName || !lastName) {
    return "Invalid name input.";
  }

  // Capitalize the first letter of firstName and lastName
  
  const capitalizedFirstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
  const capitalizedLastName = lastName.charAt().toUpperCase() + lastName.slice(1).toLowerCase();

  // Return the full name in "lastName, firstName" format
  return `${capitalizedLastName}, ${capitalizedFirstName}`;
}



console.log(formatFullName("cookie", "steele"));
console.log(formatFullName("charms", "williams"));


// Task2:

function calculateTotalCost(price, quantity, taxRate) {
    if (
    typeof price !== "number" ||
    typeof quantity !== "number" ||
    typeof taxRate !== "number"
  ) {
    return "Invalid input.";
  }

  let totalCost = (price*quantity) * (1 + taxRate)
  return totalCost 
}
console.log(calculateTotalCost(3, 4, 0.6));

// Task 3:

 class EligibilityChecker {

     static  checkEligibility( age,  isEmployed) {
        if (age > 18 && isEmployed) {
            return "Eligible for the program.";
        } else if (age > 18 && !isEmployed) {
            return "Conditionally eligible for the program.";
        } else {
            return "Not eligible for the program.";
        }
    }
        }

        //    console.log(checkEligibility();


        
           






