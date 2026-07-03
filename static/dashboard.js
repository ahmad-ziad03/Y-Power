    // Data for charts
    const yearlyData = {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        datasets: [{
            label: 'Yearly Consumption (kWh)',
            data: [600, 730, 500, 700, 470, 500, 570, 900, 637, 865, 643, 742],
            backgroundColor: 'rgba(0, 202, 100, 0.4)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
        }]
    };

    const monthlyData = {
        labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`), // Days of the month
        datasets: [{
            label: 'Daily Consumption (kWh)',
            data: [100, 95, 102, 98, 110, 105, 97, 100, 95, 192, 100, 97, 103, 90, 96, 101, 99, 104, 98, 95, 100, 97, 102, 98, 105, 99, 96, 101, 97, 100], // Example data for 30 days
            backgroundColor: 'rgba(153, 102, 255, 0.4)',
            borderColor: 'rgba(153, 102, 255, 1)',
            borderWidth: 1
        }]
    };


    const dailyData = {
        labels: Array.from({ length: 24 }, (_, i) => `${i}:00`), // إنشاء تسميات للساعات من 0:00 إلى 23:00
        datasets: [{
            label: 'Hourly Consumption (kWh)', // تسمية للرسم البياني
            data: [ // بيانات عشوائية يمكن استبدالها بالبيانات الحقيقية
                0.5, 0.6, 0.7, 0.8, 1.2, 1.5, 1.8, 2.1, 2.5, 3, 3.5, 3.8,
                4.2, 4.5, 4.8, 5.1, 5.5, 5.8, 6.2, 6.5, 6.8, 7, 7.2, 7.5
            ],
            backgroundColor: 'rgba(75, 192, 192, 0.4)', // لون خلفية الأعمدة
            borderColor: 'rgba(75, 192, 192, 1)', // لون الحدود
            borderWidth: 1
        }]
    };


    const instantaneousData = {
        labels: ['Living Room', 'Kitchen', 'Bedroom', 'Bathroom 1', 'Bathroom 2', 'Bathroom 3'],
        datasets: [{
            label: 'Instantaneous Consumption (W)',
            data: [150, 120, 80, 50, 30, 40],
            backgroundColor: 'rgba(54, 162, 235, 0.4)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
        }]
    };

    const roomConsumptionData = {
        labels: ['Living Room', 'Kitchen', 'Bedroom', 'Bathroom 1', 'Bathroom 2', 'Bathroom 3'],
        datasets: [{
            data: [35, 25, 15, 10, 7, 8],
            backgroundColor: [
                'rgba(255, 99, 132, 0.4)',
                'rgba(54, 162, 235, 0.4)',
                'rgba(255, 206, 86, 0.4)',
                'rgba(75, 192, 192, 0.4)',
                'rgba(153, 102, 255, 0.4)',
                'rgba(255, 159, 64, 0.4)'
            ],
            borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(153, 102, 255, 1)',
                'rgba(255, 159, 64, 1)'
            ],
            borderWidth: 1
        }]
    };

    const usageTrendData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: 'Energy Usage Trend',
            data: [10, 15, 20, 30, 40, 35, 50, 55, 60, 65, 70, 75],
            fill: true,
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
        }]
    };

    // Chart.js configurations
    const config = (type, data) => ({
        type,
        data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                }
            }
        }
    });

    // Initialize Charts
    window.onload = () => {
        new Chart(document.getElementById('yearlyChart'), config('bar', yearlyData));
        new Chart(document.getElementById('monthlyChart'), config('bar', monthlyData));
        new Chart(document.getElementById('dailyChart'), config('bar', dailyData));
        new Chart(document.getElementById('instantaneousChart'), config('bar', instantaneousData));
        new Chart(document.getElementById('roomConsumptionChart'), config('pie', roomConsumptionData));
        new Chart(document.getElementById('usageTrendChart'), config('radar', usageTrendData));
    }

    // Toggle Dark Mode
    function toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        document.querySelector('.sidebar').classList.toggle('dark-mode');
        document.querySelector('.main-content').classList.toggle('dark-mode');
        document.querySelectorAll('.chart-container').forEach(chart => chart.classList.toggle('dark-mode'));
        document.querySelector('footer').classList.toggle('dark-mode');
    }
      // بيانات الرسم البياني لحظي (استهلاك الكهرباء)
    const consumptionChartCtx = document.getElementById('costChart').getContext('2d');
    const consumptionChart = new Chart(consumptionChartCtx, {
        type: 'line',  // نوع الرسم البياني (خط)
        data: {
            labels: [
                '12 AM', '1 AM', '2 AM', '3 AM', '4 AM', '5 AM', '6 AM', '7 AM',
                '8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM',
                '4 PM', '5 PM', '6 PM', '7 PM', '8 PM', '9 PM', '10 PM', '11 PM'
            ],  // تسميات الوقت (كل ساعة من اليوم)
            datasets: [{
                label: 'Electricity Consumption (kWh)',  // تسمية البيانات
                data: [2.3, 2.5, 2.1, 2.0, 1.8, 1.5, 1.3, 1.6, 2.0, 2.4, 2.8, 3.0,
                       3.1, 3.2, 3.3, 3.5, 3.8, 4.0, 4.2, 4.5, 4.7, 4.8, 5.0, 4.9, 4.7],  // بيانات الاستهلاك لكل ساعة
                borderColor: 'rgba(75, 192, 192, 1)',  // لون الخط
                backgroundColor: 'rgba(75, 192, 192, 0.2)',  // لون الخلفية
                fill: true,  // تعبئة المساحة تحت الخط
                borderWidth: 2  // سماكة الخط
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false  // إخفاء الأسطورة
                },
            },
            scales: {
                y: {
                    beginAtZero: true,  // بدء المقياس من الصفر
                    title: {
                        display: true,
                        text: 'Consumption (kWh)'  // عنوان المحور العمودي
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Time of Day'  // عنوان المحور الأفقي
                    }
                }
            }
        }
    });

    // بيانات الرسم البياني الثاني (مقارنة استهلاك الأجهزة)
    const applianceChartCtx = document.getElementById('applianceChart').getContext('2d');
    const applianceChart = new Chart(applianceChartCtx, {
        type: 'bar', // نوع الرسم البياني (عمودي في هذه الحالة)
        data: {
            labels: [
                'Fridge', 'AC', 'Washing Machine', 'Oven', 'Microwave',
                'TV', 'Laptop', 'Heater', 'Vacuum Cleaner', 'Dishwasher',
                'Fan', 'Water Pump', 'Iron', 'Toaster', 'Light Bulbs',
                'Electric Kettle', 'Hair Dryer', 'Home Theater', 'Router', 'Electric Stove'
            ], // تسميات الأجهزة
            datasets: [{
                label: 'Appliance Consumption (kWh)',
                data: [
                    120, 300, 200, 180, 90,
                    60, 40, 250, 80, 170,
                    50, 100, 30, 20, 15,
                    45, 70, 55, 10, 150
                ], // قيم استهلاك الأجهزة (عشوائية أو محسوبة)
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)', 'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)', 'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)', 'rgba(255, 159, 64, 0.2)',
                    'rgba(255, 99, 132, 0.2)', 'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)', 'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)', 'rgba(255, 159, 64, 0.2)',
                    'rgba(255, 99, 132, 0.2)', 'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)', 'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)', 'rgba(255, 159, 64, 0.2)',
                    'rgba(255, 99, 132, 0.2)', 'rgba(54, 162, 235, 0.2)'
                ], // ألوان الأعمدة
                borderColor: [
                    'rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)', 'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)', 'rgba(255, 159, 64, 1)',
                    'rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)', 'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)', 'rgba(255, 159, 64, 1)',
                    'rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)', 'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)', 'rgba(255, 159, 64, 1)',
                    'rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)'
                ], // ألوان الحدود
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top', // مكان عرض وسيلة الإيضاح
                },
                tooltip: {
                    enabled: true // تفعيل التلميحات عند تمرير الماوس
                }
            },
            scales: {
                y: {
                    beginAtZero: true // يبدأ المحور العمودي من الصفر
                }
            }
        }
    });

    document.addEventListener("DOMContentLoaded", function () {
        const cards = document.querySelectorAll('.chart-container');
        const body = document.body;

        // إنشاء طبقة مظللة
        const overlay = document.createElement('div');
        overlay.classList.add('card-overlay');
        body.appendChild(overlay);

        cards.forEach(card => {
            card.addEventListener('click', function (event) {
                // التحقق من وجود الطبقة المكبرة
                if (card.classList.contains('fullscreen-card')) {
                    // تصغير الكرت عند الضغط عليه
                    card.classList.remove('fullscreen-card');
                    overlay.style.display = 'none';

                    // إزالة التعليمات
                    const instructions = card.querySelector('.fullscreen-instructions');
                    if (instructions) {
                        instructions.remove();
                    }
                } else {
                    // تكبير الكرت
                    card.classList.add('fullscreen-card');
                    overlay.style.display = 'block';

                    // إضافة تعليمات إرشادية إذا لم تكن موجودة
                    if (!card.querySelector('.fullscreen-instructions')) {
                        const instructions = document.createElement('div');
                        instructions.classList.add('fullscreen-instructions');
                        instructions.textContent = "اضغط مرة أخرى على الكرت أو خارج الكرت للعودة إلى الوضع الطبيعي.";
                        card.appendChild(instructions);
                    }
                }
                event.stopPropagation(); // منع انتقال الضغط لعناصر أخرى
            });
        });

        // عند الضغط على الطبقة المظللة، يتم تصغير الكرت
        overlay.addEventListener('click', function () {
            const fullscreenCard = document.querySelector('.fullscreen-card');
            if (fullscreenCard) {
                fullscreenCard.classList.remove('fullscreen-card');
                overlay.style.display = 'none';

                // إزالة التعليمات
                const instructions = fullscreenCard.querySelector('.fullscreen-instructions');
                if (instructions) {
                    instructions.remove();
                }
            }
        });
    });
