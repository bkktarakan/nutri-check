var COLORS = {
    A: '#1A7D42',
    B: '#8CC63F',
    C: '#EDA200',
    D: '#C62828'
};

function roundRect(ctx, x, y, w, h, r, fill, stroke, lineW) {
    if (r > h / 2) r = h / 2;
    if (r > w / 2) r = w / 2;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineW || 1.5; ctx.stroke(); }
}

function pill(ctx, x, y, w, h, fill) {
    var r = h / 2;
    ctx.beginPath();
    ctx.arc(x + r, y + r, r, Math.PI * 0.5, Math.PI * 1.5);
    ctx.lineTo(x + w - r, y);
    ctx.arc(x + w - r, y + r, r, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.lineTo(x + r, y + h);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

function drawLabelHorizontal(result) {
    var canvas = document.getElementById('nutri-label');
    var scale = 3;
    var W = 460;
    var H = 160;
    canvas.width = W * scale;
    canvas.height = H * scale;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    var ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.clearRect(0, 0, W, H);

    var letters = ['A', 'B', 'C', 'D'];
    var colors = [COLORS.A, COLORS.B, COLORS.C, COLORS.D];
    var activeIdx = letters.indexOf(result.finalLetter);

    // ── Outer container ──
    roundRect(ctx, 0, 0, W, H, 20, '#FFFFFF', '#C8C8C8', 1.5);

    var pillX = 30;
    var pillY = 70;
    var pillH = 60;
    var pillW = 280;
    var blockW = pillW / 4;
    var pillCY = pillY + pillH / 2;

    // ── "NUTRI-LEVEL" header ──
    ctx.fillStyle = '#1A1A1A';
    ctx.font = '900 32px "Arial Black", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'transparent';
    ctx.fillText('NUTRI-LEVEL', W / 2, 35);

    // ── Inner pill with color blocks ──
    ctx.save();
    var pillR = pillH / 2;
    ctx.beginPath();
    ctx.arc(pillX + pillR, pillY + pillR, pillR, Math.PI * 0.5, Math.PI * 1.5);
    ctx.lineTo(pillX + pillW - pillR, pillY);
    ctx.arc(pillX + pillW - pillR, pillY + pillR, pillR, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.lineTo(pillX + pillR, pillY + pillH);
    ctx.closePath();
    ctx.clip();

    for (var i = 0; i < 4; i++) {
        ctx.fillStyle = colors[i];
        ctx.fillRect(pillX + i * blockW, pillY, blockW + 1, pillH);
    }

    for (var i = 0; i < 4; i++) {
        if (i === activeIdx) continue;
        var cx = pillX + i * blockW + blockW / 2;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '900 40px "Arial Black", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,0,0,0.2)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
        ctx.fillText(letters[i], cx, pillCY + 4);
    }
    ctx.restore();

    // ── Active grade circle (on top of everything) ──
    var activeCx = pillX + activeIdx * blockW + blockW / 2;
    var activeR = 40;

    ctx.save();
    ctx.beginPath();
    ctx.arc(activeCx, pillCY, activeR + 4, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(activeCx, pillCY, activeR, 0, Math.PI * 2);
    ctx.fillStyle = colors[activeIdx];
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 48px "Arial Black", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.fillText(letters[activeIdx], activeCx, pillCY + 4);
    ctx.restore();

    // ── Right info box ──
    var infoLeft = pillX + pillW + 20;
    var infoW = 100;
    var infoTop = 65;
    var infoH = 70;

    ctx.shadowColor = 'transparent';
    roundRect(ctx, infoLeft, infoTop, infoW, infoH, 12, '#FFFFFF', '#C8C8C8', 1.5);

    var infoCx = infoLeft + infoW / 2;
    ctx.fillStyle = '#1A1A1A';
    ctx.font = '900 22px "Arial Black", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    var pctText = (result && result.percentage !== undefined) ? result.percentage.toFixed(1) + '%' : '....%';
    ctx.fillText(pctText, infoCx, infoTop + 24);

    ctx.fillStyle = '#1A1A1A';
    ctx.font = 'bold 11px Arial, sans-serif';

    var comp = (result && result.component) ? result.component : 'gula/garam/\nlemak';
    if (comp.toLowerCase() === 'gula/garam/lemak' || comp.toLowerCase() === 'gula/garam/ lemak') {
        comp = 'gula/garam/\nlemak';
    }
    var lines = comp.split('\n');

    if (lines.length === 2) {
        ctx.fillText(lines[0], infoCx, infoTop + 45);
        ctx.fillText(lines[1], infoCx, infoTop + 58);
    } else {
        ctx.fillText(lines[0], infoCx, infoTop + 50);
    }
}

export function drawLabel(result) {
    drawLabelHorizontal(result);
}

export function downloadLabel() {
    var canvas = document.getElementById('nutri-label');
    var link = document.createElement('a');
    link.download = 'nutri-level-label.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}
