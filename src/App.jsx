import { useState, useEffect, useRef } from "react";

function useIsMobile(){const[m,s]=useState(typeof window!=='undefined'&&window.innerWidth<768);useEffect(()=>{const h=()=>s(window.innerWidth<768);window.addEventListener("resize",h);return()=>window.removeEventListener("resize",h)},[]);return m;}
const globalCss=`@keyframes spin{to{transform:rotate(360deg)}}@keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}.fade-in{animation:fadeIn .5s ease-out both}`;

const SERVICES = [
  {
    id: "estilo",
    num: "01",
    title: "Consultoria de Estilo Pessoal",
    subtitle: "Descobre a tua essência através do estilo",
    price: "240",
    priceLabel: "",
    duration: "Online ou Presencial",
    buyable: true,
    description: "Um processo profundamente personalizado que te convida a descobrir e compreender o teu estilo pessoal de forma autêntica e alinhada com a tua essência. Mais do que uma simples análise de roupa, trata-se de um trabalho de autoconhecimento, no qual exploramos a tua identidade, os teus valores, o teu estilo de vida e a imagem que desejas projetar ao mundo.",
    includes: ["Análise de personalidade e essência", "Definição do estilo pessoal", "Elementos de design personalizados", "Orientações práticas de guarda-roupa", "Guia digital completo"],
    formFields: ["personal", "lifestyle", "style_preferences"],
  },
  {
    id: "biotipo",
    num: "02",
    title: "Análise de Biótipo & Valorização da Silhueta",
    subtitle: "Conhece e valoriza o teu corpo",
    price: "280",
    priceLabel: "",
    duration: "Online ou Presencial",
    buyable: true,
    description: "Um processo personalizado que vai além das medidas, focando-se na compreensão das tuas proporções corporais e na estrutura natural do teu corpo. O objetivo é identificar o que te valoriza de forma harmoniosa, respeitando a tua individualidade.",
    includes: ["Análise de proporções corporais", "Identificação das peças que mais valorizam a silhueta", "Recomendações de tecidos, padrões e cores", "Orientação sobre os melhores formatos de decotes, golas, mangas e cintura", "Guia de valorização da silhueta"],
    formFields: ["personal", "body_photos", "body_perception"],
  },
  {
    id: "visagismo",
    num: "03",
    title: "Visagismo",
    subtitle: "Descobre o que te ilumina e favorece",
    price: "150",
    priceLabel: "",
    duration: "Presencial · 1h30 · ArtMed Clinic Ponte de Lima",
    buyable: true,
    description: "Uma experiência transformadora que vai mudar a forma como utilizas as cores no teu dia a dia. Através do visagismo, descobres a tua paleta ideal e aprendes a combinar cores com harmonia e segurança — tanto na roupa como nos acessórios e na maquilhagem.",
    includes: ["Cartela de cores física", "Cartela de cores digital", "Círculo cromático", "Guia da Coloração Pessoal", "Teste de mechas para tom de cabelo ideal"],
    formFields: ["personal", "face_photos"],
  },
  {
    id: "guia",
    num: "04",
    title: "Guia de Imagem e Estilo",
    subtitle: "O pack completo para a tua transformação",
    price: "567",
    priceLabel: "Pack híbrido",
    duration: "1 encontro de 2h + 2 reuniões de 45min",
    buyable: false,
    description: "O Guia de Imagem é um pack que junta os serviços de Estilo Pessoal, Análise de Biótipo e Coloração Pessoal. Aqui exploramos de forma teórica os elementos que são essenciais para construíres uma imagem pessoal e profissional exclusiva.",
    includes: ["Essência e Personalidade", "Estilo Pessoal", "Objetivos de Imagem", "Elementos de Design", "Biótipo e Proporção Corporal", "Valorização da Silhueta", "Coloração Pessoal", "Cabelo e Maquilhagem", "Acessórios"],
    formFields: ["personal", "lifestyle", "style_preferences", "body_photos", "face_photos"],
  },
  {
    id: "shopping",
    num: "05",
    title: "Personal Shopping",
    subtitle: "Compras estratégicas e com intenção",
    price: "140",
    priceLabel: "A partir de",
    duration: "Presencial · mínimo 2h",
    buyable: false,
    description: "Um serviço de acompanhamento personalizado em compras, pensado para te ajudar a escolher peças que estejam verdadeiramente alinhadas com o teu estilo, a tua paleta de cores e o teu biótipo.",
    includes: ["Acompanhamento personalizado", "Seleção estratégica de peças", "Coordenação com paleta de cores", "Otimização de investimento", "Versatilidade do guarda-roupa"],
    formFields: ["personal", "budget"],
  },
  {
    id: "closet",
    num: "06",
    title: "Triagem de Closet & Montagem de Looks",
    subtitle: "Renova o que já é teu",
    price: "500",
    priceLabel: "A partir de",
    duration: "Presencial",
    buyable: false,
    description: "Um serviço de análise e organização do teu guarda-roupa, onde revemos detalhadamente as tuas peças atuais e identificamos o que realmente valoriza a tua imagem. Criamos novas combinações e looks estratégicos a partir do que já tens.",
    includes: ["Revisão completa do guarda-roupa", "Identificação de peças-chave", "Montagem de looks estratégicos", "Lista de peças em falta", "Organização funcional do closet"],
    formFields: ["personal", "lifestyle", "closet_photos"],
  },
  {
    id: "imagem360",
    num: "07",
    title: "Consultoria de Imagem 360º",
    subtitle: "A transformação completa",
    price: "1200",
    priceLabel: "A partir de",
    duration: "Acompanhamento completo",
    buyable: false,
    description: "Uma experiência completa para garantires que a tua imagem, postura e modo de estar estejam alinhados com aquilo que ambicionas. Este serviço abrangente é desenhado para oferecer uma transformação total.",
    includes: ["Análise de Estilo Pessoal", "Análise de Biótipo", "Sessão de Coloração Pessoal", "Guia de Estilo", "Triagem do Closet", "Personal Shopping", "Montagem de Looks", "Finalização de Imagem", "Acompanhamento durante 2 meses", "Book Final"],
    formFields: ["personal", "lifestyle", "style_preferences", "body_photos", "face_photos", "budget", "closet_photos"],
  },
];

