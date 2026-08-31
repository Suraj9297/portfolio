/* ==========================================================
   VisionAttend - Analytics & Visualization Engine (Light Mode)
   ========================================================== */

class AnalyticsEngine {
  constructor() {
    this.charts = {};
  }

  initCharts() {
    if (typeof Chart === 'undefined') return;

    // Apply global Chart.js clean light theme defaults
    Chart.defaults.color = '#64748B';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.borderColor = '#F1F5F9';

    this.renderDailyTrendChart();
    this.renderWeeklyBarChart();
    this.renderMonthlyDoughnutChart();
    this.renderSubjectComparisonChart();
  }

  renderDailyTrendChart() {
    const ctx = document.getElementById('dailyTrendChart');
    if (!ctx) return;

    const labels = ['Mon 18', 'Tue 19', 'Wed 20', 'Thu 21', 'Fri 22', 'Mon 25', 'Tue 26', 'Wed 27', 'Thu 28', 'Today'];
    const dataPoints = [82, 85, 78, 88, 92, 84, 80, 89, 83, 80];

    this.charts.dailyTrend = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Attendance Rate (%)',
          data: dataPoints,
          borderColor: '#4F46E5',
          backgroundColor: 'rgba(79, 70, 229, 0.08)',
          borderWidth: 2.5,
          fill: true,
          tension: 0.35,
          pointBackgroundColor: '#4F46E5',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0F172A',
            titleColor: '#F8FAFC',
            bodyColor: '#A5B4FC',
            borderColor: '#334155',
            borderWidth: 1,
            padding: 10,
            displayColors: false,
            callbacks: {
              label: (item) => ` Attendance: ${item.raw}%`
            }
          }
        },
        scales: {
          y: {
            min: 50,
            max: 100,
            grid: { color: '#F1F5F9' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
  }

  renderWeeklyBarChart() {
    const ctx = document.getElementById('weeklyBarChart');
    if (!ctx) return;

    this.charts.weeklyBar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
        datasets: [
          {
            label: 'Present Students',
            data: [52, 55, 48, 54, 50, 48],
            backgroundColor: '#16A34A',
            borderRadius: 6
          },
          {
            label: 'Absent Students',
            data: [8, 5, 12, 6, 10, 12],
            backgroundColor: '#F87171',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { boxWidth: 12, padding: 15, color: '#475569' }
          }
        },
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: { stacked: true, grid: { color: '#F1F5F9' } }
        }
      }
    });
  }

  renderMonthlyDoughnutChart() {
    const ctx = document.getElementById('monthlyDoughnutChart');
    if (!ctx) return;

    this.charts.monthlyDoughnut = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['On-Time (Present)', 'Late Arrival', 'Absent'],
        datasets: [{
          data: [78, 12, 10],
          backgroundColor: ['#16A34A', '#F59E0B', '#EF4444'],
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
            labels: { padding: 20, boxWidth: 12, color: '#475569' }
          }
        },
        cutout: '72%'
      }
    });
  }

  renderSubjectComparisonChart() {
    const ctx = document.getElementById('subjectComparisonChart');
    if (!ctx) return;

    this.charts.subjectComparison = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['DSA (CS301)', 'CV (AI402)', 'OS (CS304)', 'CN (CS306)'],
        datasets: [{
          label: 'Average Attendance Rate (%)',
          data: [80, 91, 76, 84],
          backgroundColor: ['#4F46E5', '#7C3AED', '#0284C7', '#10B981'],
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: { min: 0, max: 100, grid: { color: '#F1F5F9' } },
          x: { grid: { display: false } }
        }
      }
    });
  }
}

window.analyticsEngine = new AnalyticsEngine();
