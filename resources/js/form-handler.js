import { calculate } from './calculator.js';
import { drawLabel, downloadLabel } from './canvas-drawer.js';

var data = {
    pemanis: null,
    jenisPemanis: null,
    gula: null,
    garam: null,
    lemak: null
};

var lastResult = null;

function updateStepIndicator(currentStep) {
    var dots = document.querySelectorAll('.step-dot');
    var lines = document.querySelectorAll('.step-line');
    var indicator = document.getElementById('step-indicator');

    if (currentStep === 'result') {
        indicator.style.display = 'none';
        return;
    }
    indicator.style.display = 'flex';

    var stepNum = parseInt(currentStep);
    dots.forEach(function (dot, i) {
        dot.classList.remove('active', 'done');
        if (i + 1 < stepNum) dot.classList.add('done');
        else if (i + 1 === stepNum) dot.classList.add('active');
    });
    lines.forEach(function (line, i) {
        line.classList.remove('done');
        if (i + 1 < stepNum) line.classList.add('done');
    });
}

function showStep(id) {
    document.querySelectorAll('.step').forEach(function (s) {
        s.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');

    var stepNum = id.replace('step', '').replace('-', '');
    updateStepIndicator(stepNum === 'result' ? 'result' : stepNum);

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function clearError(container) {
    var old = container.querySelector('.error-msg');
    if (old) old.remove();
}

function showError(container, msg) {
    clearError(container);
    var el = document.createElement('p');
    el.className = 'error-msg';
    el.textContent = msg;
    container.appendChild(el);
}

function showDetailTable(result) {
    var html = '<table>';
    html += '<tr><th>Komponen</th><th>Nilai</th><th>Persentase</th><th>Grade</th></tr>';
    result.details.forEach(function (d) {
        html += '<tr>';
        html += '<td>' + d.name + '</td>';
        html += '<td>' + d.value + ' ' + d.unit + '</td>';
        html += '<td>' + d.pct.toFixed(1) + '%</td>';
        html += '<td><span class="grade-badge grade-' + d.letter + '">' + d.letter + '</span></td>';
        html += '</tr>';
    });
    html += '</table>';
    html += '<p style="margin-top:12px;font-size:13px;color:#555;">';
    html += '<strong>Hasil akhir:</strong> Komponen <strong>' + result.component + '</strong> memiliki grade tertinggi (' + result.finalLetter + ')';
    html += ' dengan persentase ' + result.percentage.toFixed(1) + '%.</p>';
    html += '<p style="margin-top:8px;font-size:13px;color:#555;">';
    html += '<strong>Pemanis:</strong> ';
    if (data.pemanis === 'ya') {
        html += 'Ya (' + (data.jenisPemanis === 'alami' ? 'Alami' : 'Buatan') + ')';
    } else {
        html += 'Tidak ada pemanis';
    }
    html += '</p>';
    document.getElementById('result-detail').innerHTML = html;
}

function calculateAndShow() {
    var csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');

    fetch('/calculate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-CSRF-TOKEN': csrfToken
        },
        body: JSON.stringify({
            pemanis: data.pemanis,
            jenis_pemanis: data.jenisPemanis,
            gula: data.gula,
            garam: data.garam,
            lemak: data.lemak
        })
    })
    .then(function (response) {
        if (!response.ok) {
            return response.json().then(function (err) {
                throw err;
            });
        }
        return response.json();
    })
    .then(function (result) {
        lastResult = result;
        drawLabel(result);
        showDetailTable(result);
        showStep('step-result');
    })
    .catch(function (err) {
        if (err.errors) {
            var messages = Object.values(err.errors).flat();
            var stepEl = document.getElementById('step4');
            showError(stepEl, messages.join(' '));
        } else {
            var result = calculate(data);
            lastResult = result;
            drawLabel(result);
            showDetailTable(result);
            showStep('step-result');
        }
    });
}

export function submitStep(step) {
    var stepEl = document.getElementById('step' + step);

    if (step === 1) {
        var pemanis = document.querySelector('input[name="pemanis"]:checked');
        if (!pemanis) {
            showError(stepEl, 'Silakan pilih apakah produk menggunakan pemanis.');
            return;
        }
        data.pemanis = pemanis.value;

        if (data.pemanis === 'ya') {
            var jenis = document.querySelector('input[name="jenis_pemanis"]:checked');
            if (!jenis) {
                showError(stepEl, 'Silakan pilih jenis pemanis yang digunakan.');
                return;
            }
            data.jenisPemanis = jenis.value;
        } else {
            data.jenisPemanis = null;
        }
        clearError(stepEl);
        showStep('step2');
    }

    else if (step === 2) {
        var val = parseFloat(document.getElementById('input-gula').value);
        if (isNaN(val) || val < 0) {
            showError(stepEl, 'Silakan masukkan kadar gula yang valid.');
            return;
        }
        data.gula = val;
        clearError(stepEl);
        showStep('step3');
    }

    else if (step === 3) {
        var val = parseFloat(document.getElementById('input-garam').value);
        if (isNaN(val) || val < 0) {
            showError(stepEl, 'Silakan masukkan kadar garam yang valid.');
            return;
        }
        data.garam = val;
        clearError(stepEl);
        showStep('step4');
    }

    else if (step === 4) {
        var val = parseFloat(document.getElementById('input-lemak').value);
        if (isNaN(val) || val < 0) {
            showError(stepEl, 'Silakan masukkan kadar lemak jenuh yang valid.');
            return;
        }
        data.lemak = val;
        clearError(stepEl);
        calculateAndShow();
    }
}

export function resetForm() {
    data = { pemanis: null, jenisPemanis: null, gula: null, garam: null, lemak: null };

    document.querySelectorAll('input[type="radio"]').forEach(function (r) { r.checked = false; });
    document.querySelectorAll('input[type="number"]').forEach(function (r) { r.value = ''; });
    document.getElementById('q-jenis-pemanis').classList.add('hidden');
    document.querySelectorAll('.error-msg').forEach(function (e) { e.remove(); });

    showStep('step1');
}

export function initEventListeners() {
    document.querySelectorAll('input[name="pemanis"]').forEach(function (radio) {
        radio.addEventListener('change', function () {
            var el = document.getElementById('q-jenis-pemanis');
            if (this.value === 'ya') {
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
                document.querySelectorAll('input[name="jenis_pemanis"]').forEach(function (r) {
                    r.checked = false;
                });
            }
        });
    });
}

export { downloadLabel };