const FORM_SECTIONS = {
  personal: {
    title: "Dados Pessoais",
    fields: [
      { name: "nome", label: "Nome e Apelido", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "nascimento", label: "Data de Nascimento", type: "date", required: true },
      { name: "morada", label: "Morada", type: "text", required: true },
      { name: "telemovel", label: "Número de Telemóvel", type: "tel", required: true },
      { name: "profissao", label: "Profissão", type: "text", required: true },
    ],
  },
  lifestyle: {
    title: "Estilo de Vida",
    fields: [
      { name: "rotina_semana", label: "Como é a sua rotina durante a semana?", type: "textarea", required: true },
      { name: "rotina_fds", label: "Como é a sua rotina durante o fim-de-semana?", type: "textarea", required: true },
      { name: "hobbies", label: "Quais são os seus hobbies e interesses?", type: "textarea", required: true },
      { name: "eventos", label: "Que tipo de eventos costuma frequentar?", type: "textarea", required: false },
      { name: "viagens", label: "Viaja com frequência? Para onde?", type: "textarea", required: false },
    ],
  },
  style_preferences: {
    title: "Preferências de Estilo",
    fields: [
      { name: "estilo_atual", label: "Como descreveria o seu estilo atual?", type: "textarea", required: true },
      { name: "estilo_desejado", label: "Que imagem gostaria de projetar?", type: "textarea", required: true },
      { name: "marcas", label: "Tem marcas de referência? Quais?", type: "textarea", required: false },
      { name: "inspiracoes", label: "Quem são as suas referências de estilo?", type: "textarea", required: false },
      { name: "cores_prefere", label: "Que cores costuma usar mais?", type: "textarea", required: false },
      { name: "cores_evita", label: "Que cores evita? Porquê?", type: "textarea", required: false },
      { name: "desconforto", label: "Há algo no seu visual atual que a incomoda?", type: "textarea", required: true },
      { name: "objetivo", label: "Qual o principal objetivo com esta consultoria?", type: "textarea", required: true },
    ],
  },
  body_photos: {
    title: "Fotografias de Biótipo",
    fields: [
      { name: "foto_frente", label: "Foto de corpo inteiro — frente (roupa interior ou leggings + top, fundo contrastante)", type: "file", required: true },
      { name: "foto_costas", label: "Foto de corpo inteiro — costas", type: "file", required: true },
      { name: "foto_lateral", label: "Foto de corpo inteiro — lateral", type: "file", required: true },
    ],
  },
  face_photos: {
    title: "Fotografias do Rosto",
    fields: [
      { name: "rosto_frente", label: "Foto do rosto de frente (sem maquilhagem, cabelo amarrado, sem óculos, fundo liso)", type: "file", required: true },
      { name: "rosto_perfil", label: "Foto do rosto de perfil (fundo liso)", type: "file", required: true },
    ],
  },
  body_perception: {
    title: "A Tua Relação com o Corpo",
    fields: [
      { name: "relacao_corpo", label: "Como se sente em relação ao seu corpo?", type: "textarea", required: true },
      { name: "partes_realcar", label: "Quais as partes do seu corpo que gosta mais de realçar?", type: "textarea", required: true },
      { name: "partes_suavizar", label: "Quais as partes do seu corpo que prefere suavizar?", type: "textarea", required: true },
      { name: "dificuldade_roupa", label: "Qual a sua maior dificuldade quando escolhe roupa?", type: "textarea", required: true },
    ],
  },
  budget: {
    title: "Orçamento",
    fields: [
      { name: "orcamento_mensal", label: "Qual o orçamento mensal que dedica a vestuário?", type: "select", options: ["Menos de 100€", "100€ — 250€", "250€ — 500€", "500€ — 1000€", "Mais de 1000€"], required: true },
      { name: "investimento", label: "Qual o investimento que está disposta a fazer nesta transformação?", type: "textarea", required: false },
    ],
  },
  closet_photos: {
    title: "Fotografias do Closet",
    fields: [
      { name: "closet_geral", label: "Foto geral do seu guarda-roupa", type: "file", required: true },
      { name: "closet_detalhe", label: "Fotos de peças favoritas (até 10)", type: "file", required: false },
    ],
  },
};

