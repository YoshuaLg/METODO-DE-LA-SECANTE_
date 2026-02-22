// ======================================================
//  DATA — texto completamente limpio, sin LaTeX crudo
//  Las fórmulas usan \(...\) y solo van en .iter-formula
// ======================================================
const problems = [
    {
        label: "Problema A",
        func: "f(x) = 2x³ - 11.7x² + 17.7x - 5",
        funcLatex: "f(x) = 2x^3 - 11.7x^2 + 17.7x - 5",
        p0: 3, p1: 4,
        iterations: [
            {
                n: 1,
                p_prev: 3, p_n: 4,
                fp_prev: -3.2, fp_n: 6.6,
                evalText: "Se calcula f(3) = 2(3)³ - 11.7(3)² + 17.7(3) - 5 = -3.2  y  f(4) = 2(4)³ - 11.7(4)² + 17.7(4) - 5 = 6.6",
                formulaLatex: "p_2 = 4 - \\frac{6.6 \\cdot (4 - 3)}{6.6 - (-3.2)} = 4 - \\frac{6.6}{9.8} \\approx 3.327",
                result: 3.327
            },
            {
                n: 2,
                p_prev: 4, p_n: 3.327,
                fp_prev: 6.6, fp_n: -0.612,
                evalText: "Se calcula f(3.327) = 2(3.327)³ - 11.7(3.327)² + 17.7(3.327) - 5 ≈ -0.612",
                formulaLatex: "p_3 = 3.327 - \\frac{-0.612 \\cdot (3.327 - 4)}{-0.612 - 6.6} \\approx 3.481",
                result: 3.481
            },
            {
                n: 3,
                p_prev: 3.327, p_n: 3.481,
                fp_prev: -0.612, fp_n: 0.272,
                evalText: "Se calcula f(3.481) = 2(3.481)³ - 11.7(3.481)² + 17.7(3.481) - 5 ≈ 0.272",
                formulaLatex: "p_4 = 3.481 - \\frac{0.272 \\cdot (3.481 - 3.327)}{0.272 - (-0.612)} \\approx 3.561",
                result: 3.561
            },
            {
                n: 4,
                p_prev: 3.481, p_n: 3.561,
                fp_prev: 0.272, fp_n: -0.028,
                evalText: "Se calcula f(3.561) = 2(3.561)³ - 11.7(3.561)² + 17.7(3.561) - 5 ≈ -0.028",
                formulaLatex: "p_5 = 3.561 - \\frac{-0.028 \\cdot (3.561 - 3.481)}{-0.028 - 0.272} \\approx 3.568",
                result: 3.568
            }
        ]
    },
    {
        label: "Problema B",
        func: "f(x) = x³ - 2x - 1",
        funcLatex: "f(x) = x^3 - 2x - 1",
        p0: 1.5, p1: 2,
        iterations: [
            {
                n: 1,
                p_prev: 1.5, p_n: 2,
                fp_prev: -0.625, fp_n: 3,
                evalText: "Se calcula f(1.5) = (1.5)³ - 2(1.5) - 1 = -0.625  y  f(2) = (2)³ - 2(2) - 1 = 3",
                formulaLatex: "p_2 = 2 - \\frac{3 \\cdot (2 - 1.5)}{3 - (-0.625)} = 2 - \\frac{1.5}{3.625} \\approx 1.586",
                result: 1.586
            },
            {
                n: 2,
                p_prev: 2, p_n: 1.586,
                fp_prev: 3, fp_n: -0.187,
                evalText: "Se calcula f(1.586) = (1.586)³ - 2(1.586) - 1 ≈ -0.187",
                formulaLatex: "p_3 = 1.586 - \\frac{-0.187 \\cdot (1.586 - 2)}{-0.187 - 3} \\approx 1.610",
                result: 1.610
            },
            {
                n: 3,
                p_prev: 1.586, p_n: 1.610,
                fp_prev: -0.187, fp_n: -0.015,
                evalText: "Se calcula f(1.610) = (1.610)³ - 2(1.610) - 1 ≈ -0.015",
                formulaLatex: "p_4 = 1.610 - \\frac{-0.015 \\cdot (1.610 - 1.586)}{-0.015 - (-0.187)} \\approx 1.618",
                result: 1.618
            },
            {
                n: 4,
                p_prev: 1.610, p_n: 1.618,
                fp_prev: -0.015, fp_n: -0.0003,
                evalText: "Se calcula f(1.618) = (1.618)³ - 2(1.618) - 1 ≈ -0.0003",
                formulaLatex: "p_5 = 1.618 - \\frac{-0.0003 \\cdot (1.618 - 1.610)}{-0.0003 - (-0.015)} \\approx 1.6181",
                result: 1.6181
            }
        ]
    }
];

