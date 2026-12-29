import React from 'react';

const TWEAK_DEFAULTS = {
  accentColor: 'amber',
  heroSize: 'large',
  showAff: true,
  density: 'comfortable'
};

/* ── DATA ───────────────────────────────────────────────── */

const FEATURED = {
  tags:[{l:'Agentes',v:'c'},{l:'Prioridade',v:''}],
  title:'Como montar um sistema de automação com agentes de IA — sem escrever uma linha de código',
  excerpt:'O novo paradigma de automação está aqui — e ele não exige programação. Descubra como combinar n8n, Make e modelos de linguagem para criar fluxos que trabalham enquanto você dorme.',
  author:'Tech Briefing',
  date:'28 abr 2026',
  readTime:'11 min',
  href:'/artigos/como-criar-agente-ia-sem-codigo',
  image:'/images/editorial/automation-workflow.svg',
};

const ASIDE = [
  {tag:'Agentes',v:'c',title:'AutoGPT, CrewAI ou LangGraph? Qual framework escolher em 2026',date:'26 abr',rt:'8 min',href:'/artigos/autogpt-crewai-langgraph/'},
  {tag:'IA Aplicada',v:'a',title:'As 7 ferramentas de produtividade que os pros usam e você nunca ouviu falar',date:'24 abr',rt:'6 min',href:'/ferramentas'},
  {tag:'Automação',v:'a',title:'Integre CRM, e-mail e Notion num único fluxo automatizado',date:'22 abr',rt:'9 min',href:'/artigos/como-automatizar-processos-com-ia'},
];

const CATS = [
  {num:'01',name:'Notícias e ideias',nameEm:'para aplicar IA',desc:'O que mudou, por que importa e como transformar em ação real',href:'/arquivo'},
  {num:'02',name:'Guias e',nameEm:'manuais',desc:'Tutoriais práticos para criar voz, vídeo, agentes, apps e automações',href:'/guias'},
  {num:'03',name:'Prompts',nameEm:'essenciais',desc:'Modelos copiáveis para trabalhar melhor com IA em qualquer etapa',href:'/prompts'},
  {num:'04',name:'Ferramentas e',nameEm:'avaliações',desc:'Análises criteriosas para escolher as ferramentas certas, além das demonstrações',href:'/ferramentas'},
  {num:'05',name:'Agentes e',nameEm:'automação',desc:'Arquitetura, processos, limites e implementação operacional',href:'/agentes'},
];

const GUIDES = [
  {tag:'Manual',v:'a',title:'Como criar voz com IA e usar em conteúdo, aulas e anúncios',desc:'Ferramentas, roteiro, cuidados de direitos e fluxo para publicar.',href:'/guias/como-criar-voz-com-ia'},
  {tag:'Tutorial',v:'c',title:'Como criar agentes autônomos com n8n e CrewAI',desc:'Do conceito ao primeiro agente que executa tarefas reais.',href:'/guias/como-criar-agentes-autonomos'},
  {tag:'Análise',v:'',title:'Melhores ferramentas de IA para criar vídeos a partir de texto',desc:'Compare preço, qualidade e limites para escolher sem desperdiçar sua assinatura.',href:'/guias/melhores-apps-ia-video-por-texto'},
  {tag:'Guia',v:'a',title:'Como criar cortes virais de um vídeo longo com IA',desc:'Pipeline para transformar live, aula ou podcast em posts curtos.',href:'/guias/como-criar-cortes-virais-com-ia'},
];

