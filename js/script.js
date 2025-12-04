// Global variable to store Excel result
let result;

// Run once the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    // ----- PAGE 1: index.html (User Form) -----
    const sendBtn = document.getElementById("send-btn");
    if (sendBtn) {
        sendBtn.addEventListener("click", userForm);
    }

    // ----- PAGE 2: excel.html (Excel Functions) -----
    const calcBtn = document.getElementById("calculate-btn");
    if (calcBtn) {
        calcBtn.addEventListener("click", myExcelFuns);
    }

    // Theme buttons (Excel page)
    const lightBtn = document.getElementById("light-theme-btn");
    const darkBtn = document.getElementById("dark-theme-btn");

    if (lightBtn && darkBtn) {
        lightBtn.addEventListener("click", function () {
            document.body.classList.add("light-theme");
            document.body.classList.remove("dark-theme");
        });

        darkBtn.addEventListener("click", function () {
            document.body.classList.add("dark-theme");
            document.body.classList.remove("light-theme");
        });
    }
});

/**
 * userForm()
 * Reads the form fields on index.html, validates them,
 * and prints the result into the <div id="output">.
 */
function userForm() {
    const firstName = document.getElementById("firstName")?.value.trim();
    const lastName = document.getElementById("lastName")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const address = document.getElementById("address")?.value.trim();
    const city = document.getElementById("city")?.value.trim();
    const province = document.getElementById("province")?.value.trim();

    const membershipRadio = document.querySelector(
        'input[name="membership"]:checked'
    );

    const outputDiv = document.getElementById("output");

    // Basic validation
    if (
        !firstName ||
        !lastName ||
        !email ||
        !address ||
        !city ||
        !province ||
        !membershipRadio
    ) {
        alert("Please fill in all fields and select a membership type.");
        if (outputDiv) {
            outputDiv.innerHTML =
                "<p class='error-message'>Please fill in all fields correctly.</p>";
        }
        return false;
    }

    const fullName = firstName + " " + lastName;
    const membership = membershipRadio.value; // Premium, Standard, or Basic

    // formatted output using innerHTML
    if (outputDiv) {
        outputDiv.innerHTML = `
            <h2>User Information</h2>
            <p><strong>Full Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Address:</strong> ${address}</p>
            <p><strong>City:</strong> ${city}</p>
            <p><strong>Province:</strong> ${province}</p>
            <p><strong>Membership:</strong> ${membership}</p>
        `;
    }

    return false; // In case form is ever used as submit
}

/**
 * myExcelFuns()
 * Reads the numbers from the input box on excel.html,
 * cleans them, converts them to a numeric array, and
 * applies the selected function: sum, average, max, or min.
 */
function myExcelFuns() {
    const numberInput = document.getElementById("numbers");
    const outputSpan = document.getElementById("excel-result");

    if (!numberInput || !outputSpan) {
        return;
    }

    // Get user input as string
    let numberStr = numberInput.value;

    // Check if user inserted any value
    if (!numberStr || numberStr.trim() === "") {
        alert("Please enter some numbers separated by spaces.");
        outputSpan.innerText = "Please enter some numbers.";
        return;
    }

    // Remove extra spaces
    numberStr = numberStr.trim();

    // Convert string into array
    const numberArr = numberStr.split(" ");

    const finalNumericArray = [];

    // VALIDATION: Stop if ANY item is not a number
    for (let i = 0; i < numberArr.length; i++) {
        const item = numberArr[i].trim();

        if (item !== "") {
            const num = Number(item);

            if (isNaN(num)) {
                alert(`Invalid input: "${item}". Please enter numbers only.`);
                outputSpan.innerText = "Invalid input. Only numbers allowed.";
                return; //  STOP FUNCTION COMPLETELY
            }

            finalNumericArray.push(num);
        }
    }

    // If array is empty after filtering (should not happen but safe)
    if (finalNumericArray.length === 0) {
        alert("No valid numbers were found. Please check your input.");
        outputSpan.innerText = "No valid numbers found.";
        return;
    }

    // Determine which radio button is checked
    const isSum = document.getElementById("sum")?.checked;
    const isAvg = document.getElementById("avg")?.checked;
    const isMax = document.getElementById("max")?.checked;
    const isMin = document.getElementById("min")?.checked;

    // Perform calculation
    if (isSum) {
        let total = 0;
        for (let i = 0; i < finalNumericArray.length; i++) {
            total += finalNumericArray[i];
        }
        result = total;
        outputSpan.innerText = "Total (AutoSum) = " + result;

    } else if (isAvg) {
        let total = 0;
        for (let i = 0; i < finalNumericArray.length; i++) {
            total += finalNumericArray[i];
        }
        result = total / finalNumericArray.length;
        outputSpan.innerText = "Average = " + result;

    } else if (isMax) {
        let maxValue = finalNumericArray[0];
        for (let i = 1; i < finalNumericArray.length; i++) {
            if (finalNumericArray[i] > maxValue) {
                maxValue = finalNumericArray[i];
            }
        }
        result = maxValue;
        outputSpan.innerText = "Maximum = " + result;

    } else {
        let minValue = finalNumericArray[0];
        for (let i = 1; i < finalNumericArray.length; i++) {
            if (finalNumericArray[i] < minValue) {
                minValue = finalNumericArray[i];
            }
        }
        result = minValue;
        outputSpan.innerText = "Minimum = " + result;
    }
}