// ======================================================
//  STATE
// ======================================================
let activeProblem = 0;
let currentStep = 0;

// ======================================================
//  DOM REFS
// ======================================================
const problemContainer = document.getElementById('problem-container');
const tableBody = document.getElementById('table-body');
const nextBtn = document.getElementById('next-step');

// ======================================================
//  INIT
// ======================================================
function init() { renderProblemBase(); }

// ======================================================
//  RENDER BASE CARD
// ======================================================
function renderProblemBase() {
    const p = problems[activeProblem];
    problemContainer.innerHTML = `
        <div class="problem-card">
            <h2>${p.label}: \\(${p.funcLatex}\\)</h2>
            <div class="init-info">
                Valores iniciales: <strong>p<sub>0</sub> = ${p.p0}</strong> &nbsp;|&nbsp;
                <strong>p<sub>1</sub> = ${p.p1}</strong>
            </div>
            <div id="iter-list"></div>
        </div>`;
    MathJax.typeset();
}

// ======================================================
//  SWITCH PROBLEM
// ======================================================
function switchProblem(i) {
    activeProblem = i;
    resetIterations();
    document.querySelectorAll('.tab-btn').forEach((b, idx) =>
        b.classList.toggle('active', idx === i));
}

// ======================================================
//  RESET
// ======================================================
function resetIterations() {
    currentStep = 0;
    tableBody.innerHTML = '';
    renderProblemBase();
    nextBtn.disabled = false;
    nextBtn.textContent = '▶ Siguiente Iteración';
}

// ======================================================
//  NEXT STEP
// ======================================================
nextBtn.addEventListener('click', () => {
    const p = problems[activeProblem];
    if (currentStep < p.iterations.length) {
        const iter = p.iterations[currentStep];
        addIterStep(iter);
        addTableRow(iter);
        currentStep++;
        if (currentStep === p.iterations.length) {
            nextBtn.disabled = true;
            nextBtn.textContent = '✔ Finalizado';
        }
    }
});

function addIterStep(iter) {
    const list = document.getElementById('iter-list');
    const div = document.createElement('div');
    div.className = 'iteration-step';
    div.innerHTML = `
        <div class="iter-title">Iteración ${iter.n}</div>
        <div class="iter-eval">${iter.evalText}</div>
        <div class="iter-formula">\\[ ${iter.formulaLatex} \\]</div>
        <div class="iter-result">Resultado: <strong>p<sub>${iter.n + 1}</sub> ≈ ${iter.result}</strong></div>`;
    list.appendChild(div);
    setTimeout(() => div.classList.add('visible'), 30);
    MathJax.typeset();
}

function addTableRow(iter) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${iter.n}</td>
        <td>${iter.p_prev}</td>
        <td>${iter.p_n}</td>
        <td>${iter.fp_prev}</td>
        <td>${iter.fp_n}</td>
        <td class="result-cell">≈ ${iter.result}</td>`;
    tableBody.appendChild(tr);
}

// ======================================================
//  LIGHTBOX
// ======================================================
function openLightbox(src, caption) {
    const overlay = document.getElementById('overlay');
    document.getElementById('lb-img').src = src;
    document.getElementById('lb-caption').textContent = caption;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('overlay').classList.remove('active');
    document.body.style.overflow = '';
}

// ======================================================
//  BOOT
// ======================================================
document.addEventListener('DOMContentLoaded', init);