// --- REPORT TEMPLATES ---
const REPORT_TEMPLATES = {
  estilo: (data) => `# Relatório de Consultoria de Estilo Pessoal

**Cliente:** ${data.nome || "[Nome]"}
**Data:** ${new Date().toLocaleDateString("pt-PT")}
**Consultora:** Cátia do Vale

---

## 1. Essência e Personalidade

Com base nas respostas fornecidas, a ${data.nome?.split(" ")[0] || "cliente"} apresenta-se como uma mulher ${data.estilo_atual || "[análise pendente]"}.

**Perfil comportamental:** [Análise DISC a preencher]

## 2. Estilo Pessoal

**Estilo atual:** ${data.estilo_atual || "[a definir]"}
**Objetivo de imagem:** ${data.estilo_desejado || "[a definir]"}
**Referências:** ${data.inspiracoes || "[não indicadas]"}

### Elementos de Design Recomendados
- **Texturas:** [a preencher]
- **Padrões:** [a preencher]
- **Tecidos:** [a preencher]
- **Cortes:** [a preencher]

## 3. Guarda-roupa Estratégico

### Peças-chave recomendadas
[Sugestões baseadas no estilo definido]

### Combinações High-Low
[Exemplos de combinações]

## 4. Acessórios

[Recomendações personalizadas]

## 5. Considerações Finais

${data.objetivo || "[Objetivos da cliente]"}

---
*Cátia do Vale · Consultoria de Imagem*
*965 803 925 · @catiadovale.consultoria*`,

  visagismo: (data) => `# Relatório de Coloração Pessoal

**Cliente:** ${data.nome || "[Nome]"}
**Data:** ${new Date().toLocaleDateString("pt-PT")}
**Consultora:** Cátia do Vale

---

## 1. Análise de Coloração

**Subtom de pele:** [a definir na sessão]
**Intensidade:** [a definir]
**Contraste:** [a definir]
**Estação:** [a definir]

## 2. Paleta de Cores Pessoal

### Cores que iluminam o rosto
[Lista de cores recomendadas]

### Cores a evitar
${data.cores_evita || "[a definir na sessão]"}

### Cores neutras da paleta
[Neutros recomendados]

## 3. Aplicação Prática

### No guarda-roupa
[Como aplicar as cores nas peças de roupa]

### Na maquilhagem
[Tons recomendados para base, olhos, lábios]

### No cabelo
[Tons de cabelo que mais favorecem]

## 4. Combinações de Cores

[Exemplos de combinações harmoniosas]

---
*Cátia do Vale · Consultoria de Imagem*
*965 803 925 · @catiadovale.consultoria*`,

  biotipo: (data) => `# Relatório de Análise de Biótipo & Valorização da Silhueta

**Cliente:** ${data.nome || "[Nome]"}
**Data:** ${new Date().toLocaleDateString("pt-PT")}
**Consultora:** Cátia do Vale

---

## 1. Análise de Biótipo

**Tipo de corpo:** [a definir com análise fotográfica]
**Proporções:** [a definir]
**Pontos de destaque:** [a definir]

## 2. Valorização da Silhueta

### Cortes recomendados
[Baseado no biótipo identificado]

### Comprimentos ideais
[Saias, vestidos, calças, casacos]

### Decotes que favorecem
[Recomendações]

### Cinturas e marcações
[Como usar a cintura a seu favor]

## 3. Tecidos e Caimento

[Tecidos recomendados vs. a evitar]

## 4. Padrões e Estampados

[Recomendações baseadas nas proporções]

## 5. Peças Estratégicas

**Tamanho roupa:** ${data.tamanho_roupa || "[a indicar]"}
**Tamanho calçado:** ${data.tamanho_calcado || "[a indicar]"}

[Lista de peças-chave para o biótipo]

---
*Cátia do Vale · Consultoria de Imagem*
*965 803 925 · @catiadovale.consultoria*`,
};

// Generate default template for services without specific template
const defaultTemplate = (serviceTitle, data) => `# Relatório — ${serviceTitle}

**Cliente:** ${data.nome || "[Nome]"}
**Data:** ${new Date().toLocaleDateString("pt-PT")}
**Consultora:** Cátia do Vale

---

## 1. Análise Inicial

${data.objetivo ? `**Objetivo:** ${data.objetivo}` : "[Objetivos a definir]"}

${data.estilo_atual ? `**Estilo atual:** ${data.estilo_atual}` : ""}
${data.estilo_desejado ? `**Imagem desejada:** ${data.estilo_desejado}` : ""}

## 2. Diagnóstico

[Análise detalhada a completar após a sessão]

## 3. Recomendações

[Recomendações personalizadas]

## 4. Plano de Ação

[Próximos passos]

## 5. Considerações Finais

[Notas finais]

---
*Cátia do Vale · Consultoria de Imagem*
*965 803 925 · @catiadovale.consultoria*`;

// --- COMPONENTS ---

function Icon({ name, size = 20 }) {
  const icons = {
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>,
    ai: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>,
    back: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 12h18M3 6h18M3 18h18"/></svg>,
    close: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    doc: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>,
    approved: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 12h18M3 6h18M3 18h18"/></svg>,
    close: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>,
    download: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>,
    wand: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8L19 13M17.8 6.2L19 5M12.2 11.8L11 13M12.2 6.2L11 5M15 9a1 1 0 11-2 0 1 1 0 012 0zM3 21l9-9"/></svg>,
  };
  return icons[name] || null;
}

