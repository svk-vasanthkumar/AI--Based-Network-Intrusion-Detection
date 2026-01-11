let total = 0;
let attacks = 0;

const ctx = document.getElementById("trafficChart");

const trafficChart = new Chart(ctx, {
  type: "doughnut",
  data: {
    labels: ["Normal", "Attack"],
    datasets: [{
      data: [0, 0],
      backgroundColor: ["#22c55e", "#ef4444"]
    }]
  }
});

function analyze() {
  fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      flow_duration: f1.value,
      total_fwd_packets: f2.value,
      packet_length_mean: f3.value
    })
  })
  .then(res => res.json())
  .then(data => {
    total++;
    document.getElementById("total").innerText = total;
    document.getElementById("confidence").innerText = data.confidence + "%";
    document.getElementById("result").innerText = data.prediction;

    if (data.prediction.includes("DDoS")) {
      attacks++;
      trafficChart.data.datasets[0].data[1]++;
      result.style.color = "#ef4444";
    } else {
      trafficChart.data.datasets[0].data[0]++;
      result.style.color = "#22c55e";
    }

    document.getElementById("attacks").innerText = attacks;
    trafficChart.update();
  });
}