const MANUAL_TRACKS = [
  {
    tag:'Prompts',
    title:'Biblioteca gratuita de prompts para aplicar IA',
    desc:'Modelos para diagnosticar processos, criar agentes, analisar dados e transformar ideia em execução.',
    href:'/prompts',
    icon:'M9 4h6M9 2h6v4H9zM5 4h14v18H5zM9 12h6M9 16h6',
  },
  {
    tag:'Manuais',
    title:'Voz, avatar, vídeo e apps criados com IA',
    desc:'Guias práticos para produzir conteúdo, criar ativos digitais e publicar sem depender de tentativa solta.',
    href:'/guias',
    icon:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13',
  },
  {
    tag:'Ferramentas',
    title:'Testes e avaliações de ferramentas de IA',
    desc:'Análises práticas para escolher ferramentas com critério e priorizar resultados concretos.',
    href:'/ferramentas',
    icon:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1',
  },
  {
    tag:'Estratégia',
    title:'Guias de Adoção de IA para Negócios',
    desc:'Frameworks de decisão para líderes que precisam aplicar IA com segurança e retorno.',
    href:'/guias',
    icon:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  },
];

const RANKING = [
  {n:'01',name:'Custo por uso real',sub:'Mensalidade dividida pelo que você aproveitou',score:'Critério',gold:true,href:'/artigos/quanto-custa-agente-ia-pequena-empresa/'},
  {n:'02',name:'Tempo até o primeiro resultado',sub:'Implantação, teste e ajuste entram na conta',score:'Critério',gold:false,href:'/artigos/como-precificar-automacao-ia-freelancer/'},
  {n:'03',name:'Limite e risco',sub:'Onde a ferramenta falha e quem revisa',score:'Critério',gold:false,href:'/artigos/como-escolher-assinatura-ia-custo-por-uso/'},
  {n:'04',name:'Saída sem aprisionamento',sub:'Exportar dados e cancelar sem perder o trabalho',score:'Critério',gold:false,href:'/arquivo'},
];

const TOOLS = [
  {ico:'n8n',name:'n8n',desc:'Automação visual agent-ready. O queridinho dos operadores avançados.',stars:'Avaliação editorial',aff:true,href:'/ferramentas'},
  {ico:'Make',name:'Make',desc:'Automação visual sem código, com uma interface intuitiva para fluxos com várias etapas.',stars:'Avaliação editorial',aff:true,href:'/ferramentas'},
  {ico:'Relevance AI',name:'Relevance AI',desc:'Crie e orquestre agentes de IA sem programar. Templates prontos.',stars:'Avaliação editorial',aff:true,href:'/comparativos/relevance-ai-vs-voiceflow/'},
  {ico:'Cursor',name:'Cursor',desc:'O editor de código com IA que está mudando o desenvolvimento.',stars:'Avaliação editorial',aff:false,href:'/artigos/como-usar-o-cursor-ai/'},
];

const FALLBACK_ARTICLE_IMAGE = '/images/article-strategy-business.png';

function formatArticleDate(date, opts = { day: '2-digit', month: 'short' }) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('pt-BR', opts);
}

/* ── COMPONENTS ─────────────────────────────────────────── */

function SH({num, label, more, moreHref}){
  return (
    <div className="sh">
      <div className="sh-rule"/>
      <span className="sh-label">{label}</span>
      {more && (
        <>
          <div className="sh-rule" style={{flex:'0 0 20px'}}/>
          <a href={moreHref || '/arquivo'} className="sh-more">{more} →</a>
        </>
      )}
    </div>
  );
}

