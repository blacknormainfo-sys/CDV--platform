import { useState, useEffect, useRef } from "react";

const SERVICES = [
  {
    id: "estilo",
    num: "01",
    title: "Consultoria de Estilo Pessoal",
    subtitle: "Descobre a tua essência através do estilo",
    price: "240",
    priceLabel: "A partir de",
    duration: "Online ou Presencial",
    description: "Um processo profundamente personalizado que te convida a descobrir e compreender o teu estilo pessoal de forma autêntica e alinhada com a tua essência. Mais do que uma simples análise de roupa, trata-se de um trabalho de autoconhecimento, no qual exploramos a tua identidade, os teus valores, o teu estilo de vida e a imagem que desejas projetar ao mundo.",
    includes: ["Análise de personalidade e essência", "Definição do estilo pessoal", "Elementos de design personalizados", "Orientações práticas de guarda-roupa", "Guia digital completo"],
    formFields: ["personal", "lifestyle", "style_preferences"],
  },
  {
    id: "biotipo",
    num: "02",
    title: "Análise de Biótipo & Valorização da Silhueta",
    subtitle: "Conhece e valoriza o teu corpo",
    price: "240",
    priceLabel: "A partir de",
    duration: "Online ou Presencial",
    description: "Um processo personalizado que vai além das medidas, focando-se na compreensão das tuas proporções corporais e na estrutura natural do teu corpo. O objetivo é identificar o que te valoriza de forma harmoniosa, respeitando a tua individualidade.",
    includes: ["Análise de proporções corporais", "Identificação de cortes e comprimentos ideais", "Recomendações de tecidos e padrões", "Orientação sobre decotes e cinturas", "Guia de valorização da silhueta"],
    formFields: ["personal", "body_photos", "clothing_sizes"],
  },
  {
    id: "coloracao",
    num: "03",
    title: "Consultoria de Coloração Pessoal",
    subtitle: "Descobre a paleta que te ilumina",
    price: "150",
    priceLabel: "",
    duration: "Presencial · 1h30 · ArtMed Clinic Ponte de Lima",
    description: "Uma experiência transformadora que vai mudar a forma como utilizas as cores no teu dia a dia. Vais descobrir a tua paleta ideal e aprender a combinar cores com harmonia e segurança — tanto na roupa como nos acessórios e na maquilhagem.",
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
    description: "Um serviço de acompanhamento personalizado em compras, pensado para te ajudar a escolher peças que estejam verdadeiramente alinhadas com o teu estilo, a tua paleta de cores e o teu biótipo.",
    includes: ["Acompanhamento personalizado", "Seleção estratégica de peças", "Coordenação com paleta de cores", "Otimização de investimento", "Versatilidade do guarda-roupa"],
    formFields: ["personal", "clothing_sizes", "budget"],
  },
  {
    id: "closet",
    num: "06",
    title: "Triagem de Closet & Montagem de Looks",
    subtitle: "Renova o que já é teu",
    price: "500",
    priceLabel: "A partir de",
    duration: "Presencial",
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
    description: "Uma experiência completa para garantires que a tua imagem, postura e modo de estar estejam alinhados com aquilo que ambicionas. Este serviço abrangente é desenhado para oferecer uma transformação total.",
    includes: ["Análise de Estilo Pessoal", "Análise de Biótipo", "Sessão de Coloração Pessoal", "Guia de Estilo", "Triagem do Closet", "Personal Shopping", "Montagem de Looks", "Finalização de Imagem", "Acompanhamento durante 2 meses", "Book Final"],
    formFields: ["personal", "lifestyle", "style_preferences", "body_photos", "face_photos", "clothing_sizes", "budget", "closet_photos"],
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
      { name: "estado_civil", label: "Estado Civil", type: "select", options: ["Solteira", "Casada", "Divorciada", "Viúva", "União de facto"], required: true },
      { name: "filhos", label: "Tem filhos? Se sim, quantos e com que idades?", type: "textarea", required: true },
      { name: "profissao", label: "Profissão", type: "text", required: true },
      { name: "local_trabalho", label: "Onde trabalha?", type: "text", required: true },
      { name: "cargo", label: "Qual o cargo? É de liderança?", type: "text", required: true },
      { name: "dress_code", label: "No seu trabalho existe algum Dress Code? Tem dificuldades relacionadas?", type: "textarea", required: false },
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
  clothing_sizes: {
    title: "Tamanhos",
    fields: [
      { name: "tamanho_roupa", label: "Tamanho de roupa habitual", type: "text", required: true },
      { name: "tamanho_calcado", label: "Tamanho de calçado", type: "text", required: true },
      { name: "tamanho_soutien", label: "Tamanho de soutien (se aplicável)", type: "text", required: false },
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

const REPORT_TEMPLATES = {
  estilo: (data) => `# Relatório de Consultoria de Estilo Pessoal\n\n**Cliente:** ${data.nome || "[Nome]"}\n**Data:** ${new Date().toLocaleDateString("pt-PT")}\n**Consultora:** Cátia do Vale\n\n---\n\n## 1. Essência e Personalidade\n\n[Análise a preencher com base nos dados da cliente]\n\n## 2. Estilo Pessoal\n\n**Estilo atual:** ${data.estilo_atual || "[a definir]"}\n**Objetivo de imagem:** ${data.estilo_desejado || "[a definir]"}\n\n### Elementos de Design Recomendados\n- **Texturas:** [a preencher]\n- **Padrões:** [a preencher]\n- **Tecidos:** [a preencher]\n- **Cortes:** [a preencher]\n\n## 3. Guarda-roupa Estratégico\n\n[Peças-chave recomendadas]\n\n## 4. Acessórios\n\n[Recomendações personalizadas]\n\n## 5. Considerações Finais\n\n${data.objetivo || "[Objetivos da cliente]"}\n\n---\n*Cátia do Vale · Consultoria de Imagem*`,

  biotipo: (data) => `# Relatório de Análise de Biótipo & Valorização da Silhueta\n\n**Cliente:** ${data.nome || "[Nome]"}\n**Data:** ${new Date().toLocaleDateString("pt-PT")}\n**Consultora:** Cátia do Vale\n\n---\n\n## 1. Análise de Biótipo\n\n**Tipo de corpo:** [a definir com análise fotográfica]\n**Proporções:** [a definir]\n**Pontos de destaque:** [a definir]\n\n## 2. Valorização da Silhueta\n\n### Cortes recomendados\n[Baseado no biótipo identificado]\n\n### Comprimentos ideais\n[Saias, vestidos, calças, casacos]\n\n### Decotes que favorecem\n[Recomendações]\n\n### Cinturas e marcações\n[Como usar a cintura a seu favor]\n\n## 3. Tecidos e Caimento\n\n[Tecidos recomendados vs. a evitar]\n\n## 4. Padrões e Estampados\n\n[Recomendações baseadas nas proporções]\n\n## 5. Peças Estratégicas\n\n**Tamanho roupa:** ${data.tamanho_roupa || "[a indicar]"}\n**Tamanho calçado:** ${data.tamanho_calcado || "[a indicar]"}\n\n[Lista de peças-chave para o biótipo]\n\n---\n*Cátia do Vale · Consultoria de Imagem*`,

  coloracao: (data) => `# Relatório de Coloração Pessoal\n\n**Cliente:** ${data.nome || "[Nome]"}\n**Data:** ${new Date().toLocaleDateString("pt-PT")}\n**Consultora:** Cátia do Vale\n\n---\n\n## 1. Análise de Coloração\n\n**Subtom de pele:** [a definir]\n**Intensidade:** [a definir]\n**Contraste:** [a definir]\n**Estação:** [a definir]\n\n## 2. Paleta de Cores Pessoal\n\n### Cores que iluminam o rosto\n[Lista de cores recomendadas]\n\n### Cores a evitar\n[a definir]\n\n### Cores neutras da paleta\n[Neutros recomendados]\n\n## 3. Aplicação Prática\n\n### No guarda-roupa\n[Como aplicar as cores]\n\n### Na maquilhagem\n[Tons recomendados]\n\n### No cabelo\n[Tons que favorecem]\n\n---\n*Cátia do Vale · Consultoria de Imagem*`,
};

const defaultTemplate = (serviceTitle, data) => `# Relatório — ${serviceTitle}\n\n**Cliente:** ${data.nome || "[Nome]"}\n**Data:** ${new Date().toLocaleDateString("pt-PT")}\n**Consultora:** Cátia do Vale\n\n---\n\n## 1. Análise Inicial\n\n${data.objetivo ? `**Objetivo:** ${data.objetivo}` : "[Objetivos a definir]"}\n\n## 2. Diagnóstico\n\n[Análise detalhada a completar]\n\n## 3. Recomendações\n\n[Recomendações personalizadas]\n\n## 4. Plano de Ação\n\n[Próximos passos]\n\n---\n*Cátia do Vale · Consultoria de Imagem*`;

// --- ICONS ---
function Icon({ name, size = 20 }) {
  const icons = {
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    ai: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>,
    back: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>,
    doc: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>,
    approved: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>,
  };
  return icons[name] || null;
}

// --- HEADER ---
function Header({ currentView, setView, clientCount }) {
  return (
    <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(10,10,10,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div style={{ cursor: "pointer", display: "flex", alignItems: "baseline", gap: 8 }} onClick={() => setView("landing")}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 300, letterSpacing: "0.15em", color: "#fff", textTransform: "uppercase" }}>Cátia do Vale</span>
          <span style={{ fontSize: 10, letterSpacing: "0.3em", color: "rgba(255,255,255,0.35)", textTransform: "uppercase" }}>Consultoria de Imagem</span>
        </div>
        <nav style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {[{ label: "Serviços", view: "landing" }, { label: "Clientes", view: "clients" }, { label: "Relatórios", view: "reports" }].map((item) => (
            <button key={item.view} onClick={() => setView(item.view)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", color: currentView === item.view ? "#fff" : "rgba(255,255,255,0.4)", transition: "color 0.3s", position: "relative", padding: "4px 0" }}>
              {item.label}
              {item.view === "clients" && clientCount > 0 && (
                <span style={{ position: "absolute", top: -4, right: -16, background: "#fff", color: "#000", fontSize: 9, width: 16, height: 16, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>{clientCount}</span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

// --- LANDING ---
function LandingPage({ onSelectService }) {
  const [hovered, setHovered] = useState(null);
  return (
    <div>
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "120px 40px 80px", background: "radial-gradient(ellipse at 50% 0%, rgba(60,60,60,0.3) 0%, transparent 60%)" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.5em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 40 }}>Consultoria de Imagem Personalizada</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(42px, 7vw, 88px)", fontWeight: 300, lineHeight: 1.05, color: "#fff", maxWidth: 900, margin: "0 0 32px" }}>A tua imagem conta<br />a tua história</h1>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.45)", maxWidth: 520, margin: "0 0 56px", fontWeight: 300 }}>Descobre a melhor versão de ti mesma. Uma consultoria que vai além da estética — é um processo transformador de autoconhecimento e empoderamento.</p>
        <button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "16px 48px", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.4s" }} onMouseEnter={(e) => { e.target.style.background = "#fff"; e.target.style.color = "#000"; }} onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = "#fff"; }}>Explorar Serviços</button>
      </section>
      <section id="services" style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 40px 120px" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.5em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: 60 }}>Serviços</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {SERVICES.map((s) => (
            <div key={s.id} onMouseEnter={() => setHovered(s.id)} onMouseLeave={() => setHovered(null)} onClick={() => onSelectService(s)} style={{ display: "grid", gridTemplateColumns: "60px 1fr auto auto", gap: 32, alignItems: "center", padding: "32px 0", borderTop: "1px solid rgba(255,255,255,0.06)", cursor: "pointer", transition: "all 0.4s", opacity: hovered && hovered !== s.id ? 0.3 : 1 }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14, color: "rgba(255,255,255,0.2)" }}>{s.num}</span>
              <div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 400, color: "#fff", margin: 0, lineHeight: 1.3 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", margin: "6px 0 0", fontWeight: 300 }}>{s.subtitle}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                {s.priceLabel && <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.priceLabel}</div>}
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 300, color: "#fff" }}>{s.price}€</div>
              </div>
              <div style={{ transform: hovered === s.id ? "translate(0,0)" : "translate(-8px,8px)", opacity: hovered === s.id ? 1 : 0, transition: "all 0.4s" }}><Icon name="arrow" size={24} /></div>
            </div>
          ))}
        </div>
      </section>
      <section style={{ padding: "100px 40px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14, fontWeight: 300, color: "rgba(255,255,255,0.3)", marginBottom: 16, letterSpacing: "0.3em", textTransform: "uppercase" }}>Contacto</div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 300, color: "#fff", marginBottom: 8 }}>965 803 925</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em" }}>@catiadovale.consultoria</div>
      </section>
    </div>
  );
}

// --- SERVICE DETAIL ---
function ServiceDetail({ service, onBack, onStartForm }) {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "120px 40px 80px" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 60, padding: 0 }}><Icon name="back" size={16} /> Voltar</button>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.3em", marginBottom: 16 }}>{service.num}</div>
      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 300, color: "#fff", margin: "0 0 16px", lineHeight: 1.15 }}>{service.title}</h1>
      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", margin: "0 0 48px" }}>{service.duration}</p>
      <p style={{ fontSize: 16, lineHeight: 1.9, color: "rgba(255,255,255,0.55)", fontWeight: 300, margin: "0 0 56px" }}>{service.description}</p>
      <div style={{ marginBottom: 56 }}>
        <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: 24 }}>O que inclui</div>
        {service.includes.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderTop: i === 0 ? "1px solid rgba(255,255,255,0.06)" : "none", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <Icon name="check" size={14} /><span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", fontWeight: 300 }}>{item}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "40px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div>
          {service.priceLabel && <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>{service.priceLabel}</div>}
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 300, color: "#fff" }}>{service.price}€</span>
        </div>
        <button onClick={onStartForm} style={{ background: "#fff", color: "#000", border: "none", padding: "18px 48px", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", cursor: "pointer" }}>Iniciar Questionário</button>
      </div>
    </div>
  );
}

// --- INTAKE FORM ---
function IntakeForm({ service, onSubmit, onBack }) {
  const [formData, setFormData] = useState({});
  const [currentSection, setCurrentSection] = useState(0);
  const sections = service.formFields.map((key) => ({ key, ...FORM_SECTIONS[key] }));
  const section = sections[currentSection];
  const updateField = (name, value) => setFormData((p) => ({ ...p, [name]: value }));

  const handleNext = () => {
    if (currentSection < sections.length - 1) setCurrentSection((p) => p + 1);
    else onSubmit({ ...formData, service: service.id, serviceTitle: service.title, submittedAt: new Date().toISOString() });
  };

  const inputStyle = { width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 0, color: "#fff", padding: "14px 16px", fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box" };

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "120px 40px 80px" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 60, padding: 0 }}><Icon name="back" size={16} /> Voltar</button>
      <div style={{ display: "flex", gap: 4, marginBottom: 56 }}>
        {sections.map((_, i) => (<div key={i} style={{ flex: 1, height: 2, background: i <= currentSection ? "#fff" : "rgba(255,255,255,0.1)", transition: "background 0.4s" }} />))}
      </div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 12 }}>{service.title} · {currentSection + 1}/{sections.length}</div>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 300, color: "#fff", margin: "0 0 48px" }}>{section.title}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {section.fields.map((field) => (
          <div key={field.name}>
            <label style={{ display: "block", fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 10, fontWeight: 300, lineHeight: 1.5 }}>{field.label}{field.required && <span style={{ color: "rgba(255,255,255,0.2)" }}> *</span>}</label>
            {field.type === "textarea" ? (
              <textarea value={formData[field.name] || ""} onChange={(e) => updateField(field.name, e.target.value)} rows={4} style={{ ...inputStyle, resize: "vertical" }} />
            ) : field.type === "select" ? (
              <select value={formData[field.name] || ""} onChange={(e) => updateField(field.name, e.target.value)} style={{ ...inputStyle, color: formData[field.name] ? "#fff" : "rgba(255,255,255,0.3)", appearance: "none" }}>
                <option value="">Selecionar...</option>
                {field.options.map((opt) => (<option key={opt} value={opt} style={{ background: "#1a1a1a" }}>{opt}</option>))}
              </select>
            ) : field.type === "file" ? (
              <div>
                <input type="file" accept="image/*" multiple={field.name.includes("detalhe")} id={`file-${field.name}`} style={{ display: "none" }} onChange={(e) => {
                  const files = Array.from(e.target.files);
                  if (files.length > 0) {
                    const previews = files.map((f) => ({ name: f.name, size: (f.size / 1024).toFixed(0) + " KB", url: URL.createObjectURL(f) }));
                    updateField(field.name, previews);
                  }
                }} />
                <div onClick={() => document.getElementById(`file-${field.name}`).click()} style={{ border: formData[field.name] ? "1px solid rgba(255,255,255,0.12)" : "1px dashed rgba(255,255,255,0.1)", padding: "24px", textAlign: "center", color: "rgba(255,255,255,0.25)", fontSize: 12, cursor: "pointer" }}>
                  {formData[field.name] ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                        {formData[field.name].map((f, fi) => (<img key={fi} src={f.url} alt={f.name} style={{ width: 64, height: 64, objectFit: "cover", border: "1px solid rgba(255,255,255,0.1)" }} />))}
                      </div>
                      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>{formData[field.name].length} ficheiro(s) · Clique para substituir</span>
                    </div>
                  ) : (<div><div style={{ marginBottom: 8, fontSize: 20, opacity: 0.3 }}>↑</div>Clique para carregar imagem</div>)}
                </div>
              </div>
            ) : (
              <input type={field.type} value={formData[field.name] || ""} onChange={(e) => updateField(field.name, e.target.value)} style={inputStyle} />
            )}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 48, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        {currentSection > 0 && <button onClick={() => setCurrentSection((p) => p - 1)} style={{ background: "none", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", padding: "14px 32px", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}>Anterior</button>}
        <button onClick={handleNext} style={{ background: "#fff", color: "#000", border: "none", padding: "14px 40px", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", marginLeft: "auto" }}>{currentSection < sections.length - 1 ? "Seguinte" : "Submeter"}</button>
      </div>
    </div>
  );
}

// --- CLIENTS VIEW ---
function ClientsView({ clients, onSelectClient }) {
  if (clients.length === 0) return <div style={{ maxWidth: 800, margin: "0 auto", padding: "120px 40px 80px", textAlign: "center" }}><div style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}>Ainda não existem clientes registados.</div></div>;
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "120px 40px 80px" }}>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 300, color: "#fff", margin: "0 0 48px" }}>Clientes</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {clients.map((client, i) => (
          <div key={i} onClick={() => onSelectClient(client)} style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 24, alignItems: "center", padding: "24px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", cursor: "pointer" }}>
            <div>
              <div style={{ fontSize: 16, color: "#fff", fontWeight: 400, marginBottom: 4 }}>{client.nome || "Sem nome"}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{client.serviceTitle}</div>
            </div>
            <div style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: client.reportStatus === "approved" ? "#4ade80" : "rgba(255,255,255,0.3)", border: `1px solid ${client.reportStatus === "approved" ? "rgba(74,222,128,0.3)" : "rgba(255,255,255,0.08)"}`, padding: "6px 14px" }}>
              {client.reportStatus === "approved" ? "Aprovado" : client.reportStatus === "draft" ? "Rascunho" : "Pendente"}
            </div>
            <Icon name="arrow" size={16} />
          </div>
        ))}
      </div>
    </div>
  );
}

