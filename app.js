// Get elements
const userinput = document.getElementById("date");
const result = document.getElementById("result");
const calcBtn = document.getElementById("calcBtn");

// Set maximum date to today
userinput.max = new Date().toISOString().split("T")[0];

// When the button is clicked, run calculateAge()
calcBtn.addEventListener("click", calculateAge);

function calculateAge() {
    // If no date is selected, show warning
    if (!userinput.value) {
        result.innerHTML = "⚠️ Please select your birth date!";
        return;
    }

    // Get birth date from input
    const birthDate = new Date(userinput.value);

    // Birth date details
    const d1 = birthDate.getDate();
    const m1 = birthDate.getMonth() + 1;
    const y1 = birthDate.getFullYear();

    // Today's date
    const today = new Date();
    const d2 = today.getDate();
    const m2 = today.getMonth() + 1;
    const y2 = today.getFullYear();

    let d3, m3, y3;

    // Calculate year difference
    y3 = y2 - y1;

    // Calculate months
    if (m2 >= m1) {
        m3 = m2 - m1;
    } else {
        y3--;
        m3 = 12 + m2 - m1;
    }

    // Calculate days
    if (d2 >= d1) {
        d3 = d2 - d1;
    } else {
        m3--;
        d3 = getDaysInMonth(y1, m1) + d2 - d1;
    }

    // Adjust negative months
    if (m3 < 0) {
        m3 = 11;
        y3--;
    }

    // Show the result
    result.innerHTML = `🎉 You Are <span>${y3}</span> Years, <span>${m3}</span> Months, <span>${d3}</span> Days Old`;
}

// Helper function to get total days in a given month
function getDaysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}
