<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AssessmentPhoto extends Model
{
    use HasFactory;

    protected $fillable = ['physical_assessment_id', 'type', 'path'];

    public function physicalAssessment(): BelongsTo
    {
        return $this->belongsTo(PhysicalAssessment::class);
    }
}
