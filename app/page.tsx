import { FaRegSmile, FaShieldAlt, FaTeethOpen, FaTooth, FaWhatsapp } from "react-icons/fa";

const whatsappUrl =
  "https://wa.me/5513988565225?text=Ol%C3%A1%2C%20encontrei%20o%20site%20da%20Cl%C3%ADnica%20Lumea%20e%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20uma%20avalia%C3%A7%C3%A3o.";

const treatments = [
  {
    number: "01",
    icon: FaShieldAlt,
    title: "Prevenção",
    text: "Consultas, limpeza e acompanhamento para cuidar do sorriso em todas as fases da vida.",
  },
  {
    number: "02",
    icon: FaTeethOpen,
    title: "Ortodontia",
    text: "Planejamento cuidadoso com opções adequadas às necessidades de crianças e adultos.",
  },
  {
    number: "03",
    icon: FaRegSmile,
    title: "Estética",
    text: "Soluções individualizadas para quem busca equilíbrio, naturalidade e confiança ao sorrir.",
  },
  {
    number: "04",
    icon: FaTooth,
    title: "Reabilitação",
    text: "Avaliação completa para recuperar conforto, função e qualidade de vida com segurança.",
  },
];

const faqs = [
  {
    question: "Como funciona a primeira avaliação?",
    answer:
      "A equipe conversa com você, entende suas necessidades e realiza uma avaliação clínica. Qualquer indicação é explicada com clareza antes das próximas etapas.",
  },
  {
    question: "A clínica atende crianças e adultos?",
    answer:
      "Sim. A Clínica Lumea oferece cuidado odontológico para diferentes fases da vida, com uma abordagem adequada às necessidades de crianças e adultos.",
  },
  {
    question: "Posso tirar dúvidas pelo WhatsApp?",
    answer:
      "O WhatsApp facilita informações sobre horários e avaliação. Orientações clínicas e diagnósticos dependem de atendimento profissional presencial.",
  },
];

