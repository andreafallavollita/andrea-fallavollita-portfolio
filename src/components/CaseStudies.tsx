import { useRef, useState, type ReactNode, type KeyboardEvent } from 'react'
import { BarChart3, Workflow, Calculator, Check, Maximize2, X, Plus, Database, FileSpreadsheet } from 'lucide-react'
import './CaseStudies.css'

const asset = (name: string) => `${import.meta.env.BASE_URL}images/case-studies/${name}.svg`
const studies = [
  {
    id: 'performance', name: 'Performance Control Platform', category: 'Marketing Analytics & Business Intelligence',
    repository: 'https://github.com/andreafallavollita5-cmyk/dynamica-dashboard',
    headline: "Tutti i dati aziendali. Un’unica piattaforma di controllo.", icon: BarChart3,
    description: 'Piattaforma centralizzata progettata per integrare dati provenienti da piattaforme pubblicitarie, CRM e sistemi di pianificazione, consentendo alle aziende di monitorare le performance e prendere decisioni attraverso un’unica interfaccia.',
    benefits: ['Centralizzazione dei dati', 'Monitoraggio dei KPI', 'Controllo degli investimenti pubblicitari', 'Riduzione del reporting manuale', 'Maggiore rapidità decisionale', 'Esportazione dei report'],
    tags: ['Python', 'Streamlit', 'API Ads', 'Reporting'],
    problem: 'Dati distribuiti tra piattaforme pubblicitarie, CRM e fogli di pianificazione rendono frammentata la lettura delle performance. Ricomporre manualmente le informazioni richiede passaggi ripetitivi e rende più difficile confrontare budget, spesa e lead.',
    solution: 'Una dashboard riunisce le fonti in una vista coerente: filtri temporali, indicatori sintetici e tabelle permettono di passare dalla panoramica al dettaglio delle campagne. Le esportazioni CSV ed Excel supportano la condivisione e l’analisi dei dati.',
    features: ['Integrazione dei dati da Google Ads, Meta Ads e CRM', 'Consultazione di budget, spesa, lead e CPL medio', 'Filtri per periodo e avanzamento rispetto al budget', 'Tabelle di dettaglio ed esportazioni CSV / Excel'],
    applications: 'Un approccio adattabile a team marketing, agenzie e funzioni commerciali che devono confrontare più fonti. Nuove integrazioni e KPI possono essere progettati in base ai sistemi e agli obiettivi del contesto aziendale.',
    note: 'Dalle fonti alla visione d’insieme · Un solo punto di controllo',
    gallery: [
      { file: 'performance-overview', label: 'Panoramica delle performance', alt: 'Dashboard dimostrativa: budget 24.000 euro, spesa 14.400 euro, 480 lead e CPL 30 euro, grafico e campagne sintetiche.' },
      { file: 'performance-campaigns', label: 'Campagne e controllo del budget', alt: 'Dettaglio dimostrativo di quattro campagne con budget, spesa, lead, CPL e avanzamento.' },
    ],
  },
  {
    id: 'lead', name: 'Lead Agentic Platform', category: 'Business Process & Workflow Automation',
    repository: 'https://github.com/andreafallavollita5-cmyk/agente-lead',
    headline: 'Dal dato al report, automaticamente.', icon: Workflow,
    description: 'Soluzione software progettata per automatizzare la raccolta, l’elaborazione e la distribuzione dei dati aziendali, trasformando attività manuali e ripetitive in un flusso operativo strutturato e programmabile.',
    benefits: ['Riduzione delle attività manuali', 'Generazione automatica dei report', 'Personalizzazione per destinatario', 'Standardizzazione dei dati', 'Configurazione delle regole commerciali', 'Distribuzione programmata via email'],
    tags: ['Python', 'Workflow Automation', 'Validazione dati', 'Excel'],
    problem: 'Raccogliere file, uniformare le colonne, verificare i dati e preparare report differenti per ogni destinatario può richiedere molte operazioni manuali. Formati eterogenei e passaggi ripetuti rendono il processo difficile da mantenere.',
    solution: 'Una pipeline Python organizza raccolta, mapping, normalizzazione e validazione. I dati elaborati alimentano report Excel per destinatario; regole configurabili e programmazione degli invii rendono il flusso ripetibile. La dimostrazione mantiene gli invii esterni disattivati.',
    features: ['Raccolta, mapping e normalizzazione dei dati in ingresso', 'Validazione ed elaborazione secondo regole configurate', 'Generazione di report Excel personalizzati per destinatario', 'Gestione dei destinatari e distribuzione email programmata'],
    applications: 'Lo stesso schema può essere adattato a reporting commerciale, consolidamento di dati operativi e distribuzione periodica di report ai team. Ogni adattamento richiede la definizione delle fonti, delle regole e dei destinatari.',
    note: 'Workflow a regole configurate · Invii demo disattivati',
    gallery: [
      { file: 'lead-workflow', label: 'Il workflow operativo', alt: 'Sei passaggi della pipeline: raccolta, mapping, validazione, report Excel, destinatari e distribuzione programmata. Modalità demo, invii disattivati.' },
      { file: 'lead-report', label: 'Report Excel dimostrativo', alt: 'Anteprima sintetica di un report Excel con canali, area, lead e stato di validazione, senza dati personali.' },
      { file: 'lead-rules', label: 'Mapping e destinatari', alt: 'Configurazione dimostrativa di mapping, regole e destinatari fittizi su dominio example.com. Invii disattivati.' },
    ],
  },
  {
    id: 'finance', name: 'Financial Intelligence', category: 'Financial Automation & Data Engineering',
    repository: 'https://github.com/andreafallavollita5-cmyk/financial-intelligence',
    headline: 'Bilanci in formati diversi. Un’unica analisi tracciabile.', icon: Calculator,
    description: 'Applicazione locale che importa bilanci aziendali in formati eterogenei, li normalizza in un modello unico, li riclassifica e calcola indicatori deterministici, mantenendo il collegamento di ogni valore con la cella di origine.',
    benefits: ['Importazione multi-formato', 'Mappatura rivedibile e spiegata', 'Riclassificazione finanziaria', 'Indicatori deterministici', 'Controlli di quadratura e anomalie', 'Export Excel e PowerPoint'],
    tags: ['Python', 'pandas', 'Streamlit', 'Plotly', 'pytest'],
    problem: 'I bilanci arrivano in formati diversi: tabelle Excel, schemi civilistici CEE, prospetti in migliaia, bilanci di verifica, XBRL. Uniformarli a mano per confrontare aziende ed esercizi è lento, soggetto a errori e rende difficile ricostruire da dove proviene ogni numero.',
    solution: 'Una pipeline Python riconosce il formato, normalizza numeri, scale e segni, mappa ogni voce su un piano canonico con regola e confidenza visibili e applica schemi di riclassificazione configurabili. Gli indicatori sono calcolati in modo deterministico: se manca un componente il risultato resta N/D, con il motivo.',
    features: ['Riconoscimento di XLSX/XLS/CSV, CEE civilistico, prospetti verticali, bilanci di verifica e XBRL', 'CE a valore aggiunto, SP finanziario e SP funzionale (CIN, PFN)', 'Quadrature patrimoniali, dare = avere, dati mancanti e divisioni per zero segnalati', 'Dashboard Streamlit, confronto tra aziende, export Excel e PowerPoint, 70 test automatici'],
    applications: 'Lo stesso approccio si adatta all’analisi di portafogli clienti, al confronto con i concorrenti e alla preparazione di report periodici. Nuovi formati e schemi si aggiungono tramite file di configurazione, senza modificare il motore di calcolo.',
    note: 'Elaborazione 100% locale · Nessuna API esterna',
    gallery: [
      { file: 'finance-reclass', label: 'Riclassificazione e indicatori', alt: 'Anteprima dimostrativa: ricavi 48.200 k€, EBITDA margin 14%, PFN/EBITDA 1,80x, ROE non disponibile e stato patrimoniale funzionale di un’azienda fittizia.' },
      { file: 'finance-import', label: 'Importazione multi-formato', alt: 'Quattro file sintetici in formati diversi riconosciuti automaticamente, con confidenza e mappatura delle voci verso il piano canonico.' },
      { file: 'finance-checks', label: 'Controlli e tracciabilità', alt: 'Controlli di quadratura con esito, anomalie segnalate e percorso dal valore dell’indicatore alla cella di origine nel file sintetico.' },
    ],
  },
]

