// --- 1. Radar Chart Logic ---
const ctx = document.getElementById('privacyRadar').getContext('2d');

// Data Definitions
const dataTransparent = [20, 90, 20, 90, 30]; // Safety, Auditability, Privacy, Fairness, Freedom
const dataPrivate = [90, 70, 90, 85, 80];     // Balanced approach (ZK)

// Chart Config
const privacyChart = new Chart(ctx, {
    type: 'radar',
    data: {
        labels: [
            'Keamanan Pribadi',
            'Kemudahan Audit',
            'Kerahasiaan Data',
            'Keadilan Ekonomi',
            'Kebebasan Sensor'
        ],
        datasets: [{
            label: 'Sistem Transparan (Cth: ETH)',
            data: dataTransparent,
            fill: true,
            backgroundColor: 'rgba(239, 68, 68, 0.2)', // Red tint
            borderColor: 'rgb(239, 68, 68)',
            pointBackgroundColor: 'rgb(239, 68, 68)',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgb(239, 68, 68)'
        }]
    },
    options: {
        maintainAspectRatio: false,
        responsive: true,
        elements: {
            line: { borderWidth: 3 }
        },
        scales: {
            r: {
                angleLines: { color: '#e5e7eb' },
                grid: { color: '#e5e7eb' },
                pointLabels: {
                    font: { size: 11, family: 'Inter' },
                    color: '#44403c'
                },
                suggestedMin: 0,
                suggestedMax: 100,
                ticks: { display: false } // Hide numbers for cleaner conceptual look
            }
        },
        plugins: {
            tooltip: {
                backgroundColor: 'rgba(28, 25, 23, 0.9)',
                titleFont: { family: 'Merriweather' },
                bodyFont: { family: 'Inter' },
                padding: 10,
                callbacks: {
                    label: function (context) {
                        return context.dataset.label + ': ' + context.raw + '%';
                    }
                }
            },
            legend: {
                labels: { font: { family: 'Inter' }, color: '#44403c' }
            }
        }
    }
});

// Function to update chart and narrative based on selection
function updateChart(mode) {
    const btnTrans = document.getElementById('btn-trans');
    const btnPriv = document.getElementById('btn-priv');
    const desc = document.getElementById('chart-desc');
    const riskOutput = document.getElementById('risk-output');

    if (mode === 'transparent') {
        // Update Chart Data
        privacyChart.data.datasets[0].data = dataTransparent;
        privacyChart.data.datasets[0].label = 'Sistem Transparan';
        privacyChart.data.datasets[0].backgroundColor = 'rgba(239, 68, 68, 0.2)';
        privacyChart.data.datasets[0].borderColor = 'rgb(239, 68, 68)';
        privacyChart.data.datasets[0].pointBackgroundColor = 'rgb(239, 68, 68)';

        // Update UI Styles
        btnTrans.classList.add('bg-teal-100', 'text-teal-800', 'ring-2', 'ring-teal-500', 'border-teal-200');
        btnTrans.classList.remove('bg-white', 'text-stone-600', 'hover:bg-stone-50');
        btnPriv.classList.remove('bg-teal-100', 'text-teal-800', 'ring-2', 'ring-teal-500', 'border-teal-200');
        btnPriv.classList.add('bg-white', 'text-stone-600', 'hover:bg-stone-50');

        // Update Text
        desc.innerHTML = `<span class="font-bold text-teal-700">Model Transparansi Total:</span> Sangat mudah diaudit, tetapi nilai <span class="text-red-600">Keamanan Pribadi</span> rendah. Orang jahat bisa melihat saldo Anda (target perampokan) dan bot bisa mendahului transaksi Anda (MEV).`;
        riskOutput.innerHTML = `⚠ PERINGATAN: Barista melihat saldo Anda: 150 ETH ($400,000).<br>⚠ PERINGATAN: Penguntit melacak lokasi Anda.`;
        riskOutput.className = "text-red-600 font-bold mt-1 block transition-opacity duration-500";

    } else {
        // Update Chart Data
        privacyChart.data.datasets[0].data = dataPrivate;
        privacyChart.data.datasets[0].label = 'Sistem Privasi Terprogram';
        privacyChart.data.datasets[0].backgroundColor = 'rgba(13, 148, 136, 0.2)'; // Teal tint
        privacyChart.data.datasets[0].borderColor = 'rgb(13, 148, 136)';
        privacyChart.data.datasets[0].pointBackgroundColor = 'rgb(13, 148, 136)';

        // Update UI Styles
        btnPriv.classList.add('bg-teal-100', 'text-teal-800', 'ring-2', 'ring-teal-500', 'border-teal-200');
        btnPriv.classList.remove('bg-white', 'text-stone-600', 'hover:bg-stone-50');
        btnTrans.classList.remove('bg-teal-100', 'text-teal-800', 'ring-2', 'ring-teal-500', 'border-teal-200');
        btnTrans.classList.add('bg-white', 'text-stone-600', 'hover:bg-stone-50');

        // Update Text
        desc.innerHTML = `<span class="font-bold text-teal-700">Model Privasi Terprogram (Accountable Privacy):</span> Menyeimbangkan segalanya. Keamanan pribadi tinggi karena saldo tersembunyi. <span class="text-teal-600">Auditability</span> tetap ada melalui "Viewing Key" untuk pihak berwenang, bukan publik.`;
        riskOutput.innerHTML = `✓ Transaksi Valid.<br>✓ Saldo & Identitas Terenkripsi.<br>✓ Bukti pembayaran tersimpan.`;
        riskOutput.className = "text-teal-600 font-bold mt-1 block transition-opacity duration-500";
    }
    privacyChart.update();
}

// --- 2. ZKP Simulator Logic ---
function generateProof() {
    const ageInput = document.getElementById('zk-age-input').value;
    const resultBox = document.getElementById('zk-result-box');
    const icon = document.getElementById('zk-status-icon');
    const text = document.getElementById('zk-status-text');

    // Reset animation state
    resultBox.classList.remove('bg-green-900', 'bg-red-900', 'bg-stone-800');
    resultBox.classList.add('bg-stone-700'); // Processing state
    icon.innerHTML = '⚙️';
    text.innerHTML = 'Memproses Sirkuit ZK...';
    text.classList.add('animate-pulse');

    setTimeout(() => {
        text.classList.remove('animate-pulse');
        resultBox.classList.remove('bg-stone-700');

        if (ageInput >= 18) {
            // Success Case
            resultBox.classList.add('bg-green-900', 'border-green-700');
            icon.innerHTML = '✅';
            text.innerHTML = `<span class="font-bold text-green-400">VERIFIED: TRUE</span><br>Syarat: Usia > 17<br><span class="text-xs opacity-75">(Tanpa mengungkap angka "${ageInput}")</span>`;
        } else {
            // Fail Case
            resultBox.classList.add('bg-red-900', 'border-red-700');
            icon.innerHTML = '❌';
            text.innerHTML = `<span class="font-bold text-red-400">VERIFIED: FALSE</span><br>Syarat: Usia > 17<br><span class="text-xs opacity-75">(Bukti ditolak)</span>`;
        }
    }, 1200); // 1.2s simulated delay
}

// --- 3. Mobile Menu Logic ---
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

if (btn && menu) {
    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });
}
