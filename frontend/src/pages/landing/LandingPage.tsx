import { Link } from 'react-router-dom'

const whatsapp = '5551999331577'
const email = 'profitnessteutonia@yahoo.com.br'

const servicos = [
  { title: 'Caminhada', desc: 'Todos os níveis de condicionamento para iniciantes.', emoji: '🚶' },
  { title: 'Corrida', desc: 'Desde iniciantes até alta performance.', emoji: '🏃' },
  { title: 'Ciclismo', desc: 'Acompanhamento completo para treinos de ciclismo.', emoji: '🚴' },
  { title: 'Condicionamento', desc: 'Preparação física para sua prática favorita.', emoji: '💪' },
  { title: 'Personal', desc: 'Acompanhamento em qualquer lugar.', emoji: '🎯' },
  { title: 'Musculação', desc: 'Sala completa e acompanhamento para seu treino.', emoji: '🏋️' },
]

const destaques = [
  { label: 'Corrida & caminhada', desc: 'Treinos em grupo e planilhas' },
  { label: 'Planilhas personalizadas', desc: 'Sua evolução na palma da mão' },
  { label: 'Presencial e virtual', desc: 'Treine onde e quando puder' },
  { label: 'Teutônia, RS', desc: 'Atendimento na sua cidade' },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-brand-tertiary bg-brand-secondary/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/assets/logo-assessoria-profitness.png"
              alt="Academia Pró Fitness"
              className="h-12 w-auto"
            />
            <div>
              <span className="block text-lg font-bold leading-tight text-brand-white">
                Assessoria Pró Fitness
              </span>
              <span className="block text-xs text-brand-grey-soft">Corrida · Treino · Saúde</span>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 sm:flex">
            <a href="#servicos" className="text-sm text-brand-grey-soft hover:text-brand-white transition-colors">
              Serviços
            </a>
            <a href="#planos" className="text-sm text-brand-grey-soft hover:text-brand-white transition-colors">
              Planos
            </a>
            <a href="#contato" className="text-sm text-brand-grey-soft hover:text-brand-white transition-colors">
              Contato
            </a>
            <Link
              to="/login"
              className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-medium text-white hover:bg-brand-primary-hover transition-colors"
            >
              Área do Aluno
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero — mensagem imediata */}
      <section className="relative overflow-hidden bg-brand-dark text-brand-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-60" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-brand-primary">
              Vem correr... vem treinar
            </p>
            <h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Assessoria de corrida e treino em Teutônia
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-brand-grey-soft sm:text-xl">
              Planilhas personalizadas, treinos acompanhados e acompanhamento presencial ou à distância.
              Sua evolução começa aqui.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3.5 text-base font-semibold text-white hover:bg-brand-primary-hover transition-colors shadow-lg shadow-brand-primary/25"
              >
                Agendar semana experimental grátis
              </a>
              <a href="#planos" className="text-brand-grey-soft hover:text-brand-white transition-colors text-sm font-medium">
                Ver planos →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa: O que você encontra — identificação imediata */}
      <section className="border-b border-brand-light-alt bg-brand-light py-8">
        <div className="mx-auto max-w-6xl px-4">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-brand-muted">
            O que você encontra aqui
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destaques.map((d) => (
              <div key={d.label} className="flex flex-col items-center text-center">
                <span className="mb-1 block font-bold text-brand-secondary">{d.label}</span>
                <span className="text-sm text-brand-grey">{d.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visão e Missão */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-brand-muted">
            Nossa proposta
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-brand-light-alt bg-brand-light p-8 sm:p-10">
              <h2 className="mb-4 text-xl font-bold text-brand-secondary">Nossa Visão</h2>
              <p className="leading-relaxed text-brand-grey">
                A cada dia as pessoas precisam mais encontrar uma alternativa saudável para dispersar
                todo o estresse diário e melhorar seu estado de espírito e de saúde. É através da
                atividade física promovida de forma prazerosa, num ambiente familiar e sociável, que
                cada indivíduo conseguirá atingir seu equilíbrio perfeito em todos os âmbitos.
              </p>
            </div>
            <div className="rounded-2xl border border-brand-light-alt bg-brand-light p-8 sm:p-10">
              <h2 className="mb-4 text-xl font-bold text-brand-secondary">Nossa Missão</h2>
              <p className="leading-relaxed text-brand-grey">
                Melhorar a qualidade de vida das pessoas através do exercício físico, trazendo
                efeitos positivos para sua rotina pessoal, profissional e familiar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="bg-brand-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-brand-muted">
            Serviços
          </p>
          <h2 className="mb-12 text-center text-2xl font-bold text-brand-secondary sm:text-3xl">
            O que a gente oferece
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicos.map((s) => (
              <div
                key={s.title}
                className="group rounded-2xl border border-brand-light-alt bg-white p-6 shadow-sm transition hover:shadow-md hover:border-brand-primary/20"
              >
                <span className="mb-3 block text-2xl" aria-hidden>{s.emoji}</span>
                <h3 className="mb-2 font-semibold text-brand-secondary group-hover:text-brand-primary transition-colors">{s.title}</h3>
                <p className="text-sm leading-relaxed text-brand-grey">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planos */}
      <section id="planos" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-brand-muted">
            Planos
          </p>
          <h2 className="mb-12 text-center text-2xl font-bold text-brand-secondary sm:text-3xl">
            Escolha como treinar
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border-2 border-brand-primary bg-white p-8 text-center shadow-lg shadow-brand-primary/10">
              <h3 className="mb-2 font-bold text-brand-secondary">Planos Academia</h3>
              <p className="mb-4 text-sm text-brand-grey">Trimestral, Semestral e Anual</p>
              <p className="mb-6 font-semibold text-brand-primary">Consulte valores</p>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block w-full rounded-lg bg-brand-primary py-3 text-sm font-medium text-white hover:bg-brand-primary-hover transition-colors"
              >
                Consultar
              </a>
            </div>
            <div className="rounded-2xl border border-brand-light-alt bg-white p-8 text-center transition hover:border-brand-primary/30">
              <h3 className="mb-2 font-bold text-brand-secondary">Treinamento Virtual</h3>
              <p className="mb-4 text-sm text-brand-grey">Planilhas mensais à distância</p>
              <p className="mb-6 font-semibold text-brand-primary">Consulte valores</p>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block w-full rounded-lg border-2 border-brand-primary py-3 text-sm font-medium text-brand-primary hover:bg-brand-primary hover:text-white transition-colors"
              >
                Consultar
              </a>
            </div>
            <div className="rounded-2xl border border-brand-light-alt bg-white p-8 text-center transition hover:border-brand-primary/30">
              <h3 className="mb-2 font-bold text-brand-secondary">Assessoria de Corrida</h3>
              <p className="mb-4 text-sm text-brand-grey">Presencial e Virtual</p>
              <p className="mb-6 font-semibold text-brand-primary">Consulte valores</p>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block w-full rounded-lg border-2 border-brand-primary py-3 text-sm font-medium text-brand-primary hover:bg-brand-primary hover:text-white transition-colors"
              >
                Consultar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="bg-brand-secondary py-16 sm:py-20 text-brand-white">
        <div className="mx-auto max-w-6xl px-4">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-brand-grey-mid">
            Contato
          </p>
          <h2 className="mb-6 text-center text-2xl font-bold sm:text-3xl">
            Agende sua semana experimental
          </h2>
          <p className="mb-10 max-w-2xl mx-auto text-center text-brand-grey-soft leading-relaxed">
            Conheça nossos treinos sem compromisso. É só entrar em contato e agendar.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-4 font-medium text-white hover:bg-brand-primary-hover transition-colors"
            >
              WhatsApp (51) 99933-1577
            </a>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-4 hover:bg-white/20 transition-colors"
            >
              {email}
            </a>
          </div>
          <p className="mt-10 text-center text-sm text-brand-grey-mid">
            Rua 6 norte, 89 — Centro Administrativo, Teutônia — RS
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-brand-light-alt bg-brand-light py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-brand-grey">
          © {new Date().getFullYear()} Assessoria Pró Fitness. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  )
}