export default function CaseStudies({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const [enlarged, setEnlarged] = useState<{ file: string; label: string; alt: string } | null>(null)
  function enlarge(item: NonNullable<typeof enlarged>, button: HTMLButtonElement) {
    opener.current = button
    setEnlarged(item)
    dialog.current?.showModal()
  }
  function close() { dialog.current?.close() }
  function keepFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return
    const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button, [tabindex="0"]'))
    const current = controls.indexOf(document.activeElement as HTMLElement)
    const next = event.shiftKey ? (current <= 0 ? controls.length - 1 : current - 1) : (current + 1) % controls.length
    if (controls[next]) { event.preventDefault(); controls[next].focus() }
  }
  return (
    <section className="cs-section" id="projects" aria-labelledby="cs-title">
      <div className="cs-shell">
        <header className="cs-header">
          <p className="cs-eyebrow">AI AUTOMATION CONSULTANT / PROGETTI SELEZIONATI</p>
          <h2 id="cs-title">Case Study <span>– Business Automation</span></h2>
          <p className="cs-intro">Soluzioni software e automazioni progettate per digitalizzare i processi aziendali, integrare i dati e migliorare l'efficienza operativa.</p>
          <div className="cs-disciplines"><span><Database size={17} /> Dati integrati</span><span><Workflow size={17} /> Processi connessi</span><span><FileSpreadsheet size={17} /> Reporting operativo</span></div>
        </header>

        <div className="cs-tig">{children}</div>

        {studies.map((study) => {
          const Icon = study.icon
          return <article className={`cs-study cs-${study.id}`} key={study.id} aria-labelledby={`${study.id}-title`}>
            <div className="cs-card-main">
              <div className="cs-copy">
                <p className="cs-category"><Icon size={20} aria-hidden="true" />{study.category}</p>
                <h3 id={`${study.id}-title`}>{study.name}</h3>
                <p className="cs-headline">{study.headline}</p>
                <p className="cs-description">{study.description}</p>
                <ul className="cs-benefits">{study.benefits.map(b => <li key={b}><Check size={16} aria-hidden="true" />{b}</li>)}</ul>
                <ul className="cs-tags" aria-label="Tecnologie">{study.tags.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className="cs-preview">
                <figure>
                  <button className="cs-image-button" onClick={e => enlarge(study.gallery[0]!, e.currentTarget)} aria-label={`Ingrandisci: ${study.gallery[0]!.label}`}>
                    <img src={asset(study.gallery[0]!.file)} alt={study.gallery[0]!.alt} width="1200" height="800" loading="lazy" />
                    <span className="cs-zoom"><Maximize2 size={15} /> Ingrandisci anteprima</span>
                  </button>
                  <figcaption>Dati sintetici a scopo dimostrativo.</figcaption>
                </figure>
                <p className="cs-preview-note">{study.note}</p>
              </div>
            </div>
            <details className="cs-details">
              <summary><span>Esplora il case study<span className="cs-sr-only">: {study.name}</span></span><Plus size={20} aria-hidden="true" /></summary>
              <div className="cs-detail-body">
                <div className="cs-detail-grid"><div><h4>Il problema aziendale</h4><p>{study.problem}</p></div><div><h4>La soluzione sviluppata</h4><p>{study.solution}</p></div></div>
                <div className="cs-detail-grid"><div><h4>Funzionalità principali</h4><ul>{study.features.map(f => <li key={f}>{f}</li>)}</ul></div><div><h4>Benefici per le aziende</h4><p>{study.benefits.join('. ')}. Benefici funzionali del progetto, senza stime di risparmio o risultati economici dichiarati.</p></div></div>
                <h4>Dentro la soluzione</h4>
                <p>Ricostruzioni dimostrative dell’interfaccia, basate sulle funzionalità descritte. Seleziona una schermata per leggerla nel dettaglio.</p>
                <div className="cs-gallery">{study.gallery.map(item => <figure key={item.file}>
                  <button className="cs-image-button" onClick={e => enlarge(item, e.currentTarget)} aria-label={`Ingrandisci: ${item.label}`}><img src={asset(item.file)} alt={item.alt} width="1200" height="800" loading="lazy" /><span className="cs-zoom"><Maximize2 size={15} />{item.label}</span></button>
                  <figcaption>Dati sintetici a scopo dimostrativo.</figcaption>
                </figure>)}</div>
                <div className="cs-applications"><div><h4>Applicazioni in altri contesti</h4><p>{study.applications}</p></div><a className="cs-button" href="#contact">Contattami</a></div>
                <p><a className="cs-code-link" href={study.repository} target="_blank" rel="noopener noreferrer">Repository pubblico su GitHub<span className="cs-sr-only">: {study.name} (si apre in una nuova scheda)</span></a></p>
                <p className="cs-disclaimer">Esempio di competenze progettuali e sviluppo di soluzioni personalizzate; non costituisce un’offerta di rivendita del software.{study.id === 'lead' && ' Il nome del progetto non implica AI o capacità decisionali autonome: il flusso esegue regole predefinite.'}{study.id === 'finance' && ' Regole e mappature verificate su dati sintetici, non validate da revisori; gli indicatori non costituiscono consulenza finanziaria.'}</p>
              </div>
            </details>
          </article>
        })}
        <aside className="cs-cta"><div><p className="cs-eyebrow">PARLIAMO DEL TUO PROSSIMO PROGETTO</p><h2>Hai un processo aziendale<br className="cs-desktop-break" /> da automatizzare?</h2><p>Analizzo i processi aziendali e sviluppo soluzioni software personalizzate per integrare i dati, automatizzare le attività ripetitive e migliorare l'efficienza operativa.</p></div><a className="cs-button" href="#contact">Contattami</a></aside>
      </div>
      <dialog ref={dialog} className="cs-lightbox" aria-labelledby="cs-lightbox-title" onKeyDown={keepFocus} onClose={() => opener.current?.focus()} onClick={e => { if (e.target === e.currentTarget) close() }}>
        {enlarged && <div className="cs-lightbox-content"><header><h2 id="cs-lightbox-title">{enlarged.label}</h2><button autoFocus onClick={close} aria-label="Chiudi anteprima"><X size={24} /></button></header><div className="cs-lightbox-scroll" tabIndex={0} aria-label="Immagine ingrandita, scorribile orizzontalmente"><img src={asset(enlarged.file)} alt={enlarged.alt} width="1200" height="800" /></div><p>Dati sintetici a scopo dimostrativo.</p></div>}
      </dialog>
    </section>
  )
}