function Header({ currentView, setView, clientCount }) {
  const m = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [{ label: "Serviços", view: "landing" }, { label: "Clientes", view: "clients" }, { label: "Relatórios", view: "reports" }];
  return (
    <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(10,10,10,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: m ? "0 20px" : "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: m ? 60 : 72 }}>
        <div style={{ cursor: "pointer" }} onClick={() => { setView("landing"); setMenuOpen(false); }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: m ? 18 : 22, fontWeight: 300, letterSpacing: "0.12em", color: "#fff", textTransform: "uppercase" }}>Cátia do Vale</span>
          {!m && <span style={{ fontSize: 10, letterSpacing: "0.3em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginLeft: 10 }}>Consultoria de Imagem</span>}
        </div>
        {m ? (
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", padding: 8 }}>
            <Icon name={menuOpen ? "close" : "menu"} size={22} />
          </button>
        ) : (
          <nav style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {nav.map((item) => (
              <button key={item.view} onClick={() => setView(item.view)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", color: currentView === item.view ? "#fff" : "rgba(255,255,255,0.4)", transition: "color 0.3s", position: "relative", padding: "4px 0" }}>
                {item.label}
                {item.view === "clients" && clientCount > 0 && (<span style={{ position: "absolute", top: -4, right: -16, background: "#fff", color: "#000", fontSize: 9, width: 16, height: 16, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>{clientCount}</span>)}
              </button>
            ))}
          </nav>
        )}
      </div>
      {m && menuOpen && (
        <div style={{ background: "rgba(10,10,10,0.98)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: 20 }}>
          {nav.map((item) => (
            <button key={item.view} onClick={() => { setView(item.view); setMenuOpen(false); }} style={{ display: "block", width: "100%", background: "none", border: "none", textAlign: "left", cursor: "pointer", fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", color: currentView === item.view ? "#fff" : "rgba(255,255,255,0.4)", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function LandingPage({ onSelectService }) {
  const [hoveredService, setHoveredService] = useState(null);

  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", textAlign: "center",
        padding: "120px 40px 80px",
        background: "radial-gradient(ellipse at 50% 0%, rgba(60,60,60,0.3) 0%, transparent 60%)",
      }}>
        <div style={{
          fontSize: 11, letterSpacing: "0.5em", textTransform: "uppercase",
          color: "rgba(255,255,255,0.3)", marginBottom: 40,
        }}>
          Consultoria de Imagem Personalizada
        </div>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(42px, 7vw, 88px)",
          fontWeight: 300, lineHeight: 1.05, color: "#fff",
          maxWidth: 900, margin: "0 0 32px",
        }}>
          A tua imagem conta<br/>a tua história
        </h1>
        <p style={{
          fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.45)",
          maxWidth: 520, margin: "0 0 56px", fontWeight: 300,
        }}>
          Descobre a melhor versão de ti mesma. Uma consultoria que vai além da estética — é um processo transformador de autoconhecimento e empoderamento.
        </p>
        <button
          onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
          style={{
            background: "transparent", border: "1px solid rgba(255,255,255,0.2)",
            color: "#fff", padding: "16px 48px", fontSize: 11,
            letterSpacing: "0.3em", textTransform: "uppercase", cursor: "pointer",
            transition: "all 0.4s",
          }}
          onMouseEnter={(e) => { e.target.style.background = "#fff"; e.target.style.color = "#000"; }}
          onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = "#fff"; }}
        >
          Explorar Serviços
        </button>
      </section>

      {/* Services */}
      <section id="services" style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 40px 120px" }}>
        <div style={{
          fontSize: 11, letterSpacing: "0.5em", textTransform: "uppercase",
          color: "rgba(255,255,255,0.25)", marginBottom: 60,
        }}>
          Serviços
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {SERVICES.map((service) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              onClick={() => onSelectService(service)}
              style={{
                display: "grid", gridTemplateColumns: "60px 1fr auto auto",
                gap: 32, alignItems: "center",
                padding: "32px 0",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                cursor: "pointer",
                transition: "all 0.4s",
                opacity: hoveredService && hoveredService !== service.id ? 0.3 : 1,
              }}
            >
              <span style={{
                fontFamily: "'Cormorant Garamond', serif", fontSize: 14,
                color: "rgba(255,255,255,0.2)",
              }}>{service.num}</span>
              <div>
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', serif", fontSize: 28,
                  fontWeight: 400, color: "#fff", margin: 0, lineHeight: 1.3,
                }}>{service.title}</h3>
                <p style={{
                  fontSize: 13, color: "rgba(255,255,255,0.35)", margin: "6px 0 0",
                  fontWeight: 300,
                }}>{service.subtitle}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                {service.priceLabel && (
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    {service.priceLabel}
                  </div>
                )}
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif", fontSize: 32,
                  fontWeight: 300, color: "#fff",
                }}>{service.price}€</div>
              </div>
              <div style={{
                transform: hoveredService === service.id ? "translate(0,0)" : "translate(-8px, 8px)",
                opacity: hoveredService === service.id ? 1 : 0,
                transition: "all 0.4s",
              }}>
                <Icon name="arrow" size={24} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "100px 40px", textAlign: "center",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: 14,
          fontWeight: 300, color: "rgba(255,255,255,0.3)", marginBottom: 16,
          letterSpacing: "0.3em", textTransform: "uppercase",
        }}>Contacto</div>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: 32,
          fontWeight: 300, color: "#fff", marginBottom: 8,
        }}>965 803 925</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em" }}>
          @catiadovale.consultoria
        </div>
      </section>
    </div>
  );
}

function ServiceDetail({ service, onBack, onStartForm }) {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "120px 40px 80px" }}>
      <button onClick={onBack} style={{
        background: "none", border: "none", color: "rgba(255,255,255,0.4)",
        cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
        fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase",
        marginBottom: 60, padding: 0,
      }}>
        <Icon name="back" size={16} /> Voltar
      </button>

      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.3em", marginBottom: 16 }}>
        {service.num}
      </div>
      <h1 style={{
        fontFamily: "'Cormorant Garamond', serif", fontSize: 48,
        fontWeight: 300, color: "#fff", margin: "0 0 16px", lineHeight: 1.15,
      }}>{service.title}</h1>
      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", margin: "0 0 48px" }}>
        {service.duration}
      </p>

      <p style={{
        fontSize: 16, lineHeight: 1.9, color: "rgba(255,255,255,0.55)",
        fontWeight: 300, margin: "0 0 56px",
      }}>{service.description}</p>

      <div style={{ marginBottom: 56 }}>
        <div style={{
          fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase",
          color: "rgba(255,255,255,0.25)", marginBottom: 24,
        }}>O que inclui</div>
        {service.includes.map((item, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 16,
            padding: "14px 0",
            borderTop: i === 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}>
            <Icon name="check" size={14} />
            <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontWeight: 300 }}>{item}</span>
          </div>
        ))}
      </div>

      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "40px 0",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div>
          {service.priceLabel && (
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>
              {service.priceLabel}
            </div>
          )}
          <span style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: 48,
            fontWeight: 300, color: "#fff",
          }}>{service.price}€</span>
        </div>
        {service.buyable ? (
          <button onClick={onStartForm} style={{
            background: "#fff", color: "#000", border: "none",
            padding: "18px 48px", fontSize: 11,
            letterSpacing: "0.25em", textTransform: "uppercase",
            cursor: "pointer", transition: "opacity 0.3s",
          }}
          onMouseEnter={(e) => e.target.style.opacity = "0.85"}
          onMouseLeave={(e) => e.target.style.opacity = "1"}
          >
            Iniciar Questionário
          </button>
        ) : (
          <a href="https://wa.me/351965803925" target="_blank" rel="noopener noreferrer" style={{
            background: "#fff", color: "#000", border: "none",
            padding: "18px 48px", fontSize: 11,
            letterSpacing: "0.25em", textTransform: "uppercase",
            cursor: "pointer", textDecoration: "none", display: "inline-block",
          }}>
            Contactar para Marcar
          </a>
        )}
      </div>
    </div>
  );
}

