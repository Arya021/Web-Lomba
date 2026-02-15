// Global state
let currentAnalysis = null;
let riskChart = null;
let economicChart = null;
let currentUnit = 'juta'; // Default unit
let tooltipElement = null;

// Unit Converter
function setUnit(unit) {
    currentUnit = unit;
    
    // Update button styles
    document.getElementById('unitJuta').className = unit === 'juta' ? 
        'px-4 py-2 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition' :
        'px-4 py-2 bg-slate-700 text-amber-300 rounded-lg font-medium hover:bg-slate-600 transition';
    
    document.getElementById('unitMiliar').className = unit === 'miliar' ? 
        'px-4 py-2 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition' :
        'px-4 py-2 bg-slate-700 text-amber-300 rounded-lg font-medium hover:bg-slate-600 transition';
    
    // Update all unit labels
    const unitLabels = {
        'propertyUnit': unit === 'juta' ? '(Juta Rp)' : '(Miliar Rp)',
        'infraUnit': unit === 'juta' ? '(Juta Rp)' : '(Miliar Rp)',
        'opCostUnit': unit === 'juta' ? '(Juta Rp/tahun)' : '(Miliar Rp/tahun)',
        'reclamationUnit': unit === 'juta' ? '(Juta Rp)' : '(Miliar Rp)',
        'benefitUnit': unit === 'juta' ? '(Juta Rp/tahun)' : '(Miliar Rp/tahun)'
    };
    
    for (const [id, label] of Object.entries(unitLabels)) {
        const element = document.getElementById(id);
        if (element) element.textContent = label;
    }
    
    // Convert values
    const fieldsToConvert = ['propertyValue', 'infraValue', 'operationalCost', 'reclamationCost', 'economicBenefit'];
    
    fieldsToConvert.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && field.value) {
            let value = parseFloat(field.value);
            if (unit === 'miliar') {
                // Convert from Juta to Miliar
                field.value = (value / 1000).toFixed(2);
            } else {
                // Convert from Miliar to Juta
                field.value = Math.round(value * 1000);
            }
        }
    });
}

// Tooltip System
function initializeTooltips() {
    // Create tooltip element
    if (!tooltipElement) {
        tooltipElement = document.createElement('div');
        tooltipElement.className = 'tooltip-box';
        document.body.appendChild(tooltipElement);
    }
    
    // Add event listeners to all tooltip triggers
    document.querySelectorAll('.tooltip-trigger').forEach(trigger => {
        trigger.addEventListener('mouseenter', showTooltip);
        trigger.addEventListener('mouseleave', hideTooltip);
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            showTooltip.call(trigger, e);
        });
    });
}

function showTooltip(e) {
    const tooltipText = this.getAttribute('data-tooltip');
    if (!tooltipText || !tooltipElement) return;
    
    tooltipElement.textContent = tooltipText;
    tooltipElement.classList.add('show');
    
    // Position tooltip
    const rect = this.getBoundingClientRect();
    const tooltipRect = tooltipElement.getBoundingClientRect();
    
    let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
    let top = rect.top - tooltipRect.height - 10;
    
    // Adjust if tooltip goes off screen
    if (left < 10) left = 10;
    if (left + tooltipRect.width > window.innerWidth - 10) {
        left = window.innerWidth - tooltipRect.width - 10;
    }
    if (top < 10) {
        top = rect.bottom + 10;
    }
    
    tooltipElement.style.left = left + 'px';
    tooltipElement.style.top = top + 'px';
}

function hideTooltip() {
    if (tooltipElement) {
        tooltipElement.classList.remove('show');
    }
}

// Page Navigation
function showAssessmentPage() {
    document.getElementById('landingPage').classList.add('hidden');
    document.getElementById('assessmentPage').classList.remove('hidden');
    window.scrollTo(0, 0);
}

