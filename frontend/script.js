function analyzeSentiment() {

    const text = document.getElementById("text-input").value;

    fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: text })
    })

    .then(response => response.json())
    .then(data => {

        const resultDiv = document.getElementById("result");

        let sentimentEmoji = "";
        let sentimentColor = "";
        if (data.overall === "Positive") {
            sentimentEmoji = "😊";
            sentimentColor = "green";
        }
        else if (data.overall === "Negative") {
            sentimentEmoji = "😡";
            sentimentColor = "red";
        }
        else {
            sentimentEmoji = "😐";
            sentimentColor = "gray";
        }
        const confidence = (Math.abs(data.scores.compound) * 100).toFixed(2);
        resultDiv.innerHTML = `
        <h3 style="color:${sentimentColor}">
        ${sentimentEmoji} Sentiment: ${data.overall}
        </h3>
        <p><strong>Confidence:</strong> ${confidence}%</p>
        `;

        const ctx = document.getElementById("sentimentChart").getContext("2d");

        // destroy old chart if it exists
        if (window.sentimentChart instanceof Chart) {
            window.sentimentChart.destroy();
        }

        window.sentimentChart = new Chart(ctx, {
            type: "pie",
            data: {
                labels: ["Positive", "Neutral", "Negative"],
                datasets: [{
                    label: "Sentiment Scores",
                    data: [data.scores.pos, data.scores.neu, data.scores.neg]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        });

    })

    .catch(error => {
        console.error("Error:", error);
        document.getElementById("result").innerText =
            "Error contacting the server.";
    });

}
function fillExample(text) {
    document.getElementById("text-input").value = text;
}
