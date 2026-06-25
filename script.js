// ==========================================================================
// BACKGROUND TELEMETRY GRID ENGINE
// ==========================================================================
const canvas = document.getElementById('livingBackground');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.life = Math.random() * 100 + 100;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 0.5;
        if (this.life <= 0 || this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
            this.reset();
        }
    }
    draw() {
        ctx.fillStyle = 'rgba(214, 175, 55, 0.15)';
        ctx.fillRect(this.x, this.y, this.size, this.size);
    }
}

const particleArray = Array.from({ length: 45 }, () => new Particle());

function renderBackground() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw Tactical Structural Grid lines
    ctx.strokeStyle = 'rgba(245, 245, 245, 0.02)';
    ctx.lineWidth = 1;
    const gridSize = 60;
    
    for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }
    
    // Update and Draw Particles
    particleArray.forEach(p => {
        p.update();
        p.draw();
    });
    
    requestAnimationFrame(renderBackground);
}
renderBackground();

// Navigation Assist
function scrollToCalculator(id) {
    const target = document.getElementById(`calc-${id}`);
    if(target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.style.borderColor = '#D4AF37';
        setTimeout(() => { target.style.borderColor = '#F5F5F5'; }, 1500);
    }
}

// Global Formatter Helper
const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
});

// ==========================================================================
// CORE COMPUTATION ENGINES
// ==========================================================================

// 1. EMI CALCULATOR
function calculateEMI() {
    const principal = parseFloat(document.getElementById('emi-principal').value);
    const annualRate = parseFloat(document.getElementById('emi-rate').value);
    const tenureMonths = parseFloat(document.getElementById('emi-tenure').value);

    if (isNaN(principal) || isNaN(annualRate) || isNaN(tenureMonths) || principal <= 0 || annualRate <= 0 || tenureMonths <= 0) {
        alert("Invalid Input Matrix inside EMI computation module.");
        return;
    }

    const monthlyRate = (annualRate / 12) / 100;
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
    const totalPayable = emi * tenureMonths;
    const totalInterest = totalPayable - principal;

    document.getElementById('res-emi-monthly').innerText = formatter.format(emi);
    document.getElementById('res-emi-interest').innerText = formatter.format(totalInterest);
    document.getElementById('res-emi-total').innerText = formatter.format(totalPayable);
}

// 2. SIP CALCULATOR
function calculateSIP() {
    const monthly = parseFloat(document.getElementById('sip-monthly').value);
    const annualRate = parseFloat(document.getElementById('sip-rate').value);
    const years = parseFloat(document.getElementById('sip-years').value);

    if (isNaN(monthly) || isNaN(annualRate) || isNaN(years) || monthly <= 0 || annualRate <= 0 || years <= 0) {
        alert("Invalid Input Matrix inside SIP computation module.");
        return;
    }

    const monthlyRate = (annualRate / 12) / 100;
    const months = years * 12;
    const invested = monthly * months;
    
    // Future value of annuity formula
    const futureValue = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    const returnsEst = futureValue - invested;

    document.getElementById('res-sip-invested').innerText = formatter.format(invested);
    document.getElementById('res-sip-returns').innerText = formatter.format(returnsEst);
    document.getElementById('res-sip-total').innerText = formatter.format(futureValue);
}

// 3. FD CALCULATOR
function calculateFD() {
    const principal = parseFloat(document.getElementById('fd-principal').value);
    const annualRate = parseFloat(document.getElementById('fd-rate').value);
    const years = parseFloat(document.getElementById('fd-years').value);

    if (isNaN(principal) || isNaN(annualRate) || isNaN(years) || principal <= 0 || annualRate <= 0 || years <= 0) {
        alert("Invalid Input Matrix inside Fixed Deposit computation module.");
        return;
    }

    // Standard compounding quarterly assumed for conventional FD metrics
    const timesCompoundedPerYear = 4;
    const maturityValue = principal * Math.pow((1 + (annualRate / 100) / timesCompoundedPerYear), (timesCompoundedPerYear * years));
    const interestEarned = maturityValue - principal;

    document.getElementById('res-fd-invested').innerText = formatter.format(principal);
    document.getElementById('res-fd-interest').innerText = formatter.format(interestEarned);
    document.getElementById('res-fd-total').innerText = formatter.format(maturityValue);
}

// 4. GST CALCULATOR
function calculateGST() {
    const amount = parseFloat(document.getElementById('gst-amount').value);
    const rate = parseFloat(document.getElementById('gst-rate').value);
    const type = document.getElementById('gst-type').value;

    if (isNaN(amount) || isNaN(rate) || amount <= 0 || rate < 0) {
        alert("Invalid Input Matrix inside GST tracking matrix.");
        return;
    }

    let base = 0, tax = 0, total = 0;

    if (type === 'add') {
        base = amount;
        tax = (amount * rate) / 100;
        total = base + tax;
    } else {
        total = amount;
        base = amount / (1 + (rate / 100));
        tax = total - base;
    }

    document.getElementById('res-gst-base').innerText = formatter.format(base);
    document.getElementById('res-gst-tax').innerText = formatter.format(tax);
    document.getElementById('res-gst-total').innerText = formatter.format(total);
}

// 5. LOAN CALCULATOR
function calculateLoan() {
    const amount = parseFloat(document.getElementById('loan-amount').value);
    const annualRate = parseFloat(document.getElementById('loan-rate').value);
    const years = parseFloat(document.getElementById('loan-years').value);

    if (isNaN(amount) || isNaN(annualRate) || isNaN(years) || amount <= 0 || annualRate <= 0 || years <= 0) {
        alert("Invalid Input Matrix inside Loan metric framework.");
        return;
    }

    const rateDec = annualRate / 100;
    // Simple structural projection representation for high-level runtime views
    const costLifetime = amount * rateDec * years;
    const totalPayable = amount + costLifetime;
    const annualInstallment = totalPayable / years;

    document.getElementById('res-loan-annual').innerText = formatter.format(annualInstallment);
    document.getElementById('res-loan-cost').innerText = formatter.format(costLifetime);
    document.getElementById('res-loan-total').innerText = formatter.format(totalPayable);
}

// 6. INCOME TAX ESTIMATOR
function calculateTax() {
    const grossIncome = parseFloat(document.getElementById('tax-income').value);
    const deductions = parseFloat(document.getElementById('tax-deductions').value);
    const mockBracket = parseFloat(document.getElementById('tax-bracket').value);

    if (isNaN(grossIncome) || isNaN(deductions) || isNaN(mockBracket) || grossIncome < 0 || deductions < 0 || mockBracket < 0 || mockBracket > 100) {
        alert("Invalid Input Matrix inside Tax Estimator interface.");
        return;
    }

    let taxableIncome = grossIncome - deductions;
    if(taxableIncome < 0) taxableIncome = 0;

    const taxLevy = (taxableIncome * mockBracket) / 100;
    const netSurplus = grossIncome - taxLevy;

    document.getElementById('res-tax-taxable').innerText = formatter.format(taxableIncome);
    document.getElementById('res-tax-levy').innerText = formatter.format(taxLevy);
    document.getElementById('res-tax-net').innerText = formatter.format(netSurplus);
}

// Boot calculation routines automatically on runtime initialization
window.addEventListener('DOMContentLoaded', () => {
    calculateEMI();
    calculateSIP();
    calculateFD();
    calculateGST();
    calculateLoan();
    calculateTax();
});