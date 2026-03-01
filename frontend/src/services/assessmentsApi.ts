import api from './api'

export type AssessmentPhoto = {
  id: number
  type: string
  path: string
}

export type PhysicalAssessment = {
  id: number
  assessment_date: string
  weight_kg: number | null
  height_cm: number | null
  bmi: number | null
  body_fat_percent: number | null
  chest_cm: number | null
  waist_cm: number | null
  hip_cm: number | null
  arm_cm: number | null
  thigh_cm: number | null
  notes: string | null
  photos: AssessmentPhoto[]
}

export async function fetchAssessments(studentId?: number): Promise<PhysicalAssessment[]> {
  const params = studentId ? { student_id: studentId } : {}
  const { data } = await api.get<PhysicalAssessment[]>('/assessments', { params })
  return data
}

export async function createAssessment(
  payload: Partial<PhysicalAssessment> & { assessment_date: string },
  studentId?: number
): Promise<PhysicalAssessment> {
  const { data } = await api.post<PhysicalAssessment>('/assessments', {
    ...payload,
    student_id: studentId,
  })
  return data
}

export async function uploadAssessmentPhoto(
  assessmentId: number,
  file: File,
  type: 'before' | 'after'
): Promise<{ url: string }> {
  const formData = new FormData()
  formData.append('photo', file)
  formData.append('type', type)
  const { data } = await api.post<{ url: string }>(`/assessments/${assessmentId}/photos`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}
