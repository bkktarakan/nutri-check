@extends('layouts.app')

@section('title', 'Kalkulator Digital Nutri-Level')

@section('content')
    <div class="page-wrapper">
        <div class="container">
            <div class="color-bar">
                <div class="bar-segment bar-a"></div>
                <div class="bar-segment bar-b"></div>
                <div class="bar-segment bar-c"></div>
                <div class="bar-segment bar-d"></div>
            </div>

            <div class="content">
                <div class="header">
                    <div class="logo-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 20V10"/>
                            <path d="M18 20V4"/>
                            <path d="M6 20v-4"/>
                        </svg>
                    </div>
                    <h1 class="title">NUTRI-CHECK</h1>
                    <p class="subtitle">Kalkulator Digital Level Nutrisi</p>
                </div>

                <!-- Step Indicator -->
                <div class="step-indicator" id="step-indicator">
                    <div class="step-dot active" data-step="1"><span>1</span></div>
                    <div class="step-line"></div>
                    <div class="step-dot" data-step="2"><span>2</span></div>
                    <div class="step-line"></div>
                    <div class="step-dot" data-step="3"><span>3</span></div>
                    <div class="step-line"></div>
                    <div class="step-dot" data-step="4"><span>4</span></div>
                </div>

                <p style="font-size: 0.85rem; color: #6b7280; text-align: center; margin-top: 15px; margin-bottom: 25px; padding: 0 15px; line-height: 1.4;">
                    Kandungan gula, garam (natrium), dan lemak jenuh yang menjadi dasar penetapan kategori Nutri-Level merupakan kandungan zat gizi dalam minuman siap saji yang dinyatakan per 100 ml.
                </p>

                <!-- Step 1: Pemanis -->
                <div class="step active" id="step1">
                    <div class="card">
                        <div class="card-header">
                            <span class="card-icon">🧪</span>
                            <span class="card-label">Pemanis</span>
                        </div>
                        <div class="question-group">
                            <div class="question">
                                <div class="q-body">
                                    <div class="q-text">Apakah produk anda menggunakan pemanis?</div>
                                    <div class="q-options">
                                        <label class="radio-card">
                                            <input type="radio" name="pemanis" value="ya">
                                            <div class="radio-card-content">
                                                <div class="radio-circle"></div>
                                                <span>Ya</span>
                                            </div>
                                        </label>
                                        <label class="radio-card">
                                            <input type="radio" name="pemanis" value="tidak">
                                            <div class="radio-card-content">
                                                <div class="radio-circle"></div>
                                                <span>Tidak</span>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div class="question hidden" id="q-jenis-pemanis">
                                <div class="q-body">
                                    <div class="q-text">Jenis pemanis yang digunakan?</div>
                                    <div class="q-options">
                                        <label class="radio-card">
                                            <input type="radio" name="jenis_pemanis" value="alami">
                                            <div class="radio-card-content">
                                                <div class="radio-circle"></div>
                                                <span>Alami</span>
                                            </div>
                                        </label>
                                        <label class="radio-card">
                                            <input type="radio" name="jenis_pemanis" value="buatan">
                                            <div class="radio-card-content">
                                                <div class="radio-circle"></div>
                                                <span>Buatan</span>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p class="note">*Jika tidak, sistem dapat lanjut ke tahap berikutnya</p>
                    </div>
                    <button class="btn btn-primary" onclick="submitStep(1)">
                        Lanjutkan
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </button>
                </div>

                <!-- Step 2: Gula -->
                <div class="step" id="step2">
                    <div class="card">
                        <div class="card-header">
                            <span class="card-icon">🍬</span>
                            <span class="card-label">Kadar Gula</span>
                        </div>
                        <div class="question">
                            <div class="q-body">
                                <div class="q-text">Berapa kadar <strong>gula</strong> dalam produk anda?</div>
                                <div class="q-input">
                                    <div class="input-wrapper">
                                        <input type="number" id="input-gula" min="0" step="0.01" placeholder="0.00">
                                        <span class="input-unit">g / 100 ml</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button class="btn btn-primary" onclick="submitStep(2)">
                        Lanjutkan
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </button>
                </div>

                <!-- Step 3: Garam -->
                <div class="step" id="step3">
                    <div class="card">
                        <div class="card-header">
                            <span class="card-icon">🧂</span>
                            <span class="card-label">Kadar Garam</span>
                        </div>
                        <div class="question">
                            <div class="q-body">
                                <div class="q-text">Berapa kadar <strong>garam / natrium</strong> dalam produk anda?</div>
                                <div class="q-input">
                                    <div class="input-wrapper">
                                        <input type="number" id="input-garam" min="0" step="0.01" placeholder="0.00">
                                        <span class="input-unit">mg / 100 ml</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button class="btn btn-primary" onclick="submitStep(3)">
                        Lanjutkan
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </button>
                </div>

                <!-- Step 4: Lemak Jenuh -->
                <div class="step" id="step4">
                    <div class="card">
                        <div class="card-header">
                            <span class="card-icon">🥑</span>
                            <span class="card-label">Kadar Lemak Jenuh</span>
                        </div>
                        <div class="question">
                            <div class="q-body">
                                <div class="q-text">Berapa kadar <strong>lemak jenuh</strong> dalam produk anda?</div>
                                <div class="q-input">
                                    <div class="input-wrapper">
                                        <input type="number" id="input-lemak" min="0" step="0.01" placeholder="0.00">
                                        <span class="input-unit">g / 100 ml</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button class="btn btn-accent" onclick="submitStep(4)">
                        Lihat Hasil
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                </div>

                <!-- Hasil -->
                <div class="step" id="step-result">
                    <div class="result-card">
                        <div class="result-header">
                            <h2>Hasil Analisis</h2>
                            <p>Produk anda berada dalam kategori level:</p>
                        </div>
                        <div class="result-label-box">
                            <div class="canvas-wrapper">
                                <canvas id="nutri-label" width="1080" height="280"></canvas>
                            </div>
                        </div>
                    </div>

                    <div class="result-detail" id="result-detail"></div>

                    <p style="font-size: 0.85rem; color: #6b7280; text-align: center; margin-top: 25px; margin-bottom: 20px; padding: 0 15px; line-height: 1.4;">
                        *Hasil Nutri-Level yang ditetapkan berdasarkan perhitungan kandungan gula, garam (natrium), dan lemak jenuh pada kalkulator ini menjadi tanggung jawab pelaku usaha.
                    </p>

                    <div class="result-actions">
                        <button class="btn btn-primary" onclick="downloadLabel()">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                            Unduh Label
                        </button>
                        <button class="btn btn-outline" onclick="resetForm()">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
                            Hitung Ulang
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <footer class="footer">
            Kalkulator Nutri-Level &copy; {{ date('Y') }}
        </footer>
    </div>
@endsection