function backToLanding() {
    document.getElementById('landingPage').classList.remove('hidden');
    document.getElementById('assessmentPage').classList.add('hidden');
    window.scrollTo(0, 0);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function scrollToDataGrid() {
    scrollToSection('dataGridSection');
}

function showAboutModal() {
    const modal = createModal(
        'Tentang EcoRisk Platform',
        `
        <div class="space-y-4 text-amber-200/90">
            <p>EcoRisk Assessment Platform adalah sistem analisis risiko ekologi terintegrasi yang mengintegrasikan data dari 6 kementerian/lembaga nasional untuk memberikan penilaian komprehensif terhadap proyek pembangunan.</p>
            
            <div class="bg-slate-900/50 p-4 rounded-lg border border-amber-700/20">
                <h4 class="text-amber-400 font-bold mb-3">🎯 Misi Kami</h4>
                <p>Mendukung pembangunan berkelanjutan melalui analisis risiko berbasis data dan sains untuk melindungi lingkungan dan masyarakat.</p>
            </div>
            
            <div class="grid grid-cols-2 gap-4 mt-4">
                <div class="bg-slate-900/50 p-4 rounded-lg border border-amber-700/20">
                    <div class="text-3xl font-bold text-green-400 mb-1">87%</div>
                    <div class="text-sm text-amber-200/70">Akurasi Prediksi</div>
                </div>
                <div class="bg-slate-900/50 p-4 rounded-lg border border-amber-700/20">
                    <div class="text-3xl font-bold text-blue-400 mb-1">500+</div>
                    <div class="text-sm text-amber-200/70">Proyek Dianalisis</div>
                </div>
            </div>
            
            <div class="bg-gradient-to-r from-amber-900/20 to-transparent border-l-4 border-amber-500 p-4 rounded-r-lg mt-4">
                <p class="text-sm"><strong>Teknologi:</strong> Menggunakan machine learning, GIS analysis, dan big data integration untuk hasil yang akurat dan actionable.</p>
            </div>
        </div>
        `
    );
}

function showContactModal() {
    const modal = createModal(
        'Hubungi Kami',
        `
        <div class="space-y-4 text-amber-200/90">
            <p>Untuk informasi lebih lanjut, konsultasi, atau dukungan teknis, hubungi tim kami:</p>
            
            <div class="space-y-3">
                <div class="bg-slate-900/50 p-4 rounded-lg border border-amber-700/20 flex items-center gap-4">
                    <div class="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center border border-blue-500/30">
                        <i class="fas fa-envelope text-blue-400 text-xl"></i>
                    </div>
                    <div>
                        <div class="text-amber-300 font-medium">Email</div>
                        <div class="text-amber-200/70">support@ecorisk.id</div>
                    </div>
                </div>
                
                <div class="bg-slate-900/50 p-4 rounded-lg border border-amber-700/20 flex items-center gap-4">
                    <div class="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center border border-green-500/30">
                        <i class="fas fa-phone text-green-400 text-xl"></i>
                    </div>
                    <div>
                        <div class="text-amber-300 font-medium">Telepon</div>
                        <div class="text-amber-200/70">+62 21 1234 5678</div>
                    </div>
                </div>
                
                <div class="bg-slate-900/50 p-4 rounded-lg border border-amber-700/20 flex items-center gap-4">
                    <div class="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center border border-purple-500/30">
                        <i class="fas fa-map-marker-alt text-purple-400 text-xl"></i>
                    </div>
                    <div>
                        <div class="text-amber-300 font-medium">Alamat</div>
                        <div class="text-amber-200/70">Jakarta, Indonesia</div>
                    </div>
                </div>
            </div>
            
            <div class="bg-gradient-to-r from-amber-900/20 to-transparent border-l-4 border-amber-500 p-4 rounded-r-lg mt-6">
                <p class="text-sm"><strong>Jam Operasional:</strong> Senin - Jumat, 08:00 - 17:00 WIB</p>
            </div>
        </div>
        `
    );
}

function createModal(title, content) {
    const modalHTML = `
        <div class="fixed inset-0 modal-backdrop z-50 flex items-center justify-center p-4" onclick="closeCurrentModal(event)">
            <div class="bg-gradient-to-br from-slate-800 to-slate-900 border border-amber-700/30 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
                <div class="sticky top-0 bg-slate-900/95 backdrop-blur-lg border-b border-amber-700/30 p-6 flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-amber-400 flex items-center gap-3">
                        ${title}
                    </h3>
                    <button onclick="closeCurrentModal()" class="text-amber-400 hover:text-amber-300 text-2xl">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="p-8">
                    ${content}
                </div>
            </div>
        </div>
    `;
    
    const modalDiv = document.createElement('div');
    modalDiv.id = 'currentModal';
    modalDiv.innerHTML = modalHTML;
    document.body.appendChild(modalDiv);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    return modalDiv;
}

function closeCurrentModal(event) {
    if (event && event.target !== event.currentTarget) return;
    
    const modal = document.getElementById('currentModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

// Form Submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('assessmentForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            calculateRisk();
        });
    }
});

