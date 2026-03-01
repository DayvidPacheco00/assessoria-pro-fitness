import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useAuth } from '../../contexts/AuthContext'
import {
  fetchAssessments,
  createAssessment,
  uploadAssessmentPhoto,
  type PhysicalAssessment,
} from '../../services/assessmentsApi'

const API_BASE = import.meta.env.VITE_API_URL?.replace('/api/v1', '') || 'http://localhost:8000'

export function EvaluationPage() {
  const { user, logout } = useAuth()
  const [assessments, setAssessments] = useState<PhysicalAssessment[]>([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState({
    assessment_date: new Date().toISOString().slice(0, 10),
    weight_kg: '',
    height_cm: '',
    body_fat_percent: '',
    waist_cm: '',
    chest_cm: '',
    hip_cm: '',
    arm_cm: '',
    thigh_cm: '',
    notes: '',
  })

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchAssessments()
        setAssessments(data)
      } catch {
        setAssessments([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      const payload = {
        assessment_date: form.assessment_date,
        weight_kg: form.weight_kg ? parseFloat(form.weight_kg) : null,
        height_cm: form.height_cm ? parseFloat(form.height_cm) : null,
        body_fat_percent: form.body_fat_percent ? parseFloat(form.body_fat_percent) : null,
        waist_cm: form.waist_cm ? parseFloat(form.waist_cm) : null,
        chest_cm: form.chest_cm ? parseFloat(form.chest_cm) : null,
        hip_cm: form.hip_cm ? parseFloat(form.hip_cm) : null,
        arm_cm: form.arm_cm ? parseFloat(form.arm_cm) : null,
        thigh_cm: form.thigh_cm ? parseFloat(form.thigh_cm) : null,
        notes: form.notes || null,
      }
      const created = await createAssessment(payload)
      setAssessments((prev) => [created, ...prev])
      setFormOpen(false)
      setForm({
        assessment_date: new Date().toISOString().slice(0, 10),
        weight_kg: '',
        height_cm: '',
        body_fat_percent: '',
        waist_cm: '',
        chest_cm: '',
        hip_cm: '',
        arm_cm: '',
        thigh_cm: '',
        notes: '',
      })
    } catch (err) {
      console.error(err)
    }
  }

  async function handlePhotoUpload(assessmentId: number, file: File, type: 'before' | 'after') {
    try {
      await uploadAssessmentPhoto(assessmentId, file, type)
      const data = await fetchAssessments()
      setAssessments(data)
    } catch (err) {
      console.error(err)
    }
  }

  const chartData = assessments
    .filter((a) => a.weight_kg != null || a.waist_cm != null || a.body_fat_percent != null)
    .map((a) => ({
      date: new Date(a.assessment_date).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
      }),
      peso: a.weight_kg,
      cintura: a.waist_cm,
      gordura: a.body_fat_percent,
    }))
    .reverse()

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-brand-light-alt bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/aluno" className="flex items-center gap-3">
            <img
              src="/assets/logo-assessoria-profitness.png"
              alt="Academia Pró Fitness"
              className="h-10 w-auto"
            />
            <h1 className="text-xl font-bold text-brand-secondary">Avaliação Física</h1>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/aluno" className="text-sm text-slate-500 hover:text-brand-primary">
              Treinos
            </Link>
            <span className="text-sm text-slate-600">{user?.name}</span>
            <button
              type="button"
              onClick={logout}
              className="text-sm text-slate-500 hover:text-slate-700"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Minha evolução</h2>
          <button
            type="button"
            onClick={() => setFormOpen(!formOpen)}
            className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-medium text-white hover:bg-brand-primary-hover"
          >
            {formOpen ? 'Cancelar' : 'Nova avaliação'}
          </button>
        </div>

        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="mb-4 font-semibold text-brand-secondary">Registrar avaliação</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="mb-1 block text-sm text-slate-600">Data</label>
                <input
                  type="date"
                  value={form.assessment_date}
                  onChange={(e) => setForm((f) => ({ ...f, assessment_date: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-slate-600">Peso (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={form.weight_kg}
                  onChange={(e) => setForm((f) => ({ ...f, weight_kg: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-slate-600">Altura (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={form.height_cm}
                  onChange={(e) => setForm((f) => ({ ...f, height_cm: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-slate-600">% Gordura</label>
                <input
                  type="number"
                  step="0.1"
                  value={form.body_fat_percent}
                  onChange={(e) => setForm((f) => ({ ...f, body_fat_percent: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-slate-600">Cintura (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={form.waist_cm}
                  onChange={(e) => setForm((f) => ({ ...f, waist_cm: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-slate-600">Peito (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={form.chest_cm}
                  onChange={(e) => setForm((f) => ({ ...f, chest_cm: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="mb-1 block text-sm text-slate-600">Observações</label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
                rows={2}
              />
            </div>
            <button
              type="submit"
              className="mt-4 rounded-lg bg-brand-primary px-4 py-2 text-sm font-medium text-white hover:bg-brand-primary-hover"
            >
              Salvar
            </button>
          </form>
        )}

        {chartData.length > 0 && (
          <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 font-semibold text-brand-secondary">Gráfico de evolução</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0' }}
                    formatter={(value: number | undefined) => [value != null ? value.toFixed(1) : '-', '']}
                  />
                  <Legend />
                  {chartData.some((d) => d.peso != null) && (
                    <Line
                      type="monotone"
                      dataKey="peso"
                      name="Peso (kg)"
                      stroke="#E61919"
                      strokeWidth={2}
                      dot={{ fill: '#E61919' }}
                    />
                  )}
                  {chartData.some((d) => d.cintura != null) && (
                    <Line
                      type="monotone"
                      dataKey="cintura"
                      name="Cintura (cm)"
                      stroke="#101214"
                      strokeWidth={2}
                      dot={{ fill: '#101214' }}
                    />
                  )}
                  {chartData.some((d) => d.gordura != null) && (
                    <Line
                      type="monotone"
                      dataKey="gordura"
                      name="% Gordura"
                      stroke="#8F8FA8"
                      strokeWidth={2}
                      dot={{ fill: '#8F8FA8' }}
                    />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {loading ? (
          <p className="text-slate-500">Carregando avaliações...</p>
        ) : assessments.length === 0 && !formOpen ? (
          <p className="text-slate-500">
            Nenhuma avaliação registrada. Clique em &quot;Nova avaliação&quot; para começar.
          </p>
        ) : (
          <div className="space-y-4">
            <h3 className="font-semibold text-brand-secondary">Histórico</h3>
            {assessments.map((a) => (
              <div
                key={a.id}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-medium text-slate-800">
                    {new Date(a.assessment_date).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="mb-4 grid gap-2 sm:grid-cols-3">
                  {a.weight_kg != null && (
                    <span className="text-sm text-slate-600">Peso: {a.weight_kg} kg</span>
                  )}
                  {a.bmi != null && (
                    <span className="text-sm text-slate-600">IMC: {a.bmi}</span>
                  )}
                  {a.body_fat_percent != null && (
                    <span className="text-sm text-slate-600">Gordura: {a.body_fat_percent}%</span>
                  )}
                  {a.waist_cm != null && (
                    <span className="text-sm text-slate-600">Cintura: {a.waist_cm} cm</span>
                  )}
                </div>
                <div className="flex gap-4">
                  <div>
                    <label className="mb-1 block text-xs text-slate-500">Foto antes</label>
                    {a.photos?.find((p) => p.type === 'before') ? (
                      <img
                        src={`${API_BASE}/storage/${a.photos.find((p) => p.type === 'before')!.path}`}
                        alt="Antes"
                        className="h-24 w-24 rounded-lg object-cover"
                      />
                    ) : (
                      <label className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-slate-300 text-xs text-slate-500 hover:border-brand-primary">
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0]
                            if (f) handlePhotoUpload(a.id, f, 'before')
                          }}
                        />
                        Upload
                      </label>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-500">Foto depois</label>
                    {a.photos?.find((p) => p.type === 'after') ? (
                      <img
                        src={`${API_BASE}/storage/${a.photos.find((p) => p.type === 'after')!.path}`}
                        alt="Depois"
                        className="h-24 w-24 rounded-lg object-cover"
                      />
                    ) : (
                      <label className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-slate-300 text-xs text-slate-500 hover:border-brand-primary">
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0]
                            if (f) handlePhotoUpload(a.id, f, 'after')
                          }}
                        />
                        Upload
                      </label>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