function Hero(){
  return (
    <section className="hero">
      <div className="hero-bg"/>
      <div className="hero-glow-top"/>
      <div className="hero-inner">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-mark">Tech Briefing</span>
          <div className="hero-eyebrow-rule"/>
          <span className="hero-eyebrow-tag">Inteligência artificial aplicada a negócios, sem hype</span>
        </div>

        <h1 className="hero-h1">
          Inteligência artificial aplicada<br/>com <em>conta aberta.</em>
        </h1>

        <p className="hero-sub">
          Quanto custa, quanto rende e onde quebra. Guias de IA, automação e ferramentas com custo por uso, limites reais e próximo passo para o seu trabalho.
        </p>

        <div className="hero-actions">
          <a href="/guias" className="btn btn-fill">
            Explore os guias
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="/prompts" className="arrow-link">Acessar prompts gratuitos →</a>
        </div>
      </div>

      <div className="hero-bar wrap">
        {[
          {n:'Notícias',em:'',l:'o que mudou hoje', href: '/arquivo'},
          {n:'Guias',em:'',l:'para executar melhor', href: '/guias'},
          {n:'Prompts',em:'',l:'gratuitos e copiáveis', href: '/prompts'},
          {n:'Ferramentas',em:'',l:'testadas com critério', href: '/ferramentas'}
        ].map((s,i)=>(
          <a href={s.href} className="hero-stat" key={i} style={{ textDecoration: 'none', color: 'inherit', transition: 'transform 0.2s, background 0.2s', cursor: 'pointer' }} onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = 'rgba(0,0,0,0.02)' }} onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'transparent' }}>
            <div className="hero-stat-n">{s.n}{s.em && <em>{s.em}</em>}</div>
            <div className="hero-stat-l">{s.l}</div>
          </a>
        ))}
      </div>
    </section>
  );
}