export default function Home() {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Clínica Lumea",
    description:
      "Cuidado odontológico para toda a família em Santos, com prevenção, estética e reabilitação.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Clínica Lumea — início">
          <span className="brand-mark" aria-hidden="true">+</span>
          <span>Clínica Lumea</span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#tratamentos">Tratamentos</a>
          <a href="#clinica">A clínica</a>
          <a href="#dentista">O dentista</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>

        <a className="button button-small" href={whatsappUrl} target="_blank" rel="noreferrer">
          <span className="header-cta-label">Agendar avaliação</span> <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero section-shell" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span aria-hidden="true" /> Odontologia próxima e transparente</p>
            <h1>Cuidado odontológico para toda a família, perto de você.</h1>
            <p className="hero-text">
              Prevenção, estética e reabilitação em um atendimento claro e acolhedor pensado para Santos.
            </p>
            <div className="hero-actions">
              <a className="button" href={whatsappUrl} target="_blank" rel="noreferrer">
                Agendar avaliação <span aria-hidden="true">→</span>
              </a>
              <a className="text-link" href="#tratamentos">Conhecer tratamentos <span aria-hidden="true">↓</span></a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit visual-orbit-one" />
            <div className="visual-orbit visual-orbit-two" />
            <div className="portrait-card">
              <img src="/images/hero-atendimento-novo.jpg" alt="Dentista conversando com uma paciente antes da avaliação" width="1600" height="1200" fetchPriority="high" />
            </div>
            <div className="visual-proof">
              <span className="proof-icon" aria-hidden="true">✓</span>
              <span><strong>Informação clara</strong> em cada etapa</span>
            </div>
            <div className="visual-contact">
              <span>Fale com a equipe</span>
              <strong>Agendamento pelo WhatsApp</strong>
            </div>
          </div>
        </section>

        <section className="trust-strip section-shell" aria-label="Diferenciais da clínica">
          <div><span aria-hidden="true">◎</span> Atendimento infantil e adulto</div>
          <div><span aria-hidden="true">◷</span> Avaliação com hora marcada</div>
          <div><span aria-hidden="true">◇</span> Experiência acessível e clara</div>
        </section>

        <section className="treatments section-shell section-space" id="tratamentos">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow"><span aria-hidden="true" /> Cuidado completo</p>
              <h2>Tratamentos para cada fase da vida.</h2>
            </div>
            <p>Conteúdo organizado pela necessidade do paciente, com linguagem simples e um próximo passo claro.</p>
          </div>

          <div className="treatment-grid">
            {treatments.map((treatment) => {
              const TreatmentIcon = treatment.icon;

              return (
                <article className="treatment-card" key={treatment.title}>
                  <div className="card-top">
                    <span className="card-number">{treatment.number}</span>
                    <span className="treatment-icon" aria-hidden="true"><TreatmentIcon /></span>
                  </div>
                  <h3>{treatment.title}</h3>
                  <p>{treatment.text}</p>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Pedir informações sobre ${treatment.title}`}>
                    Pedir informações <span aria-hidden="true">↗</span>
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="clinic section-shell section-space" id="clinica">
          <div className="clinic-visual">
            <img src="/images/consultorio.jpg" alt="Consultório odontológico moderno, iluminado e equipado" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="clinic-copy">
            <p className="eyebrow"><span aria-hidden="true" /> A clínica</p>
            <h2>Um ambiente que transmite calma antes mesmo da consulta.</h2>
            <p>
              Espaços organizados, tecnologia para apoiar o diagnóstico e uma experiência pensada para que cada paciente se sinta bem recebido.
            </p>
            <ul className="check-list">
              <li><span aria-hidden="true">✓</span> Ambiente confortável e acessível</li>
              <li><span aria-hidden="true">✓</span> Equipamentos para avaliação completa</li>
              <li><span aria-hidden="true">✓</span> Orientação clara para a primeira visita</li>
            </ul>
            <a className="text-link" href="#contato">Ver como entrar em contato <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="dentist-about section-shell section-space" id="dentista">
          <div className="dentist-profile">
            <img src="/images/dentista-sobre.jpg" alt="Dra. Helena Almeida em ambiente odontológico" width="1280" height="1920" loading="lazy" />
            <div className="dentist-profile-copy">
              <p className="eyebrow"><span aria-hidden="true" /> Dra. Helena Almeida</p>
              <h2>Experiência clínica, escuta e acompanhamento humano.</h2>
              <p>À frente da Clínica Lumea, a Dra. Helena Almeida atua como cirurgiã-dentista em Santos, acompanhando crianças e adultos em cuidados preventivos, estéticos e de reabilitação oral.</p>
              <p>Sua abordagem começa por uma avaliação cuidadosa e por uma conversa clara sobre necessidades, possibilidades e próximos passos. Cada indicação é explicada sem pressa e construída de forma individual.</p>
              <p>O atendimento combina planejamento, tecnologia e proximidade para que o paciente se sinta seguro antes, durante e depois de cada etapa do cuidado.</p>
              <div className="dentist-focus" aria-label="Áreas de cuidado">
                <span>Prevenção</span>
                <span>Estética</span>
                <span>Reabilitação oral</span>
              </div>
              <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Agendar uma avaliação <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="process section-shell section-space" aria-labelledby="process-title">
          <div className="process-intro">
            <p className="eyebrow"><span aria-hidden="true" /> Primeira avaliação</p>
            <h2 id="process-title">Um próximo passo simples e sem pressão.</h2>
          </div>
          <ol className="process-list">
            <li><span>01</span><div><h3>Fale com a clínica</h3><p>Escolha o melhor canal e tire dúvidas sobre horários.</p></div></li>
            <li><span>02</span><div><h3>Agende a avaliação</h3><p>Encontre um horário adequado para o primeiro atendimento.</p></div></li>
            <li><span>03</span><div><h3>Entenda as opções</h3><p>Receba explicações claras após a avaliação profissional.</p></div></li>
          </ol>
        </section>

        <section className="faq section-shell section-space" id="duvidas">
          <div className="faq-heading">
            <p className="eyebrow"><span aria-hidden="true" /> Dúvidas frequentes</p>
            <h2>Informação clara também faz parte do cuidado.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact section-shell" id="contato">
          <div>
            <p className="eyebrow eyebrow-light"><span aria-hidden="true" /> Estamos perto de você</p>
            <h2>Pronto para cuidar do seu sorriso?</h2>
            <p>Converse com nossa equipe, tire suas dúvidas iniciais e encontre um horário para sua avaliação.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer">
              Agendar pelo WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <span>Atendimento direto pelo WhatsApp</span>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="brand footer-brand"><span className="brand-mark" aria-hidden="true">+</span><span>Clínica Lumea</span></div>
        <p>Odontologia próxima, clara e acolhedora.</p>
        <a href="https://mendoncavitor.com.br" target="_blank" rel="noreferrer">Site por Vitor Mendonça ↗</a>
      </footer>

      <a className="floating-cta" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Abrir contato com a clínica no WhatsApp">
        <FaWhatsapp aria-hidden="true" focusable="false" />
      </a>
    </>
  );
}
