Paste this entire code inside your `js/charts.js` file and replace everything already inside it.

```javascript
// ===============================
// CLOUDAI ANALYTICS CHARTS
// ===============================



// --------------------------------
// MONTHLY COST TREND CHART
// --------------------------------

const costChartCanvas = document.getElementById("costChart");

if (costChartCanvas) {

  new Chart(costChartCanvas, {

    type: "line",

    data: {

      labels: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul"
      ],

      datasets: [

        {

          label: "Cloud Spending",

          data: [
            12000,
            18500,
            15000,
            22000,
            19000,
            24500,
            21000
          ],

          borderColor: "#5eead4",

          backgroundColor: "rgba(94,234,212,0.15)",

          fill: true,

          tension: 0.4,

          borderWidth: 3,

          pointBackgroundColor: "#5eead4",

          pointRadius: 5

        }

      ]

    },

    options: {

      responsive: true,

      maintainAspectRatio: false,

      plugins: {

        legend: {

          labels: {

            color: "#ffffff",

            font: {
              size: 14
            }

          }

        }

      },

      scales: {

        x: {

          ticks: {
            color: "#cbd5e1"
          },

          grid: {
            color: "rgba(255,255,255,0.05)"
          }

        },

        y: {

          ticks: {
            color: "#cbd5e1"
          },

          grid: {
            color: "rgba(255,255,255,0.05)"
          }

        }

      }

    }

  });

}



// --------------------------------
// RESOURCE USAGE CHART
// --------------------------------

const usageChartCanvas = document.getElementById("usageChart");

if (usageChartCanvas) {

  new Chart(usageChartCanvas, {

    type: "doughnut",

    data: {

      labels: [
        "Compute",
        "Storage",
        "Database",
        "Networking"
      ],

      datasets: [

        {

          data: [
            40,
            25,
            20,
            15
          ],

          backgroundColor: [

            "#5eead4",
            "#8b5cf6",
            "#38bdf8",
            "#f59e0b"

          ],

          borderWidth: 0

        }

      ]

    },

    options: {

      responsive: true,

      maintainAspectRatio: false,

      plugins: {

        legend: {

          position: "bottom",

          labels: {

            color: "#ffffff",

            padding: 20,

            font: {
              size: 13
            }

          }

        }

      },

      cutout: "70%"

    }

  });

}



// --------------------------------
// DASHBOARD COST CHART
// --------------------------------

const dashboardCostCanvas = document.getElementById("dashboardCostChart");

if (dashboardCostCanvas) {

  new Chart(dashboardCostCanvas, {

    type: "bar",

    data: {

      labels: [
        "AWS",
        "Azure",
        "GCP",
        "Storage",
        "Networking"
      ],

      datasets: [

        {

          label: "Monthly Cost",

          data: [
            12000,
            9000,
            7000,
            5000,
            3000
          ],

          backgroundColor: [

            "#5eead4",
            "#8b5cf6",
            "#38bdf8",
            "#f59e0b",
            "#22c55e"

          ],

          borderRadius: 12

        }

      ]

    },

    options: {

      responsive: true,

      maintainAspectRatio: false,

      plugins: {

        legend: {

          labels: {
            color: "#ffffff"
          }

        }

      },

      scales: {

        x: {

          ticks: {
            color: "#cbd5e1"
          },

          grid: {
            display: false
          }

        },

        y: {

          ticks: {
            color: "#cbd5e1"
          },

          grid: {
            color: "rgba(255,255,255,0.05)"
          }

        }

      }

    }

  });

}



// --------------------------------
// DASHBOARD RESOURCE CHART
// --------------------------------

const dashboardUsageCanvas = document.getElementById("dashboardUsageChart");

if (dashboardUsageCanvas) {

  new Chart(dashboardUsageCanvas, {

    type: "polarArea",

    data: {

      labels: [
        "CPU",
        "RAM",
        "Storage",
        "Bandwidth"
      ],

      datasets: [

        {

          data: [
            85,
            70,
            60,
            90
          ],

          backgroundColor: [

            "rgba(94,234,212,0.7)",
            "rgba(139,92,246,0.7)",
            "rgba(56,189,248,0.7)",
            "rgba(245,158,11,0.7)"

          ]

        }

      ]

    },

    options: {

      responsive: true,

      maintainAspectRatio: false,

      plugins: {

        legend: {

          position: "bottom",

          labels: {

            color: "#ffffff",

            padding: 18

          }

        }

      },

      scales: {

        r: {

          ticks: {
            color: "#ffffff"
          },

          grid: {
            color: "rgba(255,255,255,0.08)"
          }

        }

      }

    }

  });

}
```