function FeatureSection(){
  return (
    <section className="feature">
      <div className="wrap">
        <SH num="01" label="Destaque Editorial" more="Ver tudo" moreHref="/arquivo"/>
        <div className="feature-layout">
          
          <div>
            <a className="feature-img-wrap feature-img-link" href={FEATURED.href} aria-label={FEATURED.title}>
              <img
                src={FEATURED.image}
                alt={FEATURED.title}
                loading="eager"
                fetchpriority="high"
                width="900"
                height="506"
                style={{objectFit:'cover',width:'100%',height:'100%'}}
              />
            </a>

            <div style={{marginTop:32}}>
              <div className="feature-tags">
                {FEATURED.tags.map((t,i)=>(
                  <span key={i} className={`pill ${t.v}`}>{t.l}</span>
                ))}
              </div>

              <a href={FEATURED.href} style={{textDecoration:'none', color:'inherit', display:'block'}}>
                <h2 className="feature-title">{FEATURED.title}</h2>
                <p className="feature-excerpt">{FEATURED.excerpt}</p>
              </a>

              <div className="feature-meta">
                <span>{FEATURED.author}</span>
                <span className="feature-meta-sep">—</span>
                <span>{FEATURED.date}</span>
                <span className="feature-meta-sep">—</span>
                <span>{String(FEATURED.readTime).replace(/ de leitura$/,'')} de leitura</span>
              </div>

              <a href={FEATURED.href} className="arrow-link">Ler artigo completo →</a>
            </div>
          </div>

          <div className="feature-side">
            <div className="aside-title">Essenciais da Semana</div>
            {ASIDE.map((a,i)=>(
              <a className="aside-item" href={a.href} key={i}>
                <span className={`pill ${a.v}`}>{a.tag}</span>
                <div className="aside-item-title">{a.title}</div>
                <div className="aside-item-meta">{a.date} · {a.rt}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustSection(){
  return (
    <section className="trust-bar">
      <div className="wrap">
        <div className="trust-inner">
          <span className="trust-label">Nosso filtro editorial:</span>
          <div className="trust-stats">
            <div className="trust-stat"><span className="trust-num">1</span> O que mudou</div>
            <div className="trust-stat"><span className="trust-num">2</span> Por que importa</div>
            <div className="trust-stat"><span className="trust-num">3</span> Como aplicar</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RecentArticlesSection({ articles = [] }) {
  const items = articles.slice(0, 9);
  if (!items.length) return null;

  const [lead, ...rest] = items;
  const secondary = rest.slice(0, 2);
  const small = rest.slice(2, 8);

  return (
    <section className="latest" id="ultimas">
      <div className="wrap">
        <SH num="02" label="Últimas publicações" more="Arquivo completo" moreHref="/arquivo"/>

        {/* Lead + 2 secondary - top row */}
        <div className="latest-top-row">
          <a className="latest-lead-card" href={lead.href}>
            <div className="latest-lead-img">
              <img
                src={lead.image || FALLBACK_ARTICLE_IMAGE}
                alt={lead.title}
                loading="eager"
                width="680"
                height="380"
                style={{objectFit:'cover',width:'100%',height:'100%'}}
              />
              <div className="latest-lead-overlay"/>
            </div>
            <div className="latest-lead-body">
              <div className="latest-lead-meta">
                <span className={`pill ${lead.category?.includes('Agente') ? 'c' : 'a'}`}>
                  {lead.category || 'IA'}
                </span>
                <span className="latest-meta-date">{formatArticleDate(lead.date)}</span>
              </div>
              <h2 className="latest-lead-title">{lead.title}</h2>
              <p className="latest-lead-desc">{lead.description}</p>
              <span className="latest-readtime">{String(lead.readTime).replace(/ de leitura$/,'')} de leitura</span>
            </div>
          </a>

          <div className="latest-secondary-col">
            {secondary.map((article, i) => (
              <a className="latest-secondary-card" href={article.href} key={i}>
                <div className="latest-secondary-img">
                  <img
                    src={article.image || FALLBACK_ARTICLE_IMAGE}
                    alt={article.title}
                    loading="lazy"
                    width="280"
                    height="180"
                    style={{objectFit:'cover',width:'100%',height:'100%'}}
                  />
                </div>
                <div className="latest-secondary-body">
                  <div className="latest-secondary-meta">
                    <span className={`pill ${article.category?.includes('Agente') ? 'c' : 'a'}`}>
                      {article.category || 'IA'}
                    </span>
                    <span className="latest-meta-date">{formatArticleDate(article.date)}</span>
                  </div>
                  <h3 className="latest-secondary-title">{article.title}</h3>
                  <span className="latest-readtime">{String(article.readTime).replace(/ de leitura$/,'')} de leitura</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Small cards grid */}
        {small.length > 0 && (
          <div className="latest-small-grid">
            {small.map((article, index) => (
              <a className="latest-small-card" href={article.href} key={index}>
                <div className="latest-small-img">
                  <img
                    src={article.image || FALLBACK_ARTICLE_IMAGE}
                    alt={article.title}
                    loading="lazy"
                    width="240"
                    height="140"
                    style={{objectFit:'cover',width:'100%',height:'100%'}}
                  />
                </div>
                <div className="latest-small-body">
                  <div className="latest-small-meta">
                    <span className={`pill ${article.category?.includes('Agente') ? 'c' : 'a'}`}>
                      {article.category || 'IA'}
                    </span>
                  </div>
                  <h3 className="latest-small-title">{article.title}</h3>
                  <span className="latest-readtime">{String(article.readTime).replace(/ de leitura$/,'')} de leitura</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function EditorialRhythmSection(){
  const days=[
    {day:'Segunda',kind:'Conta aberta',title:'Quanto custa agente de IA para pequena empresa',desc:'Mensalidade, implantação, conversa resolvida e o custo que a página de preços esconde.',href:'/artigos/quanto-custa-agente-ia-pequena-empresa/'},
    {day:'Quarta',kind:'Guia prático',title:'Como precificar automação com IA como freelancer',desc:'Projeto, mensalidade e manutenção separados, com margem para o imprevisto real.',href:'/artigos/como-precificar-automacao-ia-freelancer/'},
    {day:'Sexta',kind:'Decisão',title:'Como escolher assinatura de IA pelo custo por uso',desc:'Treze meses de fatura, uso semanal e o corte certo antes da renovação anual.',href:'/artigos/como-escolher-assinatura-ia-custo-por-uso/'},
  ];
  return (
    <section className="editorial-rhythm" aria-label="Ritmo editorial do Tech Briefing">
      <div className="wrap">
        <SH label="Ritmo editorial: três leituras por semana" more="Arquivo completo" moreHref="/arquivo"/>
        <p className="rhythm-intro">Segunda a conta, quarta a execução, sexta a decisão. Cada texto nasce de uma pergunta específica de busca e termina com o que fazer, o que evitar e quanto custa errar.</p>
        <div className="rhythm-grid">
          {days.map((d)=>(
            <a className="rhythm-card" href={d.href} key={d.day}>
              <span className="rhythm-day">{d.day} · {d.kind}</span>
              <strong>{d.title}</strong>
              <span>{d.desc}</span>
              <span className="rhythm-link">Ler agora →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection(){
  return (
    <section className="categories">
      <div className="wrap">
        <SH num="03" label="Pilares Estratégicos"/>

        <div className="cat-list">
          {CATS.map((c,i)=>(
            <a key={i} className="cat-row" href={c.href}>
              <span className="cat-row-num">{c.num}</span>
              <span className="cat-row-name">{c.name} {c.nameEm && <em>{c.nameEm}</em>}</span>
              <span className="cat-row-desc">{c.desc}</span>
              <span className="cat-row-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function GuidesSection(){
  return (
    <section className="guides">
      <div className="wrap">
        <SH num="05" label="Manuais em Destaque" more="Ver biblioteca" moreHref="/arquivo"/>

        <div className="guides-grid">
          <div className="guide-list">
            {GUIDES.map((g,i)=>(
              <a className="guide-row" href={g.href} key={i}>
                <div className="guide-n">0{i+1}</div>
                <div>
                  <span className={`pill ${g.v}`}>{g.tag}</span>
                  <div className="guide-title">{g.title}</div>
                  <div className="guide-desc">{g.desc}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="rank-card">
            <div className="rank-head">
              <span className="rank-head-title">Como avaliamos antes de recomendar</span>
              <span className="pill c">Top Agentes</span>
            </div>

            {RANKING.map((r,i)=>(
              <a className="rank-item" key={i} href={r.href || '/arquivo'}>
                <div className={`rank-n ${r.gold ? 'g' : ''}`}>{r.n}</div>
                <div>
                  <div className="rank-name">{r.name}</div>
                  <div className="rank-sub">{r.sub}</div>
                </div>
                <div className="rank-score">{r.score}</div>
              </a>
            ))}

            <div className="rank-foot">
              <a href="/comparativos/n8n-vs-make/" className="arrow-link" style={{fontSize:15}}>
                Metodologia de Benchmark →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ManualsSection(){
  return (
    <section className="manuals-home">
      <div className="wrap">
        <SH num="04" label="Trilhas de Implementação" more="Ver central" moreHref="/guias"/>

        <div className="manuals-home-head">
          <h2>Não é sobre saber a ferramenta. É sobre sair com um <em>processo pronto.</em></h2>
          <p>
            Os guias do Tech Briefing são feitos para quem quer produzir, automatizar,
            vender, analisar e decidir melhor com IA sem depender de hype.
          </p>
        </div>

        <div className="manuals-home-grid">
          {MANUAL_TRACKS.map((item, index)=>(
            <a className="manual-track-card" href={item.href} key={item.title}>
              <div className="manual-track-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={item.icon}/></svg></div>
              <span className="manual-track-tag">{item.tag}</span>
              <strong>{item.title}</strong>
              <p>{item.desc}</p>
              <span className="manual-track-arrow">Ver trilha →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuyingGuidesSection(){
  const items=[
    ['IA e software','Qual assinatura de IA vale o seu dinheiro?','Compare limite, modelo, integrações e custo total antes de assinar.','/artigos/como-escolher-assinatura-ia/'],
    ['Produtividade','Apps para organizar trabalho sem virar refém','Critérios para escolher notas, tarefas e automação que você realmente usa.','/artigos/como-escolher-apps-produtividade/'],
    ['Hardware','Notebook para trabalho e IA: o que olhar','Memória, processador, tela e garantia explicados sem ficha técnica vazia.','/artigos/como-escolher-notebook-trabalho-ia/'],
  ];
  return (<section className="buying-guides"><div className="wrap">
    <SH num="06" label="Guias de Compra" more="Ver todos os guias" moreHref="/guias-de-compra"/>
    <div className="buying-head"><h2>Antes de pagar, <em>compare com critério.</em></h2><p>Guias duradouros para escolher software, IA, apps e hardware pelo uso real, custo total e limite escondido. Sem ranking inventado e sem preço velho disfarçado de atual.</p></div>
    <div className="buying-grid">{items.map(([tag,title,desc,href])=>(<a className="buying-card" href={href} key={href}><span>{tag}</span><strong>{title}</strong><p>{desc}</p><b>Ler guia →</b></a>))}</div>
    <style>{`.buying-guides{padding:72px 0;background:#eef4ff}.buying-head{max-width:760px;margin:28px 0}.buying-head h2{font-size:clamp(30px,4vw,48px);line-height:1.08;margin:0 0 14px;color:#0f172a}.buying-head p{font-size:17px;line-height:1.7;color:#334155}.buying-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.buying-card{display:flex;flex-direction:column;gap:12px;background:#fff;border:1px solid #dbeafe;border-radius:20px;padding:26px;text-decoration:none;box-shadow:0 12px 32px rgba(37,99,235,.08)}.buying-card span{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#2563eb}.buying-card strong{font-size:22px;line-height:1.25;color:#0f172a}.buying-card p{margin:0;line-height:1.65;color:#475569}.buying-card b{margin-top:auto;color:#1d4ed8}@media(max-width:900px){.buying-grid{grid-template-columns:1fr}}`}</style>
  </div></section>);
}
function ToolsSection({tweaks}){
  return (
    <section className="tools">
      <div className="wrap">
        <SH num="06" label="Laboratório de Ferramentas" more="Ver todas" moreHref="/ferramentas"/>

        <div style={{marginBottom:32,marginTop:-20}}>
          <p style={{fontSize:16,color:'var(--tb-ink-2)',fontWeight:400}}>
            Avaliações independentes. Bons resultados começam pela escolha criteriosa das ferramentas.
          </p>
        </div>

        <div className="tools-grid">
          {TOOLS.map((t,i)=>(
            <a className="tool-card" key={i} href={t.href || '/ferramentas'}>
              <div className="tool-head">
                <div style={{display:'flex',gap:14,alignItems:'center'}}>
                  <div className="tool-ico" aria-hidden="true">{(t.name||t.ico||'T').slice(0,1)}</div>
                  <div className="tool-name">{t.name}</div>
                </div>

                {t.aff && tweaks.showAff && (
                  <span className="tool-aff-badge">Afiliado</span>
                )}
              </div>

              <div className="tool-desc">{t.desc}</div>

              <div className="tool-foot">
                <span className="tool-stars">{t.stars}</span>
                <span className="tool-try">
                  Ler análise completa
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection(){
  const [name,setName] = React.useState('');
  const [email,setEmail] = React.useState('');
  const [done,setDone] = React.useState(false);

  return (
    <section className="nl">
      <div className="wrap">
        <SH num="07" label="Newsletter"/>

        <div className="nl-inner">
          <div>
            <h2 className="nl-h">Receba o<br/>Briefing.<br/><em>Opere melhor.</em></h2>
            <p className="nl-sub">
              Notícias, prompts, guias e ferramentas com um filtro simples:
              o que vale a pena entender, testar e aplicar.
            </p>

            <div className="nl-checks">
              {[
                'Prompts prontos para copiar',
                'Manuais e guias acionáveis',
                'Análises de notícias com próximos passos',
                'Ferramentas úteis, sem hype vazio',
              ].map((c,i)=>(
                <div className="nl-check-row" key={i}>
                  <div className="nl-check-ico">✓</div>
                  {c}
                </div>
              ))}
            </div>
          </div>

          <div>
            {done ? (
              <div style={{textAlign:'center',padding:'48px 0'}}>
                <div style={{fontFamily:'var(--serif)',fontSize:52,fontWeight:600,color:'var(--amber)',marginBottom:12,lineHeight:1}}>✓</div>
                <div style={{fontFamily:'var(--serif)',fontSize:28,fontWeight:600,marginBottom:8,letterSpacing:'-.01em'}}>Você está no Briefing.</div>
                <div style={{fontSize:14,color:'var(--text-2)',fontWeight:400}}>Obrigado pela confiança. Sua primeira edição chega em breve.</div>
              </div>
            ) : (
              <form style={{display:'flex',flexDirection:'column',gap:14}} onSubmit={e=>{e.preventDefault();if(email)setDone(true)}}>
                <div className="nl-stat">
                  <div className="nl-stat-l">Operadores, gestores e fundadores lendo semanalmente</div>
                </div>

                <div>
                  <label className="nl-label">Seu nome</label>
                  <input
                    className="nl-input"
                    type="text"
                    placeholder="Como podemos te chamar?"
                    value={name}
                    onChange={e=>setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="nl-label">E-mail profissional</label>
                  <input
                    className="nl-input"
                    type="email"
                    placeholder="seu@trabalho.com"
                    value={email}
                    onChange={e=>setEmail(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-fill" style={{justifyContent:'center',borderRadius:10,padding:'14px'}}>
                  Quero participar do Briefing →
                </button>

                <p className="nl-note">LGPD Compliance · Cancele a qualquer momento</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* APP ────────────────────────────────────────────────── */

function App({ articles = [], tools = [], apps = [], ebooks = [] }){
  const getHref = (a) => a?.href || (a?.slug ? `/artigos/${a.slug}/` : '/arquivo');
  const featuredArticle = articles.find((a)=>a.featured) || articles[0];
  const usedSlugs = new Set();

  if (featuredArticle) {
    const featHref = getHref(featuredArticle);
    usedSlugs.add(featuredArticle.slug || featHref);
    FEATURED.title = featuredArticle.title;
    FEATURED.excerpt = featuredArticle.description;
    FEATURED.author = featuredArticle.author;
    FEATURED.date = new Date(featuredArticle.date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    FEATURED.readTime = featuredArticle.readTime;
    FEATURED.href = featHref;
    FEATURED.image = featuredArticle.image || FEATURED.image;
    FEATURED.tags = [{l: featuredArticle.category || 'Agentes', v: 'c'}];

    const asideCandidates = articles.filter((a) => !usedSlugs.has(a.slug || getHref(a))).slice(0, 3);
    asideCandidates.forEach((a) => usedSlugs.add(a.slug || getHref(a)));

    ASIDE.splice(0, ASIDE.length, ...asideCandidates.map((a)=>({
      tag: a.category || 'IA Aplicada',
      v: a.category?.includes('Agente') ? 'c' : 'a',
      title: a.title,
      date: new Date(a.date).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short'
      }),
      rt: a.readTime,
      href: getHref(a),
    })));
  }

  if (tools.length) {
    TOOLS.splice(0, TOOLS.length, ...tools.slice(0, 4).map((t)=>({
      ico: t.name,
      name: t.name,
      desc: t.description,
      stars: t.rating ? `Nota ${Number(t.rating).toFixed(1).replace('.', ',')} de 5` : 'Avaliação editorial',
      aff: t.affiliate,
      href: t.url || '/ferramentas',
    })));
  }

  const tweaks = TWEAK_DEFAULTS;
  const latestArticles = articles
    .filter((article) => !usedSlugs.has(article.slug || getHref(article)))
    .map((article) => ({ ...article, href: getHref(article) }));

  return (
    <>
      <Hero/>
      <FeatureSection/>
      <TrustSection/>
      <RecentArticlesSection articles={latestArticles}/>
      <EditorialRhythmSection/>
      <CategoriesSection/>
      <ManualsSection/>
      <GuidesSection/>
      <BuyingGuidesSection/>
      <ToolsSection tweaks={tweaks}/>
      <NewsletterSection/>
    </>
  );
}

export default App;