// --- REPORT EDITOR ---
function ReportEditor({ client, onSave, onApprove, onBack }) {
  const [content, setContent] = useState(client.reportContent || "");
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStatus, setGenStatus] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [showAiPanel, setShowAiPanel] = useState(false);

  const urlToBase64 = async (url) => {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve({ base64: reader.result.split(",")[1], mediaType: blob.type || "image/jpeg" });
        reader.readAsDataURL(blob);
      });
    } catch { return null; }
  };

  const getClientImages = async () => {
    const imageFields = ["foto_frente", "foto_costas", "foto_lateral", "rosto_frente", "rosto_perfil", "closet_geral", "closet_detalhe"];
    const images = [];
    for (const field of imageFields) {
      const files = client[field];
      if (Array.isArray(files)) {
        for (const f of files) {
          if (f.url) {
            const img = await urlToBase64(f.url);
            if (img) images.push({ field, name: f.name, ...img });
          }
        }
      }
    }
    return images;
  };

  const callApi = async (messages) => {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 4096, messages }),
    });
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error || `HTTP ${response.status}`);
    }
    const data = await response.json();
    return data.content?.map((i) => i.text || "").filter(Boolean).join("\n") || "";
  };

  const generateReport = async () => {
    setIsGenerating(true);
    setGenStatus("A preparar imagens...");
    const templateFn = REPORT_TEMPLATES[client.service] || ((d) => defaultTemplate(client.serviceTitle, d));
    const template = templateFn(client);

    const clientClean = {};
    for (const [k, v] of Object.entries(client)) {
      if (["reportContent", "reportStatus", "submittedAt"].includes(k)) continue;
      if (Array.isArray(v) && v[0]?.url) clientClean[k] = v.map((f) => f.name).join(", ");
      else clientClean[k] = v;
    }

    const servicePrompts = {
      biotipo: `És uma consultora de imagem profissional especializada em análise de biótipo. Analisa as fotografias da cliente.\n\nCom base nas FOTOGRAFIAS identifica:\n- Tipo de corpo/biótipo (ampulheta, retângulo, triângulo, triângulo invertido, oval)\n- Proporções corporais\n- Pontos fortes a valorizar\n\nCom base nas FOTOS DO ROSTO identifica formato do rosto e recomendações de decotes.\n\nDá recomendações CONCRETAS com cortes exatos, tipos de peças e exemplos práticos.`,
      coloracao: `És uma consultora especializada em coloração pessoal. Analisa as fotos do rosto.\n\nIdentifica subtom de pele, contraste, intensidade e estação.\nRecomenda cores específicas para roupa, maquilhagem e cabelo.`,
      estilo: `És uma consultora especializada em estilo pessoal. Cria um relatório detalhado com orientações práticas e concretas.`,
    };

    const promptText = `${servicePrompts[client.service] || "És uma consultora de imagem profissional."}\n\nTEMPLATE:\n${template}\n\nDADOS DA CLIENTE:\n${JSON.stringify(clientClean, null, 2)}\n\nPreenche TODAS as secções com recomendações específicas. Usa português de Portugal. Formato Markdown. Responde APENAS com o relatório.`;

    try {
      setGenStatus("A analisar com AI...");
      const contentBlocks = [];
      const images = await getClientImages();
      for (const img of images) {
        contentBlocks.push({ type: "image", source: { type: "base64", media_type: img.mediaType, data: img.base64 } });
        contentBlocks.push({ type: "text", text: `[Imagem: ${img.field} — ${img.name}]` });
      }
      contentBlocks.push({ type: "text", text: promptText });

      const text = await callApi([{ role: "user", content: contentBlocks }]);
      if (text) { setContent(text); onSave(text, "draft"); setGenStatus("✓ Relatório gerado com sucesso"); }
      else throw new Error("Resposta vazia");
    } catch (err) {
      console.error("AI error:", err);
      setGenStatus("✗ Erro: " + err.message + ". A usar template.");
      setContent(template);
      onSave(template, "draft");
    }
    setTimeout(() => setGenStatus(""), 5000);
    setIsGenerating(false);
  };

  const enhanceWithAi = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    setGenStatus("A aplicar alterações...");
    try {
      const text = await callApi([{ role: "user", content: `És uma consultora de imagem. Aplica a instrução ao relatório e devolve-o completo e atualizado em Markdown (PT-PT).\n\nRELATÓRIO:\n${content}\n\nINSTRUÇÃO:\n${aiPrompt}\n\nResponde APENAS com o relatório.` }]);
      if (text) { setContent(text); onSave(text, "draft"); setGenStatus("✓ Alterações aplicadas"); }
    } catch (err) { setGenStatus("✗ Erro: " + err.message); }
    setTimeout(() => setGenStatus(""), 4000);
    setIsGenerating(false);
    setAiPrompt("");
    setShowAiPanel(false);
  };

  useEffect(() => {
    if (!content && !client.reportContent) {
      const fn = REPORT_TEMPLATES[client.service] || ((d) => defaultTemplate(client.serviceTitle, d));
      setContent(fn(client));
    }
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "120px 40px 80px" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 40, padding: 0 }}><Icon name="back" size={16} /> Voltar</button>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 300, color: "#fff", margin: "0 0 8px" }}>Relatório — {client.nome || "Cliente"}</h2>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", margin: 0 }}>{client.serviceTitle}</p>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => setShowAiPanel(!showAiPanel)} style={{ background: "none", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", padding: "10px 20px", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}><Icon name="ai" size={14} /> AI Assist</button>
          <button onClick={generateReport} disabled={isGenerating} style={{ background: "none", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", padding: "10px 20px", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", opacity: isGenerating ? 0.5 : 1 }}>{isGenerating ? "A gerar..." : "Gerar com AI"}</button>
        </div>
      </div>

      {genStatus && (
        <div style={{ padding: "12px 0", fontSize: 12, fontWeight: 300, color: genStatus.startsWith("✓") ? "#4ade80" : genStatus.startsWith("✗") ? "#f87171" : "rgba(255,255,255,0.4)", display: "flex", alignItems: "center", gap: 8 }}>
          {isGenerating && <span style={{ display: "inline-block", width: 12, height: 12, border: "1.5px solid rgba(255,255,255,0.2)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />}
          {genStatus}
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {showAiPanel && (
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: 24, marginBottom: 24 }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Instruções para a AI</div>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", margin: "0 0 16px", lineHeight: 1.6 }}>Descreve o que queres alterar. Ex: "Adiciona sugestões de marcas", "Torna mais pessoal", "Sugere peças da Zara".</p>
          <div style={{ display: "flex", gap: 12 }}>
            <input value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} placeholder="Ex: Adiciona sugestões de marcas acessíveis..." style={{ flex: 1, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff", padding: "12px 16px", fontSize: 13, fontFamily: "inherit", outline: "none", borderRadius: 0 }} onKeyDown={(e) => e.key === "Enter" && enhanceWithAi()} />
            <button onClick={enhanceWithAi} disabled={isGenerating} style={{ background: "#fff", color: "#000", border: "none", padding: "12px 24px", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", opacity: isGenerating ? 0.5 : 1, whiteSpace: "nowrap" }}>Aplicar</button>
          </div>
        </div>
      )}

      <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em" }}>EDITOR MARKDOWN</span>
          <span style={{ fontSize: 10, color: client.reportStatus === "approved" ? "#4ade80" : "rgba(255,255,255,0.3)", letterSpacing: "0.15em", textTransform: "uppercase" }}>{client.reportStatus === "approved" ? "✓ Aprovado" : "Rascunho"}</span>
        </div>
        <textarea value={content} onChange={(e) => { setContent(e.target.value); onSave(e.target.value, "draft"); }} style={{ width: "100%", minHeight: 500, background: "transparent", border: "none", color: "rgba(255,255,255,0.75)", padding: "24px 20px", fontSize: 14, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.8, resize: "vertical", outline: "none", boxSizing: "border-box" }} />
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, marginTop: 24 }}>
        <button onClick={() => onSave(content, "draft")} style={{ background: "none", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", padding: "14px 32px", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}><Icon name="doc" size={14} /> Guardar Rascunho</button>
        <button onClick={() => { onSave(content, "approved"); onApprove(); }} style={{ background: "#fff", color: "#000", border: "none", padding: "14px 32px", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}><Icon name="approved" size={14} /> Aprovar & Enviar</button>
      </div>

      <details style={{ marginTop: 48 }}>
        <summary style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", padding: "16px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>Dados da cliente</summary>
        <div style={{ background: "rgba(255,255,255,0.02)", padding: 20, marginTop: 8, fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 2, fontFamily: "monospace" }}>
          {Object.entries(client).filter(([k]) => !["reportContent", "reportStatus", "service", "serviceTitle", "submittedAt"].includes(k)).map(([key, val]) => (
            <div key={key}><span style={{ color: "rgba(255,255,255,0.2)" }}>{key}:</span> {Array.isArray(val) ? val.map(f => f.name || f).join(", ") : String(val)}</div>
          ))}
        </div>
      </details>
    </div>
  );
}

// --- REPORTS VIEW ---
function ReportsView({ clients, onSelectClient }) {
  const Section = ({ title, items, emptyMsg }) => (
    <div style={{ marginBottom: 48 }}>
      <div style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)", marginBottom: 20 }}>{title} ({items.length})</div>
      {items.length === 0 ? <div style={{ fontSize: 13, color: "rgba(255,255,255,0.15)", padding: "16px 0" }}>{emptyMsg}</div> : items.map((c, i) => (
        <div key={i} onClick={() => onSelectClient(c)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderBottom: "1px solid rgba(255,255,255,0.04)", cursor: "pointer" }}>
          <div><span style={{ color: "#fff", fontSize: 14 }}>{c.nome || "Sem nome"}</span><span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, marginLeft: 12 }}>{c.serviceTitle}</span></div>
          <Icon name="edit" size={14} />
        </div>
      ))}
    </div>
  );
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "120px 40px 80px" }}>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 300, color: "#fff", margin: "0 0 48px" }}>Relatórios</h2>
      <Section title="Pendentes" items={clients.filter(c => !c.reportStatus || c.reportStatus === "pending")} emptyMsg="Nenhum pendente" />
      <Section title="Rascunhos" items={clients.filter(c => c.reportStatus === "draft")} emptyMsg="Nenhum rascunho" />
      <Section title="Aprovados" items={clients.filter(c => c.reportStatus === "approved")} emptyMsg="Nenhum aprovado" />
    </div>
  );
}

