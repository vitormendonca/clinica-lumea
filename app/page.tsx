const whatsappUrl =
  "https://wa.me/5513988565225?text=Ol%C3%A1%2C%20Vitor%21%20Vi%20o%20projeto%20conceitual%20Cl%C3%ADnica%20Lumea%20e%20quero%20um%20site%20assim%20para%20minha%20cl%C3%ADnica.";

const treatments = [
  {
    number: "01",
    title: "Prevenção",
    text: "Consultas, limpeza e acompanhamento para cuidar do sorriso em todas as fases da vida.",
  },
  {
    number: "02",
    title: "Ortodontia",
    text: "Planejamento cuidadoso com opções adequadas às necessidades de crianças e adultos.",
  },
  {
    number: "03",
    title: "Estética",
    text: "Soluções individualizadas para quem busca equilíbrio, naturalidade e confiança ao sorrir.",
  },
  {
    number: "04",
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
      "Este projeto foi pensado para uma clínica familiar, com jornadas específicas para diferentes idades. Em um projeto real, as especialidades atendidas são confirmadas pela clínica.",
  },
  {
    question: "Posso tirar dúvidas pelo WhatsApp?",
    answer:
      "O WhatsApp facilita informações sobre horários e avaliação. Orientações clínicas e diagnósticos dependem de atendimento profissional presencial.",
  },
  {
    question: "Este é o site de uma clínica real?",
    answer:
      "Não. Clínica Lumea é um projeto conceitual de portfólio criado para demonstrar estratégia, design e conversão para clínicas odontológicas.",
  },
];

export default function Home() {
  const creativeWork = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: "Clínica Lumea — projeto conceitual",
    description:
      "Projeto conceitual de website para clínica odontológica familiar, com foco em conversão e experiência móvel.",
    creator: {
      "@type": "Person",
      name: "Vitor Mendonça",
      url: "https://mendoncavitor.com.br",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWork) }}
      />

      <div className="concept-bar">
        Projeto conceitual de portfólio — não representa uma clínica real
      </div>

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Clínica Lumea — início">
          <span className="brand-mark" aria-hidden="true">+</span>
          <span>Clínica Lumea</span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#tratamentos">Tratamentos</a>
          <a href="#clinica">A clínica</a>
          <a href="#equipe">Equipe</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>

        <a className="button button-small" href={whatsappUrl} target="_blank" rel="noreferrer">
          <span className="header-cta-label">Testar agendamento</span> <span aria-hidden="true">↗</span>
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
                Testar agendamento <span aria-hidden="true">→</span>
              </a>
              <a className="text-link" href="#tratamentos">Conhecer tratamentos <span aria-hidden="true">↓</span></a>
            </div>
            <p className="demo-note">Demonstração: o contato abre uma conversa com o criador deste projeto.</p>
          </div>

          <div className="hero-visual" aria-label="Ilustração abstrata de uma profissional de odontologia">
            <div className="visual-orbit visual-orbit-one" />
            <div className="visual-orbit visual-orbit-two" />
            <div className="portrait-card">
              <div className="portrait-light" />
              <div className="portrait-person">
                <div className="portrait-hair" />
                <div className="portrait-face" />
                <div className="portrait-body" />
              </div>
            </div>
            <div className="visual-proof">
              <span className="proof-icon" aria-hidden="true">✓</span>
              <span><strong>Informação clara</strong> em cada etapa</span>
            </div>
            <div className="visual-contact">
              <span>Canal de demonstração</span>
              <strong>WhatsApp integrado</strong>
            </div>
          </div>
        </section>

        <section className="trust-strip section-shell" aria-label="Diferenciais do projeto">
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
            {treatments.map((treatment) => (
              <article className="treatment-card" key={treatment.title}>
                <span className="card-number">{treatment.number}</span>
                <h3>{treatment.title}</h3>
                <p>{treatment.text}</p>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Pedir informações sobre ${treatment.title}`}>
                  Pedir informações <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="clinic section-shell section-space" id="clinica">
          <div className="clinic-visual" aria-hidden="true">
            <div className="room-wall" />
            <div className="room-window" />
            <div className="room-chair"><span /></div>
            <div className="room-counter" />
          </div>
          <div className="clinic-copy">
            <p className="eyebrow"><span aria-hidden="true" /> A clínica</p>
            <h2>Um ambiente que transmite calma antes mesmo da consulta.</h2>
            <p>
              No projeto real, esta seção apresenta a estrutura verdadeira da clínica, acessibilidade, localização e os detalhes que ajudam o paciente a se sentir seguro.
            </p>
            <ul className="check-list">
              <li><span aria-hidden="true">✓</span> Informações objetivas sobre a estrutura</li>
              <li><span aria-hidden="true">✓</span> Fotos próprias e autorizadas</li>
              <li><span aria-hidden="true">✓</span> Orientação clara para a primeira visita</li>
            </ul>
            <a className="text-link" href="#contato">Ver como entrar em contato <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="team section-shell section-space" id="equipe">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow"><span aria-hidden="true" /> Equipe</p>
              <h2>Confiança começa por saber quem vai cuidar de você.</h2>
            </div>
            <p>Perfis reais entram aqui somente com nome, formação, registro profissional e fotos confirmados pela clínica.</p>
          </div>
          <div className="team-grid">
            {["Clínica geral", "Ortodontia", "Reabilitação"].map((area, index) => (
              <article className="team-card" key={area}>
                <div className={`team-avatar team-avatar-${index + 1}`} aria-hidden="true"><span /></div>
                <span className="profile-label">Perfil ilustrativo</span>
                <h3>{area}</h3>
                <p>Dados profissionais definidos e validados pela clínica antes da publicação.</p>
              </article>
            ))}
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
            <p className="eyebrow eyebrow-light"><span aria-hidden="true" /> Projeto para conversão</p>
            <h2>Quer uma experiência assim para sua clínica?</h2>
            <p>Veja como um site minimalista, rápido e estratégico pode transformar visitas em conversas qualificadas.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer">
              Falar com o Vitor <span aria-hidden="true">↗</span>
            </a>
            <span>WhatsApp · mensagem de demonstração</span>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="brand footer-brand"><span className="brand-mark" aria-hidden="true">+</span><span>Clínica Lumea</span></div>
        <p>Projeto conceitual para clínicas odontológicas.</p>
        <a href="https://mendoncavitor.com.br" target="_blank" rel="noreferrer">Criado por Vitor Mendonça ↗</a>
      </footer>

      <a className="floating-cta" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Abrir demonstração de contato no WhatsApp">
        <span className="whatsapp-bubble" aria-hidden="true">
          <span>☎</span>
        </span>
      </a>
    </>
  );
}
