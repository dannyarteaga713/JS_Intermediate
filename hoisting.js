/**
 * Time Travel Agency - Hoisting Exercise
 * Practice with variable declarations and the JS execution context.
 */

// TODO 1: Declare a Destination Variable
let destination = "Ancient Egypt";
console.log("Destination:", destination);

// TODO 2: Change the Destination
destination = "Medieval Europe";
console.log("New Destination:", destination);

// TODO 3: Declare a Constant Travel Date
const travelDate = "2024-03-15";
console.log("Travel Date:", travelDate);

// Attempting to change travelDate:
// travelDate = "2025-05-20"; 

/* 
   EXPLANATION: 
   If I uncomment the line above, JavaScript will throw a "TypeError". 
   Variables declared with 'const' cannot be reassigned after their initial 
   declaration. They are "read-only."
*/

// TODO 4: Experiment with Variable Hoisting
console.log("Time Machine Model (before declaration):", timeMachineModel);

var timeMachineModel = "T-800";

console.log("Time Machine Model (after declaration):", timeMachineModel);

/* 
   EXPLANATION OF HOISTING:
   When using 'var', JavaScript "hoists" the declaration to the top of its scope. 
   However, it does NOT hoist the assignment ("T-800"). 
   
   This is why the first console.log prints 'undefined' instead of crashing. 
   If I had used 'let' or 'const' here, the code would have thrown a 
   ReferenceError because of the Temporal Dead Zone (TDZ).
*/