import React from 'react'
import { BarChart3, Workflow, LayoutTemplate, PawPrint, BrainCircuit, Glasses, type LucideIcon } from 'lucide-react'
import Hero from '@/components/Hero'
import Footer from '@/components/Footer'
import CaseStudies from '@/components/CaseStudies'

const competences = [
  "AI Agent Design", "Python", "Workflow Automation", "Prompt Engineering",
  "Knowledge Base", "Structured Output", "API Integration", "Streamlit",
  "Validazione dati", "Reporting CSV / Excel"
]

type Project = {
  title: string
  desc: string
  tags: string[]
  category: string
  icon: LucideIcon
  url?: string
  caseStudy?: boolean
}

const projects: Project[] = [
  {
    title: "TIG Neuro Creative Agent",
    desc: "Ho progettato un agente AI personalizzato per analizzare e migliorare creatività pubblicitarie Meta. Gestisce tre percorsi guidati (creazione, analisi e miglioramento), applica una knowledge base strutturata e restituisce valutazioni euristiche, raccomandazioni operative e piani di test A/B controllati.",
    tags: ["AI Agent Design", "Prompt Engineering", "Knowledge Base", "Multimodal AI", "Structured Output"],
    category: "AI agent development",
    icon: BrainCircuit,
    caseStudy: true
  },
  {
    title: "Performance Control Platform",
    desc: "Dashboard per monitorare campagne, spesa pubblicitaria e lead. Integra dati da Google Ads, Meta Ads e CRM, con filtri per periodo, KPI ed esportazioni CSV ed Excel.",
    tags: ["Python", "Streamlit", "API Ads", "Reporting"],
    category: "Marketing analytics",
    icon: BarChart3,
    url: "https://github.com/andreafallavollita5-cmyk/dynamica-dashboard"
  },
  {
    title: "Lead Agentic Platform",
    desc: "Pipeline Python per raccogliere, aggregare e validare dati lead e generare report per destinatario. Il repository pubblico presenta una versione dimostrativa con dati sintetici e invii esterni disattivati per impostazione predefinita.",
    tags: ["Python", "Automazione", "Validazione dati", "Lead reporting"],
    category: "Workflow automation",
    icon: Workflow,
    url: "https://github.com/andreafallavollita5-cmyk/agente-lead"
  },
  {
    title: "TIG Performance",
    desc: "Frontend responsive per presentare soluzioni AI dedicate al performance marketing. Include una hero con video, sezioni servizi, contenuti video e un modulo di richiesta informazioni.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive design"],
    category: "Web development",
    icon: LayoutTemplate,
    url: "https://github.com/andreafallavollita5-cmyk/versione-2-tig-performance"
  },
  {
    title: "Sito per centro ottico",
    desc: "Sito statico di 28 pagine generato da modelli JavaScript senza dipendenze, con SEO tecnica (JSON-LD, sitemap, 185 redirect 301) e un pannello PHP senza database per aggiornare foto, montature, orari e blog. Il repository pubblico è una versione dimostrativa con dati fittizi.",
    tags: ["JavaScript", "Node.js", "PHP", "SEO tecnica"],
    category: "Web development",
    icon: Glasses,
    url: "https://github.com/andreafallavollita5-cmyk/ottica-sito-statico"
  },
  {
    title: "HappyTails",
    desc: "App per la ricerca e l’adozione di animali, sviluppata con React Native ed Expo. Comprende onboarding, ricerca, schede di animali e rifugi, preferiti e chat, con integrazione Supabase.",
    tags: ["React Native", "Expo", "TypeScript", "Supabase"],
    category: "App development",
    icon: PawPrint,
    url: "https://github.com/andreafallavollita5-cmyk/happytails-app"
  }
]

