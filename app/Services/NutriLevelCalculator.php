<?php

namespace App\Services;

class NutriLevelCalculator
{
    private const GRADE_LETTERS = ['A', 'B', 'C', 'D'];

    public function calculate(array $data): array
    {
        $sweetenerType = $data['pemanis'] === 'ya' ? $data['jenis_pemanis'] : null;
        $sugarGrade = $this->getSugarGrade($data['gula'], $sweetenerType);
        $saltGrade = $this->getSaltGrade($data['garam']);
        $fatGrade = $this->getFatGrade($data['lemak']);

        $sugarPct = $data['gula'];
        $saltPct = $data['garam'];
        $fatPct = $data['lemak'];

        $components = [
            ['name' => 'gula', 'grade' => $sugarGrade, 'pct' => $sugarPct, 'value' => $data['gula'], 'unit' => 'g/100ml'],
            ['name' => 'garam', 'grade' => $saltGrade, 'pct' => $saltPct, 'value' => $data['garam'], 'unit' => 'mg/100ml'],
            ['name' => 'lemak jenuh', 'grade' => $fatGrade, 'pct' => $fatPct, 'value' => $data['lemak'], 'unit' => 'g/100ml'],
        ];

        usort($components, function ($a, $b) {
            if ($b['grade'] !== $a['grade']) {
                return $b['grade'] - $a['grade'];
            }
            return $b['pct'] <=> $a['pct'];
        });

        $dominant = $components[0];

        return [
            'finalGrade' => $dominant['grade'],
            'finalLetter' => $this->gradeLetter($dominant['grade']),
            'percentage' => $dominant['pct'],
            'component' => $dominant['name'],
            'details' => [
                ['name' => 'Gula', 'grade' => $sugarGrade, 'letter' => $this->gradeLetter($sugarGrade), 'value' => $data['gula'], 'unit' => 'g/100ml', 'pct' => $sugarPct],
                ['name' => 'Garam', 'grade' => $saltGrade, 'letter' => $this->gradeLetter($saltGrade), 'value' => $data['garam'], 'unit' => 'mg/100ml', 'pct' => $saltPct],
                ['name' => 'Lemak Jenuh', 'grade' => $fatGrade, 'letter' => $this->gradeLetter($fatGrade), 'value' => $data['lemak'], 'unit' => 'g/100ml', 'pct' => $fatPct],
            ],
        ];
    }

    public function getSugarGrade(float $sugar, ?string $sweetenerType): int
    {
        $grade = match (true) {
            $sugar <= 1 => 1,
            $sugar <= 5 => 2,
            $sugar <= 10 => 3,
            default => 4,
        };

        // Level A: no added sweetener (natural or artificial) allowed.
        if ($grade === 1 && $sweetenerType !== null) {
            $grade = $sweetenerType === 'alami' ? 2 : 3;
        }

        // Level B: only natural sweetener allowed; artificial forces at least C.
        if ($grade === 2 && $sweetenerType === 'buatan') {
            $grade = 3;
        }

        return $grade;
    }

    public function getSaltGrade(float $salt): int
    {
        if ($salt <= 5) return 1;
        if ($salt <= 120) return 2;
        if ($salt <= 500) return 3;
        return 4;
    }

    public function getFatGrade(float $fat): int
    {
        if ($fat <= 0.7) return 1;
        if ($fat <= 1.2) return 2;
        if ($fat <= 2.8) return 3;
        return 4;
    }

    private function gradeLetter(int $index): string
    {
        return self::GRADE_LETTERS[$index - 1];
    }
}
