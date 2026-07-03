export function gradeIndex(letter) {
    return { A: 1, B: 2, C: 3, D: 4 }[letter];
}

export function gradeLetter(index) {
    return ['A', 'B', 'C', 'D'][index - 1];
}

export function getSugarGrade(sugar, sweetenerType) {
    var baseGrade;
    if (sugar <= 1) baseGrade = 1;
    else if (sugar <= 5) baseGrade = 2;
    else if (sugar <= 10) baseGrade = 3;
    else baseGrade = 4;

    var sweetenerFloor = 1;
    if (sweetenerType === 'alami') sweetenerFloor = 2;
    else if (sweetenerType === 'buatan') sweetenerFloor = 3;

    return Math.max(baseGrade, sweetenerFloor);
}

export function getSaltGrade(salt) {
    if (salt <= 5) return 1;
    if (salt <= 120) return 2;
    if (salt <= 500) return 3;
    return 4;
}

export function getFatGrade(fat) {
    if (fat <= 0.7) return 1;
    if (fat <= 1.2) return 2;
    if (fat <= 2.8) return 3;
    return 4;
}

export function calculate(data) {
    var sweetenerType = data.pemanis === 'ya' ? data.jenisPemanis : null;
    var sugarGrade = getSugarGrade(data.gula, sweetenerType);
    var saltGrade = getSaltGrade(data.garam);
    var fatGrade = getFatGrade(data.lemak);

    var sugarPct = data.gula;
    var saltPct = data.garam;
    var fatPct = data.lemak;

    var components = [
        { name: 'gula', grade: sugarGrade, pct: sugarPct, value: data.gula, unit: 'g/100ml' },
        { name: 'garam', grade: saltGrade, pct: saltPct, value: data.garam, unit: 'mg/100ml' },
        { name: 'lemak jenuh', grade: fatGrade, pct: fatPct, value: data.lemak, unit: 'g/100ml' }
    ];

    components.sort(function (a, b) {
        if (b.grade !== a.grade) return b.grade - a.grade;
        return b.pct - a.pct;
    });

    var dominant = components[0];

    return {
        finalGrade: dominant.grade,
        finalLetter: gradeLetter(dominant.grade),
        percentage: dominant.pct,
        component: dominant.name,
        details: [
            { name: 'Gula', grade: sugarGrade, letter: gradeLetter(sugarGrade), value: data.gula, unit: 'g/100ml', pct: sugarPct },
            { name: 'Garam', grade: saltGrade, letter: gradeLetter(saltGrade), value: data.garam, unit: 'mg/100ml', pct: saltPct },
            { name: 'Lemak Jenuh', grade: fatGrade, letter: gradeLetter(fatGrade), value: data.lemak, unit: 'g/100ml', pct: fatPct }
        ]
    };
}
