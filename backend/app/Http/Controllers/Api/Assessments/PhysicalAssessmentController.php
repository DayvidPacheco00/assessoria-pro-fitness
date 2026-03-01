<?php

namespace App\Http\Controllers\Api\Assessments;

use App\Http\Controllers\Controller;
use App\Models\PhysicalAssessment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\Response;

class PhysicalAssessmentController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $studentId = (int) $request->query('student_id', $user->id);

        $assessments = PhysicalAssessment::where('user_id', $studentId)
            ->with('photos')
            ->orderByDesc('assessment_date')
            ->get();

        return response()->json($assessments, Response::HTTP_OK);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'assessment_date' => 'required|date',
            'weight_kg' => 'nullable|numeric|min:0',
            'height_cm' => 'nullable|numeric|min:0',
            'body_fat_percent' => 'nullable|numeric|min:0|max:100',
            'chest_cm' => 'nullable|numeric|min:0',
            'waist_cm' => 'nullable|numeric|min:0',
            'hip_cm' => 'nullable|numeric|min:0',
            'arm_cm' => 'nullable|numeric|min:0',
            'thigh_cm' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        $user = $request->user();
        $studentId = (int) $request->input('student_id', $user->id);
        $canCreate = ($user->role === 'coach') || ($studentId === $user->id);

        if ($canCreate) {
            $validated['user_id'] = $studentId;
            if (isset($validated['weight_kg'], $validated['height_cm']) && $validated['height_cm'] > 0) {
                $validated['bmi'] = round($validated['weight_kg'] / (($validated['height_cm'] / 100) ** 2), 2);
            }
            $assessment = PhysicalAssessment::create($validated);
            return response()->json($assessment->load('photos'), Response::HTTP_CREATED);
        }

        return response()->json(['message' => 'Não autorizado'], Response::HTTP_FORBIDDEN);
    }

    public function uploadPhoto(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'photo' => 'required|image|max:5120',
            'type' => 'required|in:before,after',
        ]);

        $assessment = PhysicalAssessment::findOrFail($id);
        $user = $request->user();

        if ($assessment->user_id !== $user->id && $user->role !== 'coach') {
            return response()->json(['message' => 'Não autorizado'], Response::HTTP_FORBIDDEN);
        }

        $path = $request->file('photo')->store("assessments/{$assessment->id}", 'public');
        $photo = $assessment->photos()->create(['type' => $request->type, 'path' => $path]);

        return response()->json([
            'id' => $photo->id,
            'type' => $photo->type,
            'path' => $path,
            'url' => asset('storage/' . $path),
        ], Response::HTTP_CREATED);
    }
}
