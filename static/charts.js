// الدالة لتحميل البيانات من API وعرض الرسوم البيانية
async function fetchDataAndRenderCharts() {
    // استرجاع البيانات السنوية عبر API
    const yearlyResponse = await fetch('/yearly_consumption');
    const yearlyData = await yearlyResponse.json();

    // تجهيز البيانات للعرض في المخطط
    const rooms = yearlyData.map(data => data.room_name);
    const consumptionValues = yearlyData.map(data => data.consumption);
    const years = yearlyData.map(data => data.year);

    // الرسم البياني السنوي
    new Chart(document.getElementById('yearlyChart'), {
        type: 'bar', // نوع الرسم البياني (شريطي)
        data: {
            labels: rooms,
            datasets: [{
                label: 'Yearly Consumption',
                data: consumptionValues,
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    // استرجاع البيانات الشهرية عبر API
    const monthlyResponse = await fetch('/monthly_consumption');
    const monthlyData = await monthlyResponse.json();

    // تجهيز البيانات للعرض في المخطط
    const months = monthlyData.map(data => `${data.month}-${data.year}`);
    const monthlyConsumptionValues = monthlyData.map(data => data.consumption);

    // الرسم البياني الشهري
    new Chart(document.getElementById('monthlyChart'), {
        type: 'line', // نوع الرسم البياني (خطّي)
        data: {
            labels: months,
            datasets: [{
                label: 'Monthly Consumption',
                data: monthlyConsumptionValues,
                fill: false,
                borderColor: 'rgba(75, 192, 192, 1)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    // استرجاع البيانات اليومية عبر API
    const dailyResponse = await fetch('/daily_consumption');
    const dailyData = await dailyResponse.json();

    // تجهيز البيانات للعرض في المخطط
    const days = dailyData.map(data => data.date);
    const dailyConsumptionValues = dailyData.map(data => data.consumption);

    // الرسم البياني اليومي
    new Chart(document.getElementById('dailyChart'), {
        type: 'bar', // نوع الرسم البياني (شريطي)
        data: {
            labels: days,
            datasets: [{
                label: 'Daily Consumption',
                data: dailyConsumptionValues,
                backgroundColor: 'rgba(255, 159, 64, 0.2)',
                borderColor: 'rgba(255, 159, 64, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    // استرجاع البيانات اللحظية عبر API
    const instantaneousResponse = await fetch('/instantaneous_consumption');
    const instantaneousData = await instantaneousResponse.json();

    // تجهيز البيانات للعرض في المخطط
    const timestamps = instantaneousData.map(data => data.timestamp);
    const instantaneousConsumptionValues = instantaneousData.map(data => data.consumption);

    // الرسم البياني اللحظي
    new Chart(document.getElementById('instantaneousChart'), {
        type: 'line', // نوع الرسم البياني (خطّي)
        data: {
            labels: timestamps,
            datasets: [{
                label: 'Instantaneous Consumption',
                data: instantaneousConsumptionValues,
                fill: false,
                borderColor: 'rgba(153, 102, 255, 1)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });

    // استرجاع البيانات لاستهلاك المنزل عبر API
    const homeResponse = await fetch('/home_consumption');
    const homeData = await homeResponse.json();

    // تجهيز البيانات للعرض في المخطط
    const timestampsHome = homeData.map(data => data.timestamp);
    const totalHomeConsumptionValues = homeData.map(data => data.total_consumption);

    // الرسم البياني لاستهلاك المنزل
    new Chart(document.getElementById('homeChart'), {
        type: 'line', // نوع الرسم البياني (خطّي)
        data: {
            labels: timestampsHome,
            datasets: [{
                label: 'Home Total Consumption',
                data: totalHomeConsumptionValues,
                fill: false,
                borderColor: 'rgba(255, 99, 132, 1)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

// تشغيل الدالة لتحميل البيانات وعرض الرسوم البيانية
fetchDataAndRenderCharts();
</script>

</body>
</html>
