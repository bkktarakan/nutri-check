<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class NutriLevelRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'pemanis' => 'required|in:ya,tidak',
            'jenis_pemanis' => 'nullable|required_if:pemanis,ya|in:alami,buatan',
            'gula' => 'required|numeric|min:0',
            'garam' => 'required|numeric|min:0',
            'lemak' => 'required|numeric|min:0',
        ];
    }

    public function messages(): array
    {
        return [
            'pemanis.required' => 'Silakan pilih apakah produk menggunakan pemanis.',
            'pemanis.in' => 'Pilihan pemanis tidak valid.',
            'jenis_pemanis.required_if' => 'Silakan pilih jenis pemanis yang digunakan.',
            'jenis_pemanis.in' => 'Jenis pemanis tidak valid.',
            'gula.required' => 'Silakan masukkan kadar gula.',
            'gula.numeric' => 'Kadar gula harus berupa angka.',
            'gula.min' => 'Kadar gula tidak boleh negatif.',
            'garam.required' => 'Silakan masukkan kadar garam.',
            'garam.numeric' => 'Kadar garam harus berupa angka.',
            'garam.min' => 'Kadar garam tidak boleh negatif.',
            'lemak.required' => 'Silakan masukkan kadar lemak jenuh.',
            'lemak.numeric' => 'Kadar lemak jenuh harus berupa angka.',
            'lemak.min' => 'Kadar lemak jenuh tidak boleh negatif.',
        ];
    }
}