function IntakeForm({ service, onSubmit, onBack }) {
  const [formData, setFormData] = useState({});
  const [currentSection, setCurrentSection] = useState(0);
  const sections = service.formFields.map((key) => ({ key, ...FORM_SECTIONS[key] }));
  const section = sections[currentSection];

  const updateField = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection((p) => p + 1);
    } else {
      onSubmit({ ...formData, service: service.id, serviceTitle: service.title, submittedAt: new Date().toISOString() });
    }
  };

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "120px 40px 80px" }}>
      <button onClick={onBack} style={{
        background: "none", border: "none", color: "rgba(255,255,255,0.4)",
        cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
        fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase",
        marginBottom: 60, padding: 0,
      }}>
        <Icon name="back" size={16} /> Voltar
      </button>

      {/* Progress */}
      <div style={{ display: "flex", gap: 4, marginBottom: 56 }}>
        {sections.map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 2,
            background: i <= currentSection ? "#fff" : "rgba(255,255,255,0.1)",
            transition: "background 0.4s",
          }} />
        ))}
      </div>

      <div style={{
        fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.3em",
        textTransform: "uppercase", marginBottom: 12,
      }}>
        {service.title} · {currentSection + 1}/{sections.length}
      </div>

      <h2 style={{
        fontFamily: "'Cormorant Garamond', serif", fontSize: 36,
        fontWeight: 300, color: "#fff", margin: "0 0 48px",
      }}>{section.title}</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {section.fields.map((field) => (
          <div key={field.name}>
            <label style={{
              display: "block", fontSize: 12, color: "rgba(255,255,255,0.5)",
              marginBottom: 10, fontWeight: 300, lineHeight: 1.5,
            }}>
              {field.label}{field.required && <span style={{ color: "rgba(255,255,255,0.2)" }}> *</span>}
            </label>
            {field.type === "textarea" ? (
              <textarea
                value={formData[field.name] || ""}
                onChange={(e) => updateField(field.name, e.target.value)}
                rows={4}
                style={{
                  width: "100%", background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)", borderRadius: 0,
                  color: "#fff", padding: "14px 16px", fontSize: 14,
                  fontFamily: "inherit", resize: "vertical",
                  outline: "none", transition: "border-color 0.3s",
                }}
                onFocus={(e) => e.target.style.borderColor = "rgba(255,255,255,0.25)"}
                onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
            ) : field.type === "select" ? (
              <select
                value={formData[field.name] || ""}
                onChange={(e) => updateField(field.name, e.target.value)}
                style={{
                  width: "100%", background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)", borderRadius: 0,
                  color: formData[field.name] ? "#fff" : "rgba(255,255,255,0.3)",
                  padding: "14px 16px", fontSize: 14, fontFamily: "inherit",
                  outline: "none", appearance: "none",
                }}
              >
                <option value="">Selecionar...</option>
                {field.options.map((opt) => (
                  <option key={opt} value={opt} style={{ background: "#1a1a1a" }}>{opt}</option>
                ))}
              </select>
            ) : field.type === "file" ? (
              <div style={{
                border: "1px dashed rgba(255,255,255,0.1)", padding: "24px",
                textAlign: "center", color: "rgba(255,255,255,0.25)", fontSize: 12,
                cursor: "pointer",
              }}
              onClick={() => updateField(field.name, "[ficheiro carregado]")}
              >
                {formData[field.name] ? (
                  <span style={{ color: "rgba(255,255,255,0.6)" }}>✓ Ficheiro selecionado</span>
                ) : "Clique para carregar ficheiro"}
              </div>
            ) : (
              <input
                type={field.type}
                value={formData[field.name] || ""}
                onChange={(e) => updateField(field.name, e.target.value)}
                style={{
                  width: "100%", background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)", borderRadius: 0,
                  color: "#fff", padding: "14px 16px", fontSize: 14,
                  fontFamily: "inherit", outline: "none", transition: "border-color 0.3s",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => e.target.style.borderColor = "rgba(255,255,255,0.25)"}
                onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
            )}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 48, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        {currentSection > 0 && (
          <button onClick={() => setCurrentSection((p) => p - 1)} style={{
            background: "none", border: "1px solid rgba(255,255,255,0.12)",
            color: "#fff", padding: "14px 32px", fontSize: 11,
            letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer",
          }}>Anterior</button>
        )}
        <button onClick={handleNext} style={{
          background: "#fff", color: "#000", border: "none",
          padding: "14px 40px", fontSize: 11,
          letterSpacing: "0.2em", textTransform: "uppercase",
          cursor: "pointer", marginLeft: "auto",
        }}>
          {currentSection < sections.length - 1 ? "Seguinte" : "Submeter"}
        </button>
      </div>
    </div>
  );
}

