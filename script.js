function generatePlan() {
    let subjectsInput = document.getElementById("subjects").value;
    let hours = document.getElementById("hours").value;
    let resultDiv = document.getElementById("result");

    if (subjectsInput === "" || hours === "") {
        alert("Please fill all fields");
        return;
    }

    let subjects = subjectsInput.split(",").map(s => s.trim());
    let days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    let table = "<table><tr><th>Day</th><th>Subject</th><th>Hours</th></tr>";

    for (let i = 0; i < days.length; i++) {
        let subject = subjects[i % subjects.length];
        table += "<tr>";
        table += "<td>" + days[i] + "</td>";
        table += "<td>" + subject + "</td>";
        table += "<td>" + hours + "</td>";
        table += "</tr>";
    }

    table += "</table>";

    resultDiv.innerHTML = table;

    localStorage.setItem("studyPlan", table);
}

function resetPlan() {
    document.getElementById("subjects").value = "";
    document.getElementById("hours").value = "";
    document.getElementById("result").innerHTML = "";
    localStorage.removeItem("studyPlan");
}

window.onload = function () {
    let savedPlan = localStorage.getItem("studyPlan");
    if (savedPlan) {
        document.getElementById("result").innerHTML = savedPlan;
    }
}