let total = 0;
let attacks = 0;

// Initialize Chart
const ctx = document.getElementById("trafficChart").getContext("2d");
Chart.defaults.color = '#94a3b8'; // Match dashboard text color

const trafficChart = new Chart(ctx, {
  type: "doughnut",
  data: {
    labels: ["Normal Traffic", "Malicious (Attack)"],
    datasets: [{
      data: [0, 0],
      backgroundColor: ["#22c55e", "#ef4444"],
      borderWidth: 0,
      hoverOffset: 4
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { padding: 20, font: { size: 14 } }
      }
    },
    cutout: '75%' // Makes the doughnut thinner and more modern
  }
});

async function analyze() {
  // DOM Elements
  const f1 = document.getElementById("f1").value;
  const f2 = document.getElementById("f2").value;
  const f3 = document.getElementById("f3").value;
  const btn = document.getElementById("analyzeBtn");
  const resultContainer = document.getElementById("result-container");
  const resultText = document.getElementById("result");

  // Validate inputs
  if (!f1 || !f2 || !f3) {
    alert("Please enter all network traffic parameters.");
    return;
  }

  // Set Loading State
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Analyzing Flow...</span>';

  try {
    const res = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        flow_duration: f1,
        total_fwd_packets: f2,
        packet_length_mean: f3
      })
    });

    if (!res.ok) throw new Error("Server responded with an error");
    const data = await res.json();

    // Update Stats
    total++;
    document.getElementById("total").innerText = total;
    document.getElementById("confidence").innerText = data.confidence + "%";
    
    // Reveal Result container
    resultContainer.classList.remove("hidden");
    resultText.innerText = "Classification: " + data.prediction;

    // Handle Attack vs Normal logic
    if (data.prediction.includes("DDoS") || data.prediction.includes("Attack")) {
      attacks++;
      document.getElementById("attacks").innerText = attacks;
      trafficChart.data.datasets[0].data[1]++;
      resultText.style.color = "#ef4444"; // Red
      resultContainer.style.border = "1px solid rgba(239, 68, 68, 0.3)";
    } else {
      trafficChart.data.datasets[0].data[0]++;
      resultText.style.color = "#22c55e"; // Green
      resultContainer.style.border = "1px solid rgba(34, 197, 94, 0.3)";
    }

    trafficChart.update();

  } catch (error) {
    console.error("Error connecting to backend:", error);
    resultContainer.classList.remove("hidden");
    resultText.innerText = "⚠️ Error: Cannot connect to AI Server.";
    resultText.style.color = "#fbbf24"; // Warning Yellow
    resultContainer.style.border = "1px solid rgba(251, 191, 36, 0.3)";
  } finally {
    // Reset Button State
    btn.disabled = false;
    btn.innerHTML = '<span>Analyze Network Flow</span> <i class="fa-solid fa-arrow-right"></i>';
  }
}
