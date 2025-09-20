// Simpan undi dalam localStorage (sementara)
let votes = JSON.parse(localStorage.getItem("votes")) || {
  Ali: 0,
  Siti: 0,
  Hafiz: 0
};

const form = document.getElementById("voteForm");
const namaPengundi = document.getElementById("namaPengundi");
const pilihCalon = document.getElementById("pilihCalon");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const pengundi = namaPengundi.value.trim();
  const calon = pilihCalon.value;

  if (!pengundi || !calon) return alert("Isi semua maklumat!");

  if (localStorage.getItem("voter_" + pengundi)) {
    alert("Anda sudah mengundi!");
    return;
  }

  votes[calon]++;
  localStorage.setItem("votes", JSON.stringify(votes));
  localStorage.setItem("voter_" + pengundi, calon);
  alert("Undi berjaya untuk " + calon + "!");
  updateChart();
  form.reset();
});

// Chart.js
const ctx = document.getElementById("resultChart").getContext("2d");
const chart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: Object.keys(votes),
    datasets: [{
      label: "Jumlah Undi",
      data: Object.values(votes),
      backgroundColor: ["#ff6384", "#36a2eb", "#ffce56"],
      borderRadius: 8
    }]
  },
  options: {
    scales: {
      y: { beginAtZero: true, ticks: { precision: 0 } }
    }
  }
});

function updateChart() {
  chart.data.datasets[0].data = Object.values(votes);
  chart.update();
}