// --- SUCCESS MODAL ---
function SuccessModal({ client, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, backdropFilter: "blur(10px)" }} onClick={onClose}>
      <div style={{ background: "#111", border: "1px solid rgba(255,255,255,0.08)", padding: "60px 48px", maxWidth: 480, textAlign: "center" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ marginBottom: 24 }}><Icon name="approved" size={48} /></div>
        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 300, color: "#fff", margin: "0 0 16px" }}>Relatório Aprovado</h3>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, margin: "0 0 32px", fontWeight: 300 }}>O relatório de {client?.nome || "cliente"} foi aprovado e está pronto para envio.</p>
        <button onClick={onClose} style={{ background: "#fff", color: "#000", border: "none", padding: "14px 40px", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer" }}>Fechar</button>
      </div>
    </div>
  );
}

// --- MAIN APP ---
export default function App() {
  const [view, setView] = useState("landing");
  const [selectedService, setSelectedService] = useState(null);
  const [clients, setClients] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cv_clients")) || []; } catch { return []; }
  });
  const [selectedClient, setSelectedClient] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => { localStorage.setItem("cv_clients", JSON.stringify(clients)); }, [clients]);

  const go = (v) => { setView(v); window.scrollTo(0, 0); };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", fontFamily: "'Outfit', 'Helvetica Neue', sans-serif", fontWeight: 300 }}>
      <Header currentView={view} setView={go} clientCount={clients.length} />

      {view === "landing" && <LandingPage onSelectService={(s) => { setSelectedService(s); go("service-detail"); }} />}
      {view === "service-detail" && selectedService && <ServiceDetail service={selectedService} onBack={() => go("landing")} onStartForm={() => go("intake-form")} />}
      {view === "intake-form" && selectedService && <IntakeForm service={selectedService} onSubmit={(data) => {
        const c = { ...data, reportStatus: "pending", reportContent: "" };
        setClients((p) => [...p, c]);
        setSelectedClient(c);
        go("report-editor");
      }} onBack={() => go("service-detail")} />}
      {view === "clients" && <ClientsView clients={clients} onSelectClient={(c) => { setSelectedClient(c); go("report-editor"); }} />}
      {view === "reports" && <ReportsView clients={clients} onSelectClient={(c) => { setSelectedClient(c); go("report-editor"); }} />}
      {view === "report-editor" && selectedClient && <ReportEditor client={selectedClient} onSave={(content, status) => {
        setClients((p) => p.map((c) => c === selectedClient ? { ...c, reportContent: content, reportStatus: status } : c));
        setSelectedClient((p) => ({ ...p, reportContent: content, reportStatus: status }));
      }} onApprove={() => setShowSuccess(true)} onBack={() => go("clients")} />}
      {showSuccess && <SuccessModal client={selectedClient} onClose={() => { setShowSuccess(false); go("clients"); }} />}
    </div>
  );
}