function ClientsView({ clients, onSelectClient }) {
  if (clients.length === 0) {
    return (
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "120px 40px 80px", textAlign: "center" }}>
        <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}>
          Ainda não existem clientes registados.
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "120px 40px 80px" }}>
      <h2 style={{
        fontFamily: "'Cormorant Garamond', serif", fontSize: 36,
        fontWeight: 300, color: "#fff", margin: "0 0 48px",
      }}>Clientes</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {clients.map((client, i) => (
          <div
            key={i}
            onClick={() => onSelectClient(client)}
            style={{
              display: "grid", gridTemplateColumns: "1fr auto auto",
              gap: 24, alignItems: "center",
              padding: "24px 0",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              cursor: "pointer",
              transition: "opacity 0.3s",
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = "0.7"}
            onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
          >
            <div>
              <div style={{ fontSize: 16, color: "#fff", fontWeight: 400, marginBottom: 4 }}>
                {client.nome || "Sem nome"}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
                {client.serviceTitle}
              </div>
            </div>
            <div style={{
              fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase",
              color: client.reportStatus === "approved" ? "#4ade80" : client.reportStatus === "draft" ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.2)",
              border: `1px solid ${client.reportStatus === "approved" ? "rgba(74,222,128,0.3)" : "rgba(255,255,255,0.08)"}`,
              padding: "6px 14px",
            }}>
              {client.reportStatus === "approved" ? "Aprovado" : client.reportStatus === "draft" ? "Rascunho" : "Pendente"}
            </div>
            <Icon name="arrow" size={16} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportEditor({ client, onSave, onApprove, onBack }) {
  const m = useIsMobile();
  const [content, setContent] = useState(client.reportContent || "");
  const [isGen, setIsGen] = useState(false);
  const [status, setStatus] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [showAi, setShowAi] = useState(false);
  const [preview, setPreview] = useState(false);

  // Resize image to max 800px and compress to JPEG for smaller payload
  const toB64 = async (url) => {
    try {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const MAX = 800;
          let w = img.width, h = img.height;
          if (w > MAX || h > MAX) {
            if (w > h) { h = Math.round(h * MAX / w); w = MAX; }
            else { w = Math.round(w * MAX / h); h = MAX; }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.7);
          resolve({ base64: dataUrl.split(",")[1], mediaType: "image/jpeg" });
        };
        img.onerror = () => resolve(null);
        img.src = url;
      });
    } catch { return null; }
  };

  const getImgs = async () => { const imgs = []; for (const f of ["foto_frente","foto_costas","foto_lateral","rosto_frente","rosto_perfil","closet_geral","closet_detalhe"]) if (Array.isArray(client[f])) for (const x of client[f]) if (x.url) { const img = await toB64(x.url); if (img) imgs.push({ field: f, ...img }); } return imgs; };

  const callApi = async (msgs) => {
    const r = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 4096, messages: msgs }),
    });
    const d = await r.json().catch(() => null);
    if (!d) throw new Error("Sem resposta do servidor");
    if (!r.ok || d.type === "error") throw new Error(d.error?.message || d.error || d.message || `Erro ${r.status}`);
    const text = d.content?.map(i => i.text || "").filter(Boolean).join("\n");
    if (!text) throw new Error("A AI não gerou conteúdo. Verifica a API key no Render.");
    return text;
  };

  const generateReport = async () => {
    setIsGen(true); setStatus("A preparar...");
    const tFn = REPORT_TEMPLATES[client.service] || ((d) => defaultTemplate(client.serviceTitle, d));
    const tmpl = tFn(client);
    const clean = {}; for (const [k, v] of Object.entries(client)) { if (["reportContent","reportStatus","submittedAt"].includes(k)) continue; clean[k] = Array.isArray(v) && v[0]?.url ? v.map(f => f.name).join(", ") : v; }
    const prompts = { biotipo: "Analisa as fotografias e identifica biótipo, proporções e pontos fortes. Recomenda cortes, comprimentos, decotes, tecidos e peças concretas.", visagismo: "Analisa o rosto e identifica subtom, contraste, intensidade e estação. Recomenda cores específicas.", estilo: "Define o estilo e dá orientações práticas com exemplos." };
    try {
      setStatus("A analisar com AI...");
      const blocks = []; const imgs = await getImgs();
      for (const img of imgs) { blocks.push({ type: "image", source: { type: "base64", media_type: img.mediaType, data: img.base64 } }); blocks.push({ type: "text", text: `[${img.field}]` }); }
      blocks.push({ type: "text", text: `És consultora de imagem profissional. ${prompts[client.service] || ""}\n\nTEMPLATE:\n${tmpl}\n\nDADOS:\n${JSON.stringify(clean, null, 2)}\n\nPreenche TUDO. Sê concreta. PT-PT. Markdown. Responde SÓ o relatório.` });
      const text = await callApi([{ role: "user", content: blocks }]);
      setContent(text); onSave(text, "draft"); setStatus("✓ Gerado com sucesso");
    } catch (err) { setStatus("✗ Erro: " + err.message); setContent(tmpl); onSave(tmpl, "draft"); }
    setTimeout(() => setStatus(""), 5000); setIsGen(false);
  };

  const enhance = async () => {
    if (!aiPrompt.trim()) return; setIsGen(true); setStatus("A aplicar...");
    try { const text = await callApi([{ role: "user", content: `Aplica a instrução ao relatório. Devolve completo em Markdown PT-PT.\n\nRELATÓRIO:\n${content}\n\nINSTRUÇÃO:\n${aiPrompt}\n\nResponde SÓ o relatório.` }]); if (text) { setContent(text); onSave(text, "draft"); setStatus("✓ Aplicado"); } } catch (err) { setStatus("✗ " + err.message); }
    setTimeout(() => setStatus(""), 4000); setIsGen(false); setAiPrompt(""); setShowAi(false);
  };

  const exportPDF = () => { const w = window.open("", "_blank"); const h = content.replace(/^# (.+)$/gm, '<h1 style="font-size:28px;font-weight:300;font-family:Cormorant Garamond,serif">$1</h1>').replace(/^## (.+)$/gm, '<h2 style="font-size:20px;font-weight:400;margin:32px 0 12px;font-family:Cormorant Garamond,serif;border-bottom:1px solid #e5e5e5;padding-bottom:8px">$1</h2>').replace(/^### (.+)$/gm, '<h3 style="font-size:16px;font-weight:500;margin:24px 0 8px">$1</h3>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/^- (.+)$/gm, '<div style="padding:4px 0 4px 16px;border-left:2px solid #ddd;margin:4px 0">$1</div>').replace(/^---$/gm, '<hr style="border:none;border-top:1px solid #e5e5e5;margin:32px 0">').replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>'); w.document.write(`<!DOCTYPE html><html><head><title>Relatório</title><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Outfit:wght@300;400&display=swap" rel="stylesheet"><style>@page{margin:40px 48px}body{font-family:Outfit,sans-serif;font-weight:300;font-size:13px;line-height:1.8;color:#1a1a1a;max-width:700px;margin:0 auto;padding:48px}strong{font-weight:500}</style></head><body>${h}</body></html>`); w.document.close(); setTimeout(() => w.print(), 500); };

  const renderMd = (md) => md.replace(/^# (.+)$/gm, '<h1 style="font-family:Cormorant Garamond,serif;font-size:28px;font-weight:300;margin:0 0 8px">$1</h1>').replace(/^## (.+)$/gm, '<h2 style="font-family:Cormorant Garamond,serif;font-size:20px;font-weight:400;margin:28px 0 10px;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.08)">$1</h2>').replace(/^### (.+)$/gm, '<h3 style="font-size:15px;font-weight:400;margin:20px 0 6px;color:rgba(255,255,255,0.8)">$1</h3>').replace(/\*\*(.+?)\*\*/g, '<strong style="font-weight:500;color:#fff">$1</strong>').replace(/^- (.+)$/gm, '<div style="padding:3px 0 3px 14px;border-left:2px solid rgba(255,255,255,0.1);margin:3px 0;color:rgba(255,255,255,0.6)">$1</div>').replace(/^---$/gm, '<hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:24px 0">').replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');

  useEffect(() => { if (!content && !client.reportContent) { const fn = REPORT_TEMPLATES[client.service] || ((d) => defaultTemplate(client.serviceTitle, d)); setContent(fn(client)); } }, []);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: m ? "80px 16px 60px" : "120px 40px 80px" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: m ? 24 : 40, padding: 0 }}><Icon name="back" size={16} /> Voltar</button>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: m ? 24 : 32, fontWeight: 300, color: "#fff", margin: "0 0 6px" }}>Relatório — {client.nome || "Cliente"}</h2>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", margin: 0 }}>{client.serviceTitle}</p>
      </div>

      {/* Toolbar */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        <button onClick={generateReport} disabled={isGen} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: m ? "10px 14px" : "10px 20px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", opacity: isGen ? 0.5 : 1, display: "flex", alignItems: "center", gap: 6 }}><Icon name="wand" size={14} /> {isGen ? "A gerar..." : "Gerar AI"}</button>
        <button onClick={() => setShowAi(!showAi)} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "10px 16px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}><Icon name="ai" size={14} /> Refinar</button>
        <button onClick={exportPDF} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "10px 16px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}><Icon name="download" size={14} /> PDF</button>
        <button onClick={() => setPreview(!preview)} style={{ background: preview ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "10px 16px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", marginLeft: "auto" }}>{preview ? "Editar" : "Preview"}</button>
      </div>

      {status && <div style={{ padding: "10px 0", fontSize: 12, color: status.startsWith("✓") ? "#4ade80" : status.startsWith("✗") ? "#f87171" : "rgba(255,255,255,0.4)", display: "flex", alignItems: "center", gap: 8 }}>{isGen && <span style={{ display: "inline-block", width: 12, height: 12, border: "1.5px solid rgba(255,255,255,0.2)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />}{status}</div>}

      {showAi && (
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: m ? 16 : 24, marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Instruções</div>
          <div style={{ display: "flex", flexDirection: m ? "column" : "row", gap: 10 }}>
            <input value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} placeholder="Ex: Adiciona marcas acessíveis..." style={{ flex: 1, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff", padding: "12px 14px", fontSize: 13, fontFamily: "inherit", outline: "none", borderRadius: 0, boxSizing: "border-box" }} onKeyDown={(e) => e.key === "Enter" && enhance()} />
            <button onClick={enhance} disabled={isGen} style={{ background: "#fff", color: "#000", border: "none", padding: "12px 24px", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", opacity: isGen ? 0.5 : 1, whiteSpace: "nowrap" }}>Aplicar</button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
            {["Adiciona marcas", "Mais pessoal", "Peças-chave", "Dicas acessórios", "Dicas maquilhagem"].map((s) => (
              <button key={s} onClick={() => setAiPrompt(s)} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)", padding: "6px 12px", fontSize: 10, cursor: "pointer", borderRadius: 0 }}>{s}</button>
            ))}
          </div>
        </div>
      )}

      {/* Editor / Preview */}
      <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ padding: "10px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>{preview ? "PRÉ-VISUALIZAÇÃO" : "EDITOR"}</span>
          <span style={{ fontSize: 9, color: client.reportStatus === "approved" ? "#4ade80" : "rgba(255,255,255,0.25)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{client.reportStatus === "approved" ? "✓ Aprovado" : "Rascunho"}</span>
        </div>
        {preview ? (
          <div style={{ padding: m ? "20px 16px" : "32px 24px", fontSize: 14, lineHeight: 1.8, color: "rgba(255,255,255,0.65)", minHeight: 400 }} dangerouslySetInnerHTML={{ __html: renderMd(content) }} />
        ) : (
          <textarea value={content} onChange={(e) => { setContent(e.target.value); onSave(e.target.value, "draft"); }} style={{ width: "100%", minHeight: m ? 350 : 500, background: "transparent", border: "none", color: "rgba(255,255,255,0.75)", padding: m ? "16px 14px" : "24px 20px", fontSize: m ? 13 : 14, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.8, resize: "vertical", outline: "none", boxSizing: "border-box" }} />
        )}
      </div>

      <div style={{ display: "flex", flexDirection: m ? "column" : "row", justifyContent: "flex-end", gap: 12, marginTop: 20 }}>
        <button onClick={() => onSave(content, "draft")} style={{ background: "none", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", padding: "14px 28px", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><Icon name="doc" size={14} /> Guardar</button>
        <button onClick={() => { onSave(content, "approved"); onApprove(); }} style={{ background: "#fff", color: "#000", border: "none", padding: "14px 28px", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><Icon name="approved" size={14} /> Aprovar</button>
      </div>

      <details style={{ marginTop: 40 }}>
        <summary style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>Dados da cliente</summary>
        <div style={{ background: "rgba(255,255,255,0.02)", padding: m ? 14 : 20, marginTop: 8, fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 2, fontFamily: "monospace", overflowX: "auto" }}>
          {Object.entries(client).filter(([k]) => !["reportContent", "reportStatus", "service", "serviceTitle", "submittedAt"].includes(k)).map(([key, val]) => (
            <div key={key}><span style={{ color: "rgba(255,255,255,0.15)" }}>{key}:</span> {Array.isArray(val) ? val.map(f => f.name || f).join(", ") : String(val)}</div>
          ))}
        </div>
      </details>
    </div>
  );
}

function ReportsView({ clients, onSelectClient }) {
  const drafts = clients.filter((c) => c.reportStatus === "draft");
  const approved = clients.filter((c) => c.reportStatus === "approved");
  const pending = clients.filter((c) => !c.reportStatus || c.reportStatus === "pending");

  const Section = ({ title, items, emptyMsg }) => (
    <div style={{ marginBottom: 48 }}>
      <div style={{
        fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase",
        color: "rgba(255,255,255,0.2)", marginBottom: 20,
      }}>{title} ({items.length})</div>
      {items.length === 0 ? (
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.15)", padding: "16px 0" }}>{emptyMsg}</div>
      ) : items.map((c, i) => (
        <div
          key={i}
          onClick={() => onSelectClient(c)}
          style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "18px 0", borderBottom: "1px solid rgba(255,255,255,0.04)",
            cursor: "pointer", transition: "opacity 0.3s",
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = "0.6"}
          onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
        >
          <div>
            <span style={{ color: "#fff", fontSize: 14 }}>{c.nome || "Sem nome"}</span>
            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, marginLeft: 12 }}>{c.serviceTitle}</span>
          </div>
          <Icon name="edit" size={14} />
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "120px 40px 80px" }}>
      <h2 style={{
        fontFamily: "'Cormorant Garamond', serif", fontSize: 36,
        fontWeight: 300, color: "#fff", margin: "0 0 48px",
      }}>Relatórios</h2>

      <Section title="Pendentes" items={pending} emptyMsg="Nenhum relatório pendente" />
      <Section title="Rascunhos" items={drafts} emptyMsg="Nenhum rascunho" />
      <Section title="Aprovados" items={approved} emptyMsg="Nenhum relatório aprovado" />
    </div>
  );
}

function SuccessModal({ client, onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 200, backdropFilter: "blur(10px)",
    }} onClick={onClose}>
      <div style={{
        background: "#111", border: "1px solid rgba(255,255,255,0.08)",
        padding: "60px 48px", maxWidth: 480, textAlign: "center",
      }} onClick={(e) => e.stopPropagation()}>
        <div style={{ marginBottom: 24 }}>
          <Icon name="approved" size={48} />
        </div>
        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: 28,
          fontWeight: 300, color: "#fff", margin: "0 0 16px",
        }}>Relatório Aprovado</h3>
        <p style={{
          fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7,
          margin: "0 0 32px", fontWeight: 300,
        }}>
          O relatório de {client?.nome || "cliente"} foi aprovado e está pronto para envio.
        </p>
        <button onClick={onClose} style={{
          background: "#fff", color: "#000", border: "none",
          padding: "14px 40px", fontSize: 11,
          letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer",
        }}>Fechar</button>
      </div>
    </div>
  );
}

// --- MAIN APP ---
export default function App() {
  const [view, setView] = useState("landing");
  const [selectedService, setSelectedService] = useState(null);
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSelectService = (service) => {
    setSelectedService(service);
    setView("service-detail");
    window.scrollTo(0, 0);
  };

  const handleStartForm = () => {
    setView("intake-form");
    window.scrollTo(0, 0);
  };

  const handleFormSubmit = (data) => {
    const newClient = { ...data, reportStatus: "pending", reportContent: "" };
    setClients((prev) => [...prev, newClient]);
    setSelectedClient(newClient);
    setView("report-editor");
    window.scrollTo(0, 0);
  };

  const handleSaveReport = (content, status) => {
    setClients((prev) =>
      prev.map((c) =>
        c === selectedClient ? { ...c, reportContent: content, reportStatus: status } : c
      )
    );
    setSelectedClient((prev) => ({ ...prev, reportContent: content, reportStatus: status }));
  };

  const handleApproveReport = () => {
    setShowSuccess(true);
  };

  const handleSelectClient = (client) => {
    setSelectedClient(client);
    setView("report-editor");
    window.scrollTo(0, 0);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#fff",
      fontFamily: "'Outfit', 'Helvetica Neue', sans-serif",
      fontWeight: 300,
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Outfit:wght@200;300;400;500&family=JetBrains+Mono:wght@300;400&display=swap" rel="stylesheet" />

      <Header currentView={view} setView={setView} clientCount={clients.length} />

      {view === "landing" && (
        <LandingPage onSelectService={handleSelectService} />
      )}

      {view === "service-detail" && selectedService && (
        <ServiceDetail
          service={selectedService}
          onBack={() => { setView("landing"); window.scrollTo(0, 0); }}
          onStartForm={handleStartForm}
        />
      )}

      {view === "intake-form" && selectedService && (
        <IntakeForm
          service={selectedService}
          onSubmit={handleFormSubmit}
          onBack={() => { setView("service-detail"); window.scrollTo(0, 0); }}
        />
      )}

      {view === "clients" && (
        <ClientsView clients={clients} onSelectClient={handleSelectClient} />
      )}

      {view === "reports" && (
        <ReportsView clients={clients} onSelectClient={handleSelectClient} />
      )}

      {view === "report-editor" && selectedClient && (
        <ReportEditor
          client={selectedClient}
          onSave={handleSaveReport}
          onApprove={handleApproveReport}
          onBack={() => { setView("clients"); window.scrollTo(0, 0); }}
        />
      )}

      {showSuccess && (
        <SuccessModal
          client={selectedClient}
          onClose={() => { setShowSuccess(false); setView("clients"); }}
        />
      )}
    </div>
  );
}
