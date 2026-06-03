/**
 * MainCrafts Form Validation Module
 * Verifies that required contact credentials are not left empty.
 */
function validateForm() {
    // Corrected target elements structure syntax errors from task brief
    let name = document.forms["contactForm"]["name"].value.trim();
    let email = document.forms["contactForm"]["email"].value.trim();

    // Condition validation logic checks
    if (name === "" || email === "") {
        alert("Name and Email must be filled out!");
        return false; // Intercepts the submit action pipeline
    }
    
    // Success scenario validation
    alert("Form submitted successfully!");
    return true; 
}