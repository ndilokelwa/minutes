import { FormEvent, useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  FileCheck2,
  FileClock,
  Globe2,
  LockKeyhole,
  Menu,
  PenLine,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react'

type Language = 'pt' | 'en'
type Currency = 'EUR' | 'AOA'
type ModalKind = 'company' | 'login' | null

const copy = {
  pt: {
    nav: ['Produto', 'Como funciona', 'Planos'],
    login: 'Entrar',
    create: 'Criar empresa',
    eyebrow: 'Gestão de actas para equipas modernas',
    heroTitleA: 'Decisões que',
    heroTitleB: 'ficam.',
    heroText:
      'Crie, aprove e arquive actas oficiais num só lugar. Menos burocracia, mais clareza e uma memória institucional sempre acessível.',
    start: 'Começar gratuitamente',
    seeHow: 'Ver como funciona',
    noCard: 'Sem cartão de crédito',
    setup: 'Configuração em poucos minutos',
    trusted: 'Preparado para organizações em Angola e Portugal',
    productTag: 'Uma única fonte de verdade',
    productTitle: 'Da reunião à acta assinada, sem perder o fio.',
    productText:
      'Um fluxo claro para transformar conversas em decisões formais, com responsabilidades e prazos visíveis para todos.',
    steps: [
      ['Prepare', 'Use uma estrutura consistente e adicione participantes, agenda e documentos.'],
      ['Decida', 'Registe deliberações, votos e responsáveis enquanto a reunião acontece.'],
      ['Formalize', 'Reveja, aprove e mantenha cada versão pronta para consulta e auditoria.'],
    ],
    controlTag: 'Controlo sem complexidade',
    controlTitle: 'A informação certa, para a pessoa certa.',
    controlText:
      'Organize várias empresas e equipas sem misturar dados. Cada organização tem o seu espaço, utilizadores e histórico.',
    controlFeatures: [
      ['Multi-tenant por natureza', 'Espaços independentes para cada empresa.'],
      ['Permissões por função', 'Acesso preparado para administradores, secretários e participantes.'],
      ['Histórico rastreável', 'Versões, aprovações e actividades num só registo.'],
      ['PT e EN', 'Uma experiência pronta para equipas bilingues.'],
    ],
    pricingTag: 'Planos transparentes',
    pricingTitle: 'Comece simples. Cresça quando precisar.',
    pricingText: 'Preços mensais indicativos. Cancele ou altere o plano quando quiser.',
    month: '/mês',
    popular: 'Mais escolhido',
    select: 'Escolher plano',
    talk: 'Falar connosco',
    priceFoot: 'Os valores finais e impostos aplicáveis serão confirmados antes do pagamento.',
    paymentsTitle: 'Pagamentos locais e globais, preparados para integrar.',
    paymentsText:
      'A arquitectura prevê várias formas de pagamento para servir clientes em Angola e Portugal.',
    soon: 'Em breve',
    ctaTitle: 'A próxima decisão merece ficar bem registada.',
    ctaText: 'Crie o espaço da sua empresa e prepare a primeira acta em poucos minutos.',
    footerText: 'Actas oficiais, decisões claras.',
    legal: ['Privacidade', 'Termos', 'Segurança'],
    copyright: '© 2026 Acta. Todos os direitos reservados.',
    modalCompanyTitle: 'Crie o espaço da sua empresa',
    modalCompanyText: 'Comece gratuitamente. Pode escolher outro plano mais tarde.',
    modalLoginTitle: 'Bem-vindo de volta',
    modalLoginText: 'Entre para continuar para o dashboard.',
    companyName: 'Nome da empresa',
    workEmail: 'Email profissional',
    country: 'País',
    password: 'Palavra-passe',
    continue: 'Continuar',
    enterDashboard: 'Entrar no dashboard',
    terms: 'Ao continuar, concorda com os Termos e a Política de Privacidade.',
    successCompany: 'Espaço criado! O onboarding será ligado ao backend Django.',
    successLogin: 'Login validado! A autenticação será ligada ao backend Django.',
  },
  en: {
    nav: ['Product', 'How it works', 'Pricing'],
    login: 'Log in',
    create: 'Create company',
    eyebrow: 'Minutes management for modern teams',
    heroTitleA: 'Decisions that',
    heroTitleB: 'last.',
    heroText:
      'Create, approve and archive official minutes in one place. Less admin, more clarity and an institutional memory that is always accessible.',
    start: 'Start for free',
    seeHow: 'See how it works',
    noCard: 'No credit card required',
    setup: 'Set up in a few minutes',
    trusted: 'Built for organizations in Angola and Portugal',
    productTag: 'One source of truth',
    productTitle: 'From meeting to signed minutes, without losing context.',
    productText:
      'A clear workflow to turn conversations into formal decisions, with owners and deadlines visible to everyone.',
    steps: [
      ['Prepare', 'Use a consistent structure and add attendees, agenda items and documents.'],
      ['Decide', 'Capture resolutions, votes and owners while the meeting happens.'],
      ['Formalize', 'Review, approve and keep every version ready for reference and audit.'],
    ],
    controlTag: 'Control without complexity',
    controlTitle: 'The right information, for the right person.',
    controlText:
      'Manage multiple companies and teams without mixing data. Each organization gets its own space, users and history.',
    controlFeatures: [
      ['Multi-tenant by design', 'Independent spaces for every company.'],
      ['Role-based permissions', 'Access for administrators, secretaries and attendees.'],
      ['Traceable history', 'Versions, approvals and activity in one record.'],
      ['PT and EN', 'An experience ready for bilingual teams.'],
    ],
    pricingTag: 'Transparent pricing',
    pricingTitle: 'Start simple. Scale when you need to.',
    pricingText: 'Indicative monthly prices. Cancel or change plans at any time.',
    month: '/month',
    popular: 'Most popular',
    select: 'Choose plan',
    talk: 'Talk to us',
    priceFoot: 'Final amounts and applicable taxes will be confirmed before payment.',
    paymentsTitle: 'Local and global payments, ready to integrate.',
    paymentsText:
      'The architecture anticipates multiple payment methods to serve customers in Angola and Portugal.',
    soon: 'Coming soon',
    ctaTitle: 'Your next decision deserves a proper record.',
    ctaText: 'Create your company workspace and prepare your first minutes in just a few minutes.',
    footerText: 'Official minutes, clear decisions.',
    legal: ['Privacy', 'Terms', 'Security'],
    copyright: '© 2026 Acta. All rights reserved.',
    modalCompanyTitle: 'Create your company workspace',
    modalCompanyText: 'Start for free. You can choose another plan later.',
    modalLoginTitle: 'Welcome back',
    modalLoginText: 'Log in to continue to your dashboard.',
    companyName: 'Company name',
    workEmail: 'Work email',
    country: 'Country',
    password: 'Password',
    continue: 'Continue',
    enterDashboard: 'Open dashboard',
    terms: 'By continuing, you agree to our Terms and Privacy Policy.',
    successCompany: 'Workspace created! Onboarding will connect to the Django backend.',
    successLogin: 'Login validated! Authentication will connect to the Django backend.',
  },
} as const

const plans = {
  pt: [
    { name: 'Free', desc: 'Para experimentar sem compromisso.', prices: { EUR: '0', AOA: '0' }, features: ['1 empresa', 'Até 3 utilizadores', '5 actas por mês'] },
    { name: 'Essencial', desc: 'Para uma empresa em crescimento.', prices: { EUR: '19', AOA: '19 000' }, features: ['1 empresa', 'Utilizadores ilimitados', 'Actas ilimitadas'] },
    { name: 'Crescimento', desc: 'Para grupos e equipas alargadas.', prices: { EUR: '49', AOA: '49 000' }, features: ['Até 3 empresas', 'Utilizadores ilimitados', 'Permissões avançadas'], popular: true },
    { name: 'Ilimitado', desc: 'Para estruturas sem fronteiras.', prices: { EUR: '99', AOA: '99 000' }, features: ['Empresas ilimitadas', 'Suporte prioritário', 'Integrações à medida'], enterprise: true },
  ],
  en: [
    { name: 'Free', desc: 'Try the essentials with no commitment.', prices: { EUR: '0', AOA: '0' }, features: ['1 company', 'Up to 3 users', '5 minutes per month'] },
    { name: 'Essential', desc: 'For one growing company.', prices: { EUR: '19', AOA: '19 000' }, features: ['1 company', 'Unlimited users', 'Unlimited minutes'] },
    { name: 'Growth', desc: 'For groups and larger teams.', prices: { EUR: '49', AOA: '49 000' }, features: ['Up to 3 companies', 'Unlimited users', 'Advanced permissions'], popular: true },
    { name: 'Unlimited', desc: 'For organizations without limits.', prices: { EUR: '99', AOA: '99 000' }, features: ['Unlimited companies', 'Priority support', 'Custom integrations'], enterprise: true },
  ],
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Acta home">
      <span className="brand-mark"><span /></span>
      <span>acta</span>
    </a>
  )
}

function App() {
  const [language, setLanguage] = useState<Language>('pt')
  const [currency, setCurrency] = useState<Currency>('EUR')
  const [modal, setModal] = useState<ModalKind>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const t = copy[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.body.style.overflow = modal ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [language, modal])

  const openModal = (kind: Exclude<ModalKind, null>) => {
    setSubmitted(false)
    setModal(kind)
    setMobileOpen(false)
  }

  const submitForm = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div id="top">
      <header className="site-header">
        <div className="shell nav-wrap">
          <Brand />
          <nav className={mobileOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
            <a href="#product" onClick={() => setMobileOpen(false)}>{t.nav[0]}</a>
            <a href="#workflow" onClick={() => setMobileOpen(false)}>{t.nav[1]}</a>
            <a href="#pricing" onClick={() => setMobileOpen(false)}>{t.nav[2]}</a>
          </nav>
          <div className="nav-actions">
            <button className="locale-button" onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')} aria-label="Change language">
              <Globe2 size={16} /> {language.toUpperCase()}
            </button>
            <button className="text-button desktop-action" onClick={() => openModal('login')}>{t.login}</button>
            <button className="primary-button small desktop-action" onClick={() => openModal('company')}>{t.create}</button>
            <button className="menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-grid" />
          <div className="shell hero-layout">
            <div className="hero-copy">
              <div className="eyebrow"><Sparkles size={15} /> {t.eyebrow}</div>
              <h1>{t.heroTitleA}<br /><em>{t.heroTitleB}</em></h1>
              <p>{t.heroText}</p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => openModal('company')}>{t.start}<ArrowUpRight size={18} /></button>
                <a className="secondary-button" href="#workflow">{t.seeHow}</a>
              </div>
              <div className="reassurance">
                <span><Check size={15} />{t.noCard}</span>
                <span><Check size={15} />{t.setup}</span>
              </div>
            </div>
            <div className="hero-visual" aria-label="Product dashboard preview">
              <div className="visual-glow" />
              <div className="app-window">
                <div className="app-sidebar">
                  <div className="mini-logo"><span /></div>
                  <button className="active"><FileCheck2 size={18} /></button>
                  <button><Building2 size={18} /></button>
                  <button><UsersRound size={18} /></button>
                </div>
                <div className="app-content">
                  <div className="app-topbar">
                    <div><span className="app-kicker">ACTAS</span><h3>{language === 'pt' ? 'As suas actas' : 'Your minutes'}</h3></div>
                    <button><Plus size={15} /> {language === 'pt' ? 'Nova acta' : 'New minutes'}</button>
                  </div>
                  <div className="stat-row">
                    <div><span>{language === 'pt' ? 'Este mês' : 'This month'}</span><strong>12</strong><small>+3</small></div>
                    <div><span>{language === 'pt' ? 'Por aprovar' : 'To approve'}</span><strong>04</strong><small className="neutral">—</small></div>
                    <div><span>{language === 'pt' ? 'Concluídas' : 'Completed'}</span><strong>28</strong><small>+8</small></div>
                  </div>
                  <div className="activity-card">
                    <div className="activity-head"><strong>{language === 'pt' ? 'Actas recentes' : 'Recent minutes'}</strong><Search size={15} /></div>
                    {[
                      [language === 'pt' ? 'Reunião de Direcção' : 'Board Meeting', '14 NOV', 'approved'],
                      [language === 'pt' ? 'Assembleia Geral' : 'General Assembly', '08 NOV', 'review'],
                      [language === 'pt' ? 'Comité Financeiro' : 'Finance Committee', '29 OUT', 'approved'],
                    ].map(([title, date, status]) => (
                      <div className="activity-row" key={title}>
                        <span className={`file-icon ${status}`}><FileClock size={17} /></span>
                        <div><strong>{title}</strong><small>{date} · {status === 'approved' ? (language === 'pt' ? 'Aprovada' : 'Approved') : (language === 'pt' ? 'Em revisão' : 'In review')}</small></div>
                        <span className={`status-pill ${status}`}>{status === 'approved' ? <Check size={12} /> : <PenLine size={12} />}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="floating-card approval-card"><span><CheckCircle2 size={18} /></span><div><strong>{language === 'pt' ? 'Acta aprovada' : 'Minutes approved'}</strong><small>{language === 'pt' ? 'Há poucos segundos' : 'A few seconds ago'}</small></div></div>
              <div className="floating-card people-card"><div className="avatars"><span>AM</span><span>JL</span><span>+6</span></div><small>{language === 'pt' ? 'Participantes' : 'Attendees'}</small></div>
            </div>
          </div>
          <div className="shell country-note"><span className="flag-badge">AO</span><span className="flag-badge">PT</span>{t.trusted}</div>
        </section>

        <section className="workflow section" id="workflow">
          <div className="shell">
            <div className="section-intro centered">
              <span className="section-tag">{t.productTag}</span>
              <h2>{t.productTitle}</h2>
              <p>{t.productText}</p>
            </div>
            <div className="steps-grid">
              {t.steps.map(([title, text], index) => {
                const Icon = [FileClock, PenLine, FileCheck2][index]
                return <article className="step-card" key={title}><div className="step-icon"><Icon /></div><span className="step-line" /><h3>{title}</h3><p>{text}</p></article>
              })}
            </div>
          </div>
        </section>

        <section className="control section" id="product">
          <div className="shell control-layout">
            <div className="control-copy">
              <span className="section-tag light">{t.controlTag}</span>
              <h2>{t.controlTitle}</h2>
              <p>{t.controlText}</p>
              <div className="feature-list">
                {t.controlFeatures.map(([title, text], index) => {
                  const Icon = [Building2, ShieldCheck, FileClock, Globe2][index]
                  return <div className="feature" key={title}><span><Icon size={20} /></span><div><strong>{title}</strong><p>{text}</p></div></div>
                })}
              </div>
            </div>
            <div className="tenant-visual">
              <div className="tenant-window">
                <div className="tenant-header"><div><span>{language === 'pt' ? 'ORGANIZAÇÕES' : 'ORGANIZATIONS'}</span><strong>{language === 'pt' ? 'Os seus espaços' : 'Your workspaces'}</strong></div><button><Plus size={16} /></button></div>
                {[
                  ['NS', 'Norte Sul, S.A.', language === 'pt' ? '12 membros' : '12 members', 'red'],
                  ['AV', 'Aurora Ventures', language === 'pt' ? '8 membros' : '8 members', 'slate'],
                  ['FL', 'Futura Labs', language === 'pt' ? '21 membros' : '21 members', 'cream'],
                ].map(([initials, name, members, color], i) => <div className={`tenant-row ${i === 0 ? 'selected' : ''}`} key={name}><span className={`tenant-avatar ${color}`}>{initials}</span><div><strong>{name}</strong><small>{members}</small></div>{i === 0 && <CheckCircle2 size={18} />}</div>)}
                <div className="security-note"><LockKeyhole size={16} /><span><strong>{language === 'pt' ? 'Dados isolados' : 'Isolated data'}</strong><small>{language === 'pt' ? 'Cada empresa tem um espaço independente.' : 'Each company has an independent workspace.'}</small></span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="pricing section" id="pricing">
          <div className="shell">
            <div className="pricing-heading">
              <div className="section-intro"><span className="section-tag">{t.pricingTag}</span><h2>{t.pricingTitle}</h2><p>{t.pricingText}</p></div>
              <div className="currency-toggle" aria-label="Currency"><button className={currency === 'EUR' ? 'active' : ''} onClick={() => setCurrency('EUR')}>EUR €</button><button className={currency === 'AOA' ? 'active' : ''} onClick={() => setCurrency('AOA')}>AOA Kz</button></div>
            </div>
            <div className="plans-grid">
              {plans[language].map((plan) => <article className={`plan-card ${plan.popular ? 'featured' : ''}`} key={plan.name}>
                {plan.popular && <span className="popular-label">{t.popular}</span>}
                <h3>{plan.name}</h3><p>{plan.desc}</p>
                <div className="price"><sup>{currency === 'EUR' ? '€' : 'Kz'}</sup><strong>{plan.prices[currency]}</strong><span>{t.month}</span></div>
                <button className={plan.popular ? 'primary-button full' : 'outline-button'} onClick={() => openModal('company')}>{plan.enterprise ? t.talk : t.select}</button>
                <ul>{plan.features.map(feature => <li key={feature}><Check size={16} />{feature}</li>)}</ul>
              </article>)}
            </div>
            <p className="price-foot">{t.priceFoot}</p>
          </div>
        </section>

        <section className="payments section">
          <div className="shell payment-layout">
            <div><span className="section-tag">{language === 'pt' ? 'Flexibilidade' : 'Flexibility'}</span><h2>{t.paymentsTitle}</h2><p>{t.paymentsText}</p></div>
            <div className="payment-grid">
              {['Visa / Mastercard', 'Apple Pay', 'PayPal', 'Google Pay', 'Multicaixa Express'].map((method, index) => <div className="payment-method" key={method}><span className="payment-icon">{index === 4 ? 'MCX' : index === 1 ? '●Pay' : index === 3 ? 'G Pay' : index === 2 ? 'P' : '••••'}</span><strong>{method}</strong><small>{t.soon}</small></div>)}
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="cta-orb one" /><div className="cta-orb two" />
          <div className="shell cta-content"><CircleDollarSign className="cta-icon" /><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p><button className="light-button" onClick={() => openModal('company')}>{t.start}<ArrowUpRight size={18} /></button></div>
        </section>
      </main>

      <footer><div className="shell footer-main"><div><Brand /><p>{t.footerText}</p></div><div className="footer-links">{t.legal.map(item => <a href="#top" key={item}>{item}</a>)}</div></div><div className="shell footer-bottom"><span>{t.copyright}</span><span>Luanda · Lisboa</span></div></footer>

      {modal && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setModal(null) }}>
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-close" onClick={() => setModal(null)} aria-label="Close"><X /></button>
          <Brand />
          {!submitted ? <>
            <div className="modal-heading"><h2 id="modal-title">{modal === 'company' ? t.modalCompanyTitle : t.modalLoginTitle}</h2><p>{modal === 'company' ? t.modalCompanyText : t.modalLoginText}</p></div>
            <form onSubmit={submitForm}>
              {modal === 'company' && <label>{t.companyName}<input required name="company" placeholder={language === 'pt' ? 'Ex.: Empresa, Lda.' : 'E.g. Company Ltd.'} /></label>}
              <label>{t.workEmail}<input required name="email" type="email" placeholder="nome@empresa.com" /></label>
              {modal === 'company' && <label>{t.country}<span className="select-wrap"><select name="country" defaultValue="AO"><option value="AO">Angola</option><option value="PT">Portugal</option></select><ChevronDown size={16} /></span></label>}
              {modal === 'login' && <label>{t.password}<input required name="password" type="password" placeholder="••••••••" minLength={6} /></label>}
              <button className="primary-button full" type="submit">{modal === 'company' ? t.continue : t.enterDashboard}<ArrowUpRight size={17} /></button>
            </form>
            <small className="modal-terms">{t.terms}</small>
          </> : <div className="success-state"><span><CheckCircle2 /></span><h2>{language === 'pt' ? 'Tudo pronto.' : 'All set.'}</h2><p>{modal === 'company' ? t.successCompany : t.successLogin}</p><button className="outline-button" onClick={() => setModal(null)}>OK</button></div>}
        </div>
      </div>}
    </div>
  )
}

export default App