// Main Risk Calculation Function
function calculateRisk() {
    // Get all input values
    const data = {
        projectName: document.getElementById('projectName').value,
        projectLocation: document.getElementById('projectLocation').value,
        projectType: document.getElementById('projectType').value,
        population: parseFloat(document.getElementById('population').value),
        landArea: parseFloat(document.getElementById('landArea').value),
        propertyValue: parseFloat(document.getElementById('propertyValue').value),
        infraValue: parseFloat(document.getElementById('infraValue').value),
        disasterFreq: parseFloat(document.getElementById('disasterFreq').value),
        deforestationImpact: parseFloat(document.getElementById('deforestationImpact').value),
        vulnerability: parseFloat(document.getElementById('vulnerability').value),
        production: parseFloat(document.getElementById('production').value),
        price: parseFloat(document.getElementById('price').value),
        operationalCost: parseFloat(document.getElementById('operationalCost').value),
        emissions: parseFloat(document.getElementById('emissions').value),
        landDegradation: parseFloat(document.getElementById('landDegradation').value),
        carbonPrice: parseFloat(document.getElementById('carbonPrice').value),
        reclamationCost: parseFloat(document.getElementById('reclamationCost').value),
        economicBenefit: parseFloat(document.getElementById('economicBenefit').value),
        unit: currentUnit
    };

    // Convert to Miliar if needed for calculation consistency
    if (currentUnit === 'juta') {
        data.propertyValue = data.propertyValue / 1000;
        data.infraValue = data.infraValue / 1000;
        data.operationalCost = data.operationalCost / 1000;
        data.reclamationCost = data.reclamationCost / 1000;
        data.economicBenefit = data.economicBenefit / 1000;
    }

    // Perform calculations
    const results = performCalculations(data);
    
    // Store results
    currentAnalysis = { data, results };
    
    // Display results
    displayResults(results);
    
    // Show results section
    document.getElementById('resultsSection').classList.remove('hidden');
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
}

// Comprehensive Calculation Function
function performCalculations(data) {
    // Risk Analysis
    const baseProbability = data.disasterFreq / 20;
    const adjustedProbability = baseProbability * (1 + data.deforestationImpact / 100);
    const totalExposure = (data.propertyValue + data.infraValue) / 1000;
    const impactValue = totalExposure * data.vulnerability;
    const expectedLoss = adjustedProbability * impactValue * 1000;

    // Economic Analysis
    const revenue = (data.production * data.price) / 1000000000;
    const grossProfit = revenue - data.operationalCost;
    const carbonCostTotal = (data.emissions * data.carbonPrice) / 1000000000;
    const reclamationTotal = data.landDegradation * data.reclamationCost;
    const totalEnvCost = carbonCostTotal + reclamationTotal + expectedLoss;
    const neb = grossProfit - totalEnvCost + data.economicBenefit;
    const netProfit = grossProfit - carbonCostTotal - reclamationTotal;

    // Sustainability Score Components
    const profitMargin = netProfit / revenue;
    let economicSustainability = 0;
    if (profitMargin > 0.3) economicSustainability = 100;
    else if (profitMargin > 0.15) economicSustainability = 80;
    else if (profitMargin > 0.05) economicSustainability = 60;
    else if (profitMargin > 0) economicSustainability = 40;
    else economicSustainability = 20;

    const emissionsPerUnit = data.emissions / data.production;
    const landDegradationRate = data.landDegradation / data.landArea;
    let envScore = 100;
    if (emissionsPerUnit > 1) envScore -= 30;
    else if (emissionsPerUnit > 0.5) envScore -= 15;
    if (landDegradationRate > 0.1) envScore -= 30;
    else if (landDegradationRate > 0.05) envScore -= 15;
    const environmentalSustainability = Math.max(0, envScore);

    const benefitLossRatio = data.economicBenefit / Math.max(expectedLoss, 1);
    const populationRisk = data.population * adjustedProbability;
    let socialScore = 50;
    if (benefitLossRatio > 2) socialScore += 30;
    else if (benefitLossRatio > 1) socialScore += 15;
    else if (benefitLossRatio < 0.5) socialScore -= 20;
    if (populationRisk < 5000) socialScore += 20;
    else if (populationRisk > 15000) socialScore -= 20;
    const socialSustainability = Math.max(0, Math.min(100, socialScore));

    const sustainabilityScore = Math.round(
        (economicSustainability * 0.40) +
        (environmentalSustainability * 0.35) +
        (socialSustainability * 0.25)
    );

    // Risk Score Calculation
    const lossBenefitRatio = expectedLoss / Math.max(data.economicBenefit, 1);
    let riskFromLoss = 0;
    if (lossBenefitRatio > 1.5) riskFromLoss = 40;
    else if (lossBenefitRatio > 1.0) riskFromLoss = 35;
    else if (lossBenefitRatio > 0.7) riskFromLoss = 25;
    else if (lossBenefitRatio > 0.4) riskFromLoss = 15;
    else riskFromLoss = 5;

    const riskFromSustainability = (100 - sustainabilityScore) * 0.30;

    let riskFromNEB = 0;
    if (neb < 0) riskFromNEB = 30;
    else if (neb < 100) riskFromNEB = 25;
    else if (neb < 300) riskFromNEB = 15;
    else if (neb < 500) riskFromNEB = 8;
    else riskFromNEB = 3;

    const riskScore = Math.min(100, Math.max(0, Math.round(riskFromLoss + riskFromSustainability + riskFromNEB)));

    // Determine status
    let status, statusColor, statusIcon;
    if (riskScore <= 30) {
        status = 'LOW RISK - APPROVED';
        statusColor = 'green';
        statusIcon = '🟢';
    } else if (riskScore <= 60) {
        status = 'MODERATE RISK - CONDITIONAL';
        statusColor = 'yellow';
        statusIcon = '🟡';
    } else {
        status = 'HIGH RISK - REJECTED';
        statusColor = 'red';
        statusIcon = '🔴';
    }

    const totalImpact = expectedLoss + carbonCostTotal + reclamationTotal;

    return {
        riskScore,
        status,
        statusColor,
        statusIcon,
        adjustedProbability,
        totalExposure,
        impactValue,
        expectedLoss,
        revenue,
        grossProfit,
        carbonCostTotal,
        reclamationTotal,
        totalEnvCost,
        neb,
        netProfit,
        totalImpact,
        sustainabilityScore,
        economicSustainability,
        environmentalSustainability,
        socialSustainability,
        riskFromLoss,
        riskFromSustainability,
        riskFromNEB,
        lossBenefitRatio,
        profitMargin,
        emissionsPerUnit,
        landDegradationRate
    };
}

