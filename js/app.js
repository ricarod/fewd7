// ===================================
// Alert Functionality
// ===================================
const alertBanner = document.getElementById("alert");
const alertClose = document.querySelector(".alert-close");

alertClose.addEventListener("click", () => {
  alertBanner.style.display = "none";
});

// ===================================
// Traffic Chart Navigation
// ===================================
const trafficNavLinks = document.querySelectorAll(".traffic-nav-link");

trafficNavLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    // Remove active class from all links
    trafficNavLinks.forEach((l) => l.classList.remove("active"));
    // Add active class to clicked link
    e.target.classList.add("active");

    // Update chart data based on selection
    const timeframe = e.target.textContent;
    updateTrafficChart(timeframe);
  });
});

// ===================================
// Chart.js Configuration
// ===================================

// Traffic Line Chart Data
const trafficData = {
  hourly: {
    labels: [
      "16-22",
      "23-29",
      "30-5",
      "6-12",
      "13-19",
      "20-26",
      "27-3",
      "4-10",
      "11-17",
      "18-24",
      "25-31",
    ],
    data: [750, 1250, 1000, 2000, 1500, 1750, 1250, 1850, 2250, 1500, 2500],
  },
  daily: {
    labels: [
      "16-22",
      "23-29",
      "30-5",
      "6-12",
      "13-19",
      "20-26",
      "27-3",
      "4-10",
      "11-17",
      "18-24",
      "25-31",
    ],
    data: [750, 1250, 1000, 2000, 1500, 1750, 1250, 1850, 2250, 1500, 2500],
  },
  weekly: {
    labels: [
      "Week 1",
      "Week 2",
      "Week 3",
      "Week 4",
      "Week 5",
      "Week 6",
      "Week 7",
      "Week 8",
    ],
    data: [500, 1000, 750, 1250, 1750, 1500, 1000, 1500],
  },
  monthly: {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    data: [
      1200, 1800, 1500, 2200, 1900, 2100, 1700, 2300, 2000, 2400, 2200, 2500,
    ],
  },
};

// Traffic Line Chart
const trafficCanvas = document.getElementById("traffic-chart");
const trafficChart = new Chart(trafficCanvas, {
  type: "line",
  data: {
    labels: trafficData.daily.labels,
    datasets: [
      {
        data: trafficData.daily.data,
        backgroundColor: "rgba(116, 119, 191, 0.3)",
        fill: true,
        borderColor: "rgb(116, 119, 191)",
        borderWidth: 1,
        pointBackgroundColor: "#fff",
        pointBorderColor: "rgb(116, 119, 191)",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.4,
      },
    ],
  },
  options: {
    aspectRatio: 2.5,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 500,
          color: "#999",
        },
        grid: {
          color: "#e0e0e0",
        },
      },
      x: {
        ticks: {
          color: "#999",
        },
        grid: {
          color: "#e0e0e0",
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
    maintainAspectRatio: false,
  },
});

// Update Traffic Chart Function
function updateTrafficChart(timeframe) {
  const data = trafficData[timeframe.toLowerCase()];
  trafficChart.data.labels = data.labels;
  trafficChart.data.datasets[0].data = data.data;
  trafficChart.update();
}

// Daily Traffic Bar Chart
const dailyCanvas = document.getElementById("daily-chart");
const dailyChart = new Chart(dailyCanvas, {
  type: "bar",
  data: {
    labels: ["S", "M", "T", "W", "T", "F", "S"],
    datasets: [
      {
        data: [75, 115, 175, 125, 225, 200, 100],
        backgroundColor: "#7477bf",
        borderWidth: 0,
      },
    ],
  },
  options: {
    aspectRatio: 1.5,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 50,
          color: "#999",
        },
        grid: {
          color: "#e0e0e0",
        },
      },
      x: {
        ticks: {
          color: "#999",
        },
        grid: {
          display: false,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
    maintainAspectRatio: false,
  },
});

// Mobile Users Doughnut Chart
const mobileCanvas = document.getElementById("mobile-chart");
const mobileChart = new Chart(mobileCanvas, {
  type: "doughnut",
  data: {
    labels: ["Desktop", "Tablet", "Phones"],
    datasets: [
      {
        data: [62, 23, 15],
        backgroundColor: ["#7477bf", "#78cf82", "#51b6c8"],
        borderWidth: 0,
      },
    ],
  },
  options: {
    aspectRatio: 1.5,
    plugins: {
      legend: {
        position: "right",
        labels: {
          boxWidth: 15,
          padding: 15,
          font: {
            size: 12,
          },
          color: "#666",
        },
      },
    },
    maintainAspectRatio: false,
  },
});

// ===================================
// Message User Functionality
// ===================================
const userField = document.getElementById("userField");
const messageField = document.getElementById("messageField");
const sendButton = document.getElementById("send");

sendButton.addEventListener("click", (e) => {
  e.preventDefault();

  // Validate form fields
  if (userField.value === "" || messageField.value === "") {
    alert("Please fill out both fields before sending.");
  } else {
    alert(`Message successfully sent to: ${userField.value}`);
    // Clear form fields
    userField.value = "";
    messageField.value = "";
  }
});