const Home: React.FC = () => {
  return (
    <div style={{ background: '#020617', color: '#f8fafc', minHeight: '100vh', fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Hero />
      
{/* SEO Text Section */}
       <section id="about" style={{ padding: '80px 20px', maxWidth: '980px', margin: '0 auto', textAlign: 'center' }}>
         <h2 style={{ fontSize: '32px', color: '#00f5ff', marginBottom: '30px' }}>AI Automation Consultant</h2>
        <p style={{ color: '#cbd5e1', lineHeight: '1.7' }}>
          Sono Andrea Fallavollita e mi propongo come AI Automation Consultant.
          I miei progetti includono TIG Neuro Creative Agent, un agente ChatGPT con percorsi guidati e output strutturati;
          Performance Control Platform, per consultare dati e KPI; Lead Agentic Platform, una pipeline Python per aggregare, validare e generare report;
          e Financial Intelligence, per normalizzare, riclassificare e analizzare bilanci aziendali con calcoli tracciabili.
          Il mio lavoro si concentra su automazioni, integrazioni API e workflow intelligenti applicati a esigenze operative concrete.
          Affianco a queste attività esperienze in digital marketing, SEO e sviluppo web.
        </p>
      </section>
      
      <section id="skills" style={{ padding: '80px 20px', background: '#000' }}>
        <h2 style={{ fontSize: '36px', color: '#00f5ff', textAlign: 'center', marginBottom: '40px' }}>Competenze</h2>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '16px' 
        }}>
          {competences.map((skill, idx) => (
            <div key={idx} style={{
              background: '#111',
              border: '1px solid rgba(34, 211, 238, 0.2)',
              borderRadius: '12px',
              padding: '20px',
              height: '80px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center'
            }}>
              {skill}
            </div>
          ))}
        </div>
        <p style={{ maxWidth: '980px', margin: '32px auto 0', color: '#cbd5e1', textAlign: 'center', lineHeight: '1.7' }}>
          Competenze complementari: digital marketing, marketing automation, lead generation, email marketing, SEO e sviluppo web.
        </p>
      </section>

      <CaseStudies>
          {projects.slice(0, 1).map((proj) => {
            const Icon = proj.icon
            return (
              <article key={proj.title} style={{
                background: '#111',
                border: '1px solid rgba(34, 211, 238, 0.2)',
                borderRadius: '16px',
                overflow: 'hidden',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column'
              }}>
                <div aria-hidden="true" style={{
                  minHeight: '170px',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '24px',
                  background: 'linear-gradient(135deg, #082f49, #020617)',
                  color: '#67e8f9'
                }}>
                  <Icon size={48} strokeWidth={1.5} />
                  <span style={{ fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{proj.category}</span>
                </div>
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{ color: '#00f5ff', marginBottom: '10px' }}>{proj.title}</h3>
                  <p style={{ color: '#cbd5e1', lineHeight: '1.7', marginBottom: '20px' }}>{proj.desc}</p>
                  <ul aria-label={`Tecnologie e competenze: ${proj.title}`} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', listStyle: 'none', padding: 0, margin: '0 0 24px' }}>
                    {proj.tags.map((tag) => (
                      <li key={tag} style={{ padding: '5px 10px', borderRadius: '999px', background: '#082f49', color: '#a5f3fc', fontSize: '12px' }}>{tag}</li>
                    ))}
                  </ul>
                  {proj.caseStudy && (
                    <details style={{ marginTop: 'auto', borderTop: '1px solid rgba(34, 211, 238, 0.2)', paddingTop: '16px', color: '#cbd5e1', lineHeight: 1.65 }}>
                      <summary style={{ cursor: 'pointer', color: '#00f5ff', fontWeight: 600, padding: '8px 0' }}>Esplora il case study</summary>
                      <div style={{ paddingTop: '12px', fontSize: '14px' }}>
                        <h4 style={{ color: '#f8fafc', margin: '0 0 6px' }}>La sfida</h4>
                        <p style={{ margin: '0 0 16px' }}>Rendere più sistematica la revisione delle creatività, trasformando indicazioni generiche in feedback motivati, prioritizzati e ripetibili.</p>
                        <h4 style={{ color: '#f8fafc', margin: '0 0 6px' }}>La soluzione</h4>
                        <p style={{ margin: '0 0 16px' }}>Un agente ChatGPT con istruzioni specializzate, regole di valutazione e percorsi conversazionali distinti. Analizza elementi come headline, CTA, logo e gerarchia visiva; organizza 20 variabili in uno score indicativo 0–100, che non rappresenta una misura neuroscientifica o una previsione di performance.</p>
                        <h4 style={{ color: '#f8fafc', margin: '0 0 6px' }}>Workflow e controlli</h4>
                        <p style={{ margin: '0 0 16px' }}>L'agente separa analisi, proposte e modifiche effettive: l'editing e la produzione di varianti richiedono una richiesta esplicita. Nei test A/B propone modifiche a una sola variabile per volta, così da rendere più interpretabili i confronti.</p>
                        <h4 style={{ color: '#f8fafc', margin: '0 0 6px' }}>Competenze dimostrate</h4>
                        <p style={{ margin: 0 }}>Progettazione di AI agent, orchestrazione di workflow guidati, strutturazione di knowledge base, analisi di immagini, output strutturati e definizione di controlli per un uso responsabile dell'AI. Case study funzionale: nessuna integrazione diretta con Meta Ads o incremento delle performance è dichiarato.</p>
                      </div>
                    </details>
                  )}
                  {proj.url && (
                    <a href={proj.url} target="_blank" rel="noopener noreferrer" aria-label={`Codice su GitHub: ${proj.title} (si apre in una nuova scheda)`} style={{ color: '#00f5ff', textDecoration: 'underline', textUnderlineOffset: '4px', marginTop: 'auto', padding: '8px 0', alignSelf: 'flex-start' }}>Codice su GitHub →</a>
                  )}
                </div>
              </article>
            )
          })}
      </CaseStudies>

      <section id="other-projects" style={{ padding: '80px 20px' }}>
        <h2 style={{ fontSize: '36px', color: '#00f5ff', textAlign: 'center', marginBottom: '40px' }}>Altri progetti</h2>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '24px' 
        }}>
          {projects.slice(3).map((proj) => {
            const Icon = proj.icon
            return (
              <article key={proj.title} style={{
                background: '#111',
                border: '1px solid rgba(34, 211, 238, 0.2)',
                borderRadius: '16px',
                overflow: 'hidden',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column'
              }}>
                <div aria-hidden="true" style={{
                  minHeight: '170px',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '24px',
                  background: 'linear-gradient(135deg, #082f49, #020617)',
                  color: '#67e8f9'
                }}>
                  <Icon size={48} strokeWidth={1.5} />
                  <span style={{ fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{proj.category}</span>
                </div>
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{ color: '#00f5ff', marginBottom: '10px' }}>{proj.title}</h3>
                  <p style={{ color: '#cbd5e1', lineHeight: '1.7', marginBottom: '20px' }}>{proj.desc}</p>
                  <ul aria-label={`Tecnologie e competenze: ${proj.title}`} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', listStyle: 'none', padding: 0, margin: '0 0 24px' }}>
                    {proj.tags.map((tag) => (
                      <li key={tag} style={{ padding: '5px 10px', borderRadius: '999px', background: '#082f49', color: '#a5f3fc', fontSize: '12px' }}>{tag}</li>
                    ))}
                  </ul>
                  {proj.caseStudy && (
                    <details style={{ marginTop: 'auto', borderTop: '1px solid rgba(34, 211, 238, 0.2)', paddingTop: '16px', color: '#cbd5e1', lineHeight: 1.65 }}>
                      <summary style={{ cursor: 'pointer', color: '#00f5ff', fontWeight: 600, padding: '8px 0' }}>Esplora il case study</summary>
                      <div style={{ paddingTop: '12px', fontSize: '14px' }}>
                        <h4 style={{ color: '#f8fafc', margin: '0 0 6px' }}>La sfida</h4>
                        <p style={{ margin: '0 0 16px' }}>Rendere più sistematica la revisione delle creatività, trasformando indicazioni generiche in feedback motivati, prioritizzati e ripetibili.</p>
                        <h4 style={{ color: '#f8fafc', margin: '0 0 6px' }}>La soluzione</h4>
                        <p style={{ margin: '0 0 16px' }}>Un agente ChatGPT con istruzioni specializzate, regole di valutazione e percorsi conversazionali distinti. Analizza elementi come headline, CTA, logo e gerarchia visiva; organizza 20 variabili in uno score indicativo 0–100, che non rappresenta una misura neuroscientifica o una previsione di performance.</p>
                        <h4 style={{ color: '#f8fafc', margin: '0 0 6px' }}>Workflow e controlli</h4>
                        <p style={{ margin: '0 0 16px' }}>L'agente separa analisi, proposte e modifiche effettive: l'editing e la produzione di varianti richiedono una richiesta esplicita. Nei test A/B propone modifiche a una sola variabile per volta, così da rendere più interpretabili i confronti.</p>
                        <h4 style={{ color: '#f8fafc', margin: '0 0 6px' }}>Competenze dimostrate</h4>
                        <p style={{ margin: 0 }}>Progettazione di AI agent, orchestrazione di workflow guidati, strutturazione di knowledge base, analisi di immagini, output strutturati e definizione di controlli per un uso responsabile dell'AI. Case study funzionale: nessuna integrazione diretta con Meta Ads o incremento delle performance è dichiarato.</p>
                      </div>
                    </details>
                  )}
                  {proj.url && (
                    <a href={proj.url} target="_blank" rel="noopener noreferrer" aria-label={`Codice su GitHub: ${proj.title} (si apre in una nuova scheda)`} style={{ color: '#00f5ff', textDecoration: 'underline', textUnderlineOffset: '4px', marginTop: 'auto', padding: '8px 0', alignSelf: 'flex-start' }}>Codice su GitHub →</a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Open to Remote Opportunities Section */}
      <section id="opportunities" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', color: '#00f5ff', marginBottom: '20px' }}>Collaborazioni e opportunità in AI e automazione</h2>
        <p style={{ color: '#cbd5e1', marginBottom: '26px' }}>
          Sono disponibile per collaborazioni e opportunità nello sviluppo di agenti AI, automazioni Python e workflow intelligenti, a Milano in presenza o in modalità ibrida, oppure da remoto dall’Italia.
        </p>
        <a href="https://www.linkedin.com/in/andrea-fallavollita-454697178/" target="_blank" rel="noopener noreferrer" 
           style={{ 
             display: 'inline-block',
             padding: '12px 30px',
             background: '#00f5ff',
             color: '#020617',
             borderRadius: '999px',
             fontWeight: 'bold',
             textDecoration: 'none'
           }}>
          Contattami su LinkedIn
        </a>
      </section>

      <Footer />
    </div>
  )
}

export default Home