// Display Results Function
function displayResults(results) {
    // Main Score Card
    const mainScoreCard = document.getElementById('mainScoreCard');
    const scoreColorClass = results.statusColor === 'green' ? 'text-green-400' : 
                           results.statusColor === 'yellow' ? 'text-amber-400' : 'text-red-400';
    const scoreBgClass = results.statusColor === 'green' ? 'from-green-900/20 to-green-800/10' : 
                        results.statusColor === 'yellow' ? 'from-amber-900/20 to-amber-800/10' : 
                        'from-red-900/20 to-red-800/10';
    const borderClass = results.statusColor === 'green' ? 'border-green-500/50' : 
                       results.statusColor === 'yellow' ? 'border-amber-500/50' : 'border-red-500/50';

    mainScoreCard.className = `bg-gradient-to-br ${scoreBgClass} backdrop-blur-lg border ${borderClass} rounded-2xl p-12 text-center`;
    mainScoreCard.innerHTML = `
        <div class="mb-4">
            <span class="text-6xl">${results.statusIcon}</span>
        </div>
        <div class="text-8xl font-bold ${scoreColorClass} mb-4">${results.riskScore}</div>
        <h3 class="text-3xl font-bold text-white mb-2">${results.status}</h3>
        <p class="text-amber-200/70 text-lg">Skor Keberlanjutan: <span class="font-bold ${scoreColorClass}">${results.sustainabilityScore}/100</span></p>
        <div class="mt-8 h-2 bg-slate-700 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r ${results.statusColor === 'green' ? 'from-green-500 to-green-600' : results.statusColor === 'yellow' ? 'from-amber-500 to-amber-600' : 'from-red-500 to-red-600'}" style="width: ${results.riskScore}%; transition: width 2s ease;"></div>
        </div>
    `;

    // Create Charts
    createCharts(results);

    // Detailed Metrics
    displayDetailedMetrics(results);
}

// Create Charts Function
function createCharts(results) {
    // Destroy existing charts
    if (riskChart) riskChart.destroy();
    if (economicChart) economicChart.destroy();

    // Risk Distribution Chart
    const riskCtx = document.getElementById('riskDistributionChart').getContext('2d');
    riskChart = new Chart(riskCtx, {
        type: 'doughnut',
        data: {
            labels: ['Loss-Benefit Factor', 'Sustainability Factor', 'NEB Factor'],
            datasets: [{
                data: [
                    results.riskFromLoss,
                    results.riskFromSustainability,
                    results.riskFromNEB
                ],
                backgroundColor: [
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(251, 191, 36, 0.8)',
                    'rgba(59, 130, 246, 0.8)'
                ],
                borderColor: [
                    'rgba(239, 68, 68, 1)',
                    'rgba(251, 191, 36, 1)',
                    'rgba(59, 130, 246, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#fbbf24',
                        font: {
                            size: 12
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fbbf24',
                    bodyColor: '#fff',
                    borderColor: '#fbbf24',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true
                }
            }
        }
    });

    // Economic Analysis Chart
    const econCtx = document.getElementById('economicChart').getContext('2d');
    economicChart = new Chart(econCtx, {
        type: 'bar',
        data: {
            labels: ['Revenue', 'Costs', 'Net Profit', 'Expected Loss', 'NEB'],
            datasets: [{
                label: 'Miliar Rp',
                data: [
                    results.revenue,
                    currentAnalysis.data.operationalCost,
                    results.netProfit,
                    results.expectedLoss,
                    results.neb
                ],
                backgroundColor: [
                    'rgba(34, 197, 94, 0.8)',
                    'rgba(239, 68, 68, 0.8)',
                    results.netProfit >= 0 ? 'rgba(34, 197, 94, 0.8)' : 'rgba(239, 68, 68, 0.8)',
                    'rgba(251, 191, 36, 0.8)',
                    results.neb >= 0 ? 'rgba(34, 197, 94, 0.8)' : 'rgba(239, 68, 68, 0.8)'
                ],
                borderColor: [
                    'rgba(34, 197, 94, 1)',
                    'rgba(239, 68, 68, 1)',
                    results.netProfit >= 0 ? 'rgba(34, 197, 94, 1)' : 'rgba(239, 68, 68, 1)',
                    'rgba(251, 191, 36, 1)',
                    results.neb >= 0 ? 'rgba(34, 197, 94, 1)' : 'rgba(239, 68, 68, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(251, 191, 36, 0.1)'
                    },
                    ticks: {
                        color: '#fbbf24',
                        callback: function(value) {
                            return 'Rp ' + value.toFixed(0) + 'M';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#fbbf24'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fbbf24',
                    bodyColor: '#fff',
                    borderColor: '#fbbf24',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return 'Rp ' + context.parsed.y.toFixed(2) + ' Miliar';
                        }
                    }
                }
            }
        }
    });
}

// Display Detailed Metrics
function displayDetailedMetrics(results) {
    const metricsContainer = document.getElementById('detailedMetrics');
    
    const metrics = [
        {
            icon: 'fa-percentage',
            label: 'Probabilitas Bencana',
            value: (results.adjustedProbability * 100).toFixed(1) + '%',
            color: 'red'
        },
        {
            icon: 'fa-coins',
            label: 'Net Economic Benefit',
            value: 'Rp ' + results.neb.toFixed(0) + 'M',
            color: results.neb >= 0 ? 'green' : 'red'
        },
        {
            icon: 'fa-leaf',
            label: 'Environmental Score',
            value: results.environmentalSustainability + '/100',
            color: results.environmentalSustainability >= 70 ? 'green' : 'amber'
        },
        {
            icon: 'fa-users',
            label: 'Social Score',
            value: results.socialSustainability + '/100',
            color: results.socialSustainability >= 70 ? 'green' : 'amber'
        },
        {
            icon: 'fa-chart-line',
            label: 'Economic Score',
            value: results.economicSustainability + '/100',
            color: results.economicSustainability >= 70 ? 'green' : 'amber'
        },
        {
            icon: 'fa-industry',
            label: 'Profit Margin',
            value: (results.profitMargin * 100).toFixed(1) + '%',
            color: results.profitMargin > 0.15 ? 'green' : 'amber'
        },
        {
            icon: 'fa-smog',
            label: 'Emisi per Unit',
            value: results.emissionsPerUnit.toFixed(2) + ' ton',
            color: results.emissionsPerUnit < 0.5 ? 'green' : 'red'
        },
        {
            icon: 'fa-seedling',
            label: 'Degradasi Lahan',
            value: (results.landDegradationRate * 100).toFixed(1) + '%',
            color: results.landDegradationRate < 0.05 ? 'green' : 'red'
        }
    ];

    metricsContainer.innerHTML = metrics.map(metric => {
        const colorClass = metric.color === 'green' ? 'text-green-400 border-green-500/30' : 
                          metric.color === 'red' ? 'text-red-400 border-red-500/30' : 
                          'text-amber-400 border-amber-500/30';
        const bgClass = metric.color === 'green' ? 'from-green-900/20 to-green-800/10' : 
                       metric.color === 'red' ? 'from-red-900/20 to-red-800/10' : 
                       'from-amber-900/20 to-amber-800/10';
        
        return `
            <div class="bg-gradient-to-br ${bgClass} backdrop-blur-lg border ${colorClass} rounded-xl p-6 hover:transform hover:-translate-y-2 transition-all duration-300">
                <div class="flex items-center gap-3 mb-3">
                    <i class="fas ${metric.icon} ${colorClass} text-xl"></i>
                    <span class="text-amber-200/70 text-sm">${metric.label}</span>
                </div>
                <div class="${colorClass} text-2xl font-bold">${metric.value}</div>
            </div>
        `;
    }).join('');
}

// Show Explanation Function
function showExplanation() {
    if (!currentAnalysis) return;

    const { data, results } = currentAnalysis;
    
    const modal = document.getElementById('explanationModal');
    modal.classList.remove('hidden');
    
    const explanation = generateExplanation(data, results);
    
    modal.innerHTML = `
        <div class="fixed inset-0 modal-backdrop z-50 flex items-center justify-center p-4">
            <div class="bg-gradient-to-br from-slate-800 to-slate-900 border border-amber-700/30 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div class="sticky top-0 bg-slate-900/95 backdrop-blur-lg border-b border-amber-700/30 p-6 flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-amber-400 flex items-center gap-3">
                        <i class="fas fa-lightbulb"></i>
                        Penjelasan Analisis
                    </h3>
                    <button onclick="closeExplanation()" class="text-amber-400 hover:text-amber-300 text-2xl">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="p-8 space-y-6 text-amber-200/90">
                    ${explanation}
                </div>
            </div>
        </div>
    `;
}

function closeExplanation() {
    document.getElementById('explanationModal').classList.add('hidden');
    document.getElementById('explanationModal').innerHTML = '';
}

// Generate Explanation
function generateExplanation(data, results) {
    let explanation = `
        <div class="space-y-6">
            <div class="bg-gradient-to-r from-amber-900/30 to-transparent border-l-4 border-amber-500 p-6 rounded-r-xl">
                <h4 class="text-xl font-bold text-amber-400 mb-3">📊 Kesimpulan Utama</h4>
                <p class="text-lg">Proyek "${data.projectName}" mendapatkan <strong class="text-amber-400">Risk Score ${results.riskScore}</strong> dengan status <strong>${results.status}</strong>.</p>
            </div>

            <div class="bg-slate-800/50 p-6 rounded-xl border border-amber-700/20">
                <h4 class="text-xl font-bold text-amber-400 mb-4">🧮 Bagaimana Risk Score Dihitung?</h4>
                <p class="mb-4">Risk Score (0-100) dihitung dari 3 komponen utama:</p>
                
                <div class="space-y-4">
                    <div class="bg-slate-900/50 p-4 rounded-lg border border-red-500/20">
                        <div class="flex justify-between items-center mb-2">
                            <span class="font-bold text-red-400">1. Loss-Benefit Factor</span>
                            <span class="text-red-400 font-bold">${results.riskFromLoss.toFixed(1)} poin</span>
                        </div>
                        <p class="text-sm">Expected Loss (Rp ${results.expectedLoss.toFixed(0)}M) dibandingkan dengan Manfaat Ekonomi (Rp ${data.economicBenefit}M).</p>
                        <p class="text-sm mt-2">Rasio: <strong>${results.lossBenefitRatio.toFixed(2)}</strong> ${results.lossBenefitRatio > 1 ? '⚠️ (Loss > Benefit)' : '✅ (Benefit > Loss)'}</p>
                    </div>

                    <div class="bg-slate-900/50 p-4 rounded-lg border border-amber-500/20">
                        <div class="flex justify-between items-center mb-2">
                            <span class="font-bold text-amber-400">2. Sustainability Factor</span>
                            <span class="text-amber-400 font-bold">${results.riskFromSustainability.toFixed(1)} poin</span>
                        </div>
                        <p class="text-sm">Inverse dari Skor Keberlanjutan (${results.sustainabilityScore}/100) × 30%.</p>
                        <div class="mt-2 text-xs space-y-1">
                            <div>• Ekonomi: ${results.economicSustainability}/100 (bobot 40%)</div>
                            <div>• Lingkungan: ${results.environmentalSustainability}/100 (bobot 35%)</div>
                            <div>• Sosial: ${results.socialSustainability}/100 (bobot 25%)</div>
                        </div>
                    </div>

                    <div class="bg-slate-900/50 p-4 rounded-lg border border-blue-500/20">
                        <div class="flex justify-between items-center mb-2">
                            <span class="font-bold text-blue-400">3. NEB Risk Factor</span>
                            <span class="text-blue-400 font-bold">${results.riskFromNEB.toFixed(1)} poin</span>
                        </div>
                        <p class="text-sm">Berdasarkan Net Economic Benefit: Rp ${results.neb.toFixed(0)}M</p>
                        <p class="text-sm mt-2">${results.neb < 0 ? '❌ NEB negatif = risiko sangat tinggi' : results.neb < 300 ? '⚠️ NEB rendah = risiko moderat' : '✅ NEB positif tinggi = risiko rendah'}</p>
                    </div>
                </div>

                <div class="mt-4 p-4 bg-gradient-to-r from-amber-900/20 to-transparent rounded-lg border border-amber-500/30">
                    <p class="font-bold text-amber-400">Total Risk Score = ${results.riskFromLoss.toFixed(1)} + ${results.riskFromSustainability.toFixed(1)} + ${results.riskFromNEB.toFixed(1)} = ${results.riskScore}</p>
                </div>
            </div>

            <div class="bg-slate-800/50 p-6 rounded-xl border border-amber-700/20">
                <h4 class="text-xl font-bold text-amber-400 mb-4">💰 Analisis Ekonomi Detail</h4>
                <div class="space-y-3 text-sm">
                    <div class="flex justify-between">
                        <span>Revenue Tahunan:</span>
                        <span class="font-bold text-green-400">Rp ${results.revenue.toFixed(0)}M</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Biaya Operasional:</span>
                        <span class="font-bold text-red-400">Rp ${data.operationalCost}M</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Gross Profit:</span>
                        <span class="font-bold ${results.grossProfit >= 0 ? 'text-green-400' : 'text-red-400'}">Rp ${results.grossProfit.toFixed(0)}M</span>
                    </div>
                    <div class="divider"></div>
                    <div class="flex justify-between">
                        <span>Biaya Karbon (${data.emissions.toLocaleString()} ton CO₂):</span>
                        <span class="font-bold text-red-400">Rp ${results.carbonCostTotal.toFixed(0)}M</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Biaya Reklamasi (${data.landDegradation} ha):</span>
                        <span class="font-bold text-red-400">Rp ${results.reclamationTotal.toFixed(0)}M</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Expected Loss:</span>
                        <span class="font-bold text-red-400">Rp ${results.expectedLoss.toFixed(0)}M</span>
                    </div>
                    <div class="divider"></div>
                    <div class="flex justify-between text-lg">
                        <span class="font-bold">Net Profit (Adjusted):</span>
                        <span class="font-bold ${results.netProfit >= 0 ? 'text-green-400' : 'text-red-400'}">Rp ${results.netProfit.toFixed(0)}M</span>
                    </div>
                    <div class="flex justify-between text-lg">
                        <span class="font-bold">Net Economic Benefit:</span>
                        <span class="font-bold ${results.neb >= 0 ? 'text-green-400' : 'text-red-400'}">Rp ${results.neb.toFixed(0)}M</span>
                    </div>
                </div>
            </div>

            <div class="bg-slate-800/50 p-6 rounded-xl border border-amber-700/20">
                <h4 class="text-xl font-bold text-amber-400 mb-4">🚨 Analisis Risiko Bencana</h4>
                <div class="space-y-3 text-sm">
                    <p><strong>Probabilitas Base:</strong> ${data.disasterFreq} kejadian / 20 tahun = ${(data.disasterFreq/20*100).toFixed(1)}%</p>
                    <p><strong>Dampak Deforestasi:</strong> +${data.deforestationImpact}%</p>
                    <p><strong>Probabilitas Adjusted:</strong> ${(results.adjustedProbability*100).toFixed(1)}% per tahun</p>
                    <div class="divider"></div>
                    <p><strong>Total Exposure:</strong> Rp ${results.totalExposure.toFixed(2)} Triliun</p>
                    <p><strong>Vulnerability Index:</strong> ${data.vulnerability} ${data.vulnerability > 0.6 ? '(Tinggi ⚠️)' : data.vulnerability > 0.4 ? '(Sedang)' : '(Rendah ✅)'}</p>
                    <p><strong>Impact Value:</strong> Rp ${results.impactValue.toFixed(2)} Triliun</p>
                    <div class="divider"></div>
                    <p class="text-lg"><strong>Expected Annual Loss:</strong> <span class="text-red-400 font-bold">Rp ${results.expectedLoss.toFixed(0)}M</span></p>
                </div>
            </div>

            <div class="bg-gradient-to-r from-${results.statusColor === 'green' ? 'green' : results.statusColor === 'yellow' ? 'amber' : 'red'}-900/30 to-transparent border-l-4 border-${results.statusColor === 'green' ? 'green' : results.statusColor === 'yellow' ? 'amber' : 'red'}-500 p-6 rounded-r-xl">
                <h4 class="text-xl font-bold text-amber-400 mb-3">🎯 Rekomendasi</h4>
                ${generateRecommendations(data, results)}
            </div>
        </div>
    `;

    return explanation;
}

function generateRecommendations(data, results) {
    let recommendations = '';

    if (results.statusColor === 'green') {
        recommendations = `
            <p class="text-green-400 font-bold mb-2">✅ Proyek LAYAK untuk dilanjutkan</p>
            <ul class="list-disc list-inside space-y-2 text-sm">
                <li>Pertahankan standar keberlanjutan yang sudah baik</li>
                <li>Monitor terus emisi dan degradasi lahan</li>
                <li>Implementasikan sistem early warning untuk bencana</li>
            </ul>
        `;
    } else if (results.statusColor === 'yellow') {
        recommendations = `
            <p class="text-amber-400 font-bold mb-2">⚠️ Proyek CONDITIONAL - Perlu Mitigasi</p>
            <ul class="list-disc list-inside space-y-2 text-sm">
                ${results.vulnerability > 0.5 ? '<li>Tingkatkan infrastruktur mitigasi bencana (drainase, tanggul)</li>' : ''}
                ${results.emissionsPerUnit > 0.5 ? '<li>Implementasikan teknologi emisi rendah</li>' : ''}
                ${results.landDegradationRate > 0.05 ? '<li>Perkuat program reklamasi dan konservasi lahan</li>' : ''}
                ${results.neb < 300 ? '<li>Optimalkan efisiensi operasional untuk meningkatkan NEB</li>' : ''}
            </ul>
        `;
    } else {
        recommendations = `
            <p class="text-red-400 font-bold mb-2">❌ Proyek TIDAK FEASIBLE - Perlu Redesign</p>
            <ul class="list-disc list-inside space-y-2 text-sm">
                <li>Pertimbangkan relokasi ke area berisiko lebih rendah</li>
                <li>Redesign fundamental untuk mengurangi dampak lingkungan</li>
                ${results.neb < 0 ? '<li>Revisi model bisnis - NEB saat ini negatif</li>' : ''}
                ${results.lossBenefitRatio > 1.5 ? '<li>Expected Loss terlalu tinggi - perlu mitigasi komprehensif</li>' : ''}
            </ul>
        `;
    }

    return recommendations;
}

// Auto-save to localStorage
function autoSave() {
    if (currentAnalysis) {
        localStorage.setItem('lastAnalysis', JSON.stringify(currentAnalysis));
    }
}

// Load last analysis
function loadLastAnalysis() {
    const saved = localStorage.getItem('lastAnalysis');
    if (saved) {
        currentAnalysis = JSON.parse(saved);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadLastAnalysis();
    initializeTooltips();
    
    // Initialize unit as Juta
    setUnit('juta');
    
    // Add click listeners for nav links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Add interactivity to data source cards
    const dataCards = document.querySelectorAll('.data-grid .group');
    dataCards.forEach(card => {
        card.addEventListener('click', function() {
            // Show more info or details
            const cardInfo = this.querySelector('p');
            if (cardInfo) {
                cardInfo.classList.toggle('line-clamp-2');
            }
        });
    });
});
