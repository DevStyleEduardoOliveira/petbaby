"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  Heart,
  Home,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  PawPrint,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  X,
} from "lucide-react";

const WHATSAPP = "5551997535789";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP}`;

const services = [
  {
    number: "01",
    icon: <Sparkles />,
    title: "Banho especial",
    description:
      "Higiene completa, produtos adequados e muito carinho durante todo o cuidado.",
    image:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    icon: <Scissors />,
    title: "Tosa e estética",
    description:
      "Acabamento cuidadoso e atenção às características de cada pet.",
    image:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    icon: <Heart />,
    title: "Hidratação e cuidados",
    description:
      "Atenção especial à pelagem, conforto e bem-estar do seu companheiro.",
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=85",
  },
];

const benefits = [
  {
    icon: <Heart />,
    title: "Carinho de verdade",
    text: "Cada pet é tratado com atenção, paciência e respeito.",
  },
  {
    icon: <ShieldCheck />,
    title: "Cuidado responsável",
    text: "Priorizamos o conforto e a segurança do seu melhor amigo.",
  },
  {
    icon: <Truck />,
    title: "Busca e entrega",
    text: "Consulte a disponibilidade de retirada e devolução em domicílio.",
  },
  {
    icon: <Clock3 />,
    title: "Agendamento prático",
    text: "Solicite seu horário pelo WhatsApp de maneira simples.",
  },
];

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85",
    alt: "Cachorro golden retriever",
    className: "gallery-large",
  },
  {
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=85",
    alt: "Cachorro de pequeno porte",
    className: "",
  },
  {
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=700&q=85",
    alt: "Cachorro feliz",
    className: "",
  },
  {
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&q=85",
    alt: "Dois cães juntos",
    className: "",
  },
];

const faqs = [
  {
    question: "A PETBABY atende em quais regiões?",
    answer:
      "Nosso atendimento é direcionado a Viamão, RS. Consulte pelo WhatsApp a disponibilidade para seu bairro.",
  },
  {
    question: "Vocês buscam e entregam o pet em casa?",
    answer:
      "Sim! Você pode consultar a disponibilidade do serviço de busca e entrega em domicílio pelo WhatsApp.",
  },
  {
    question: "Como faço para agendar?",
    answer:
      "Preencha o formulário desta página. Sua solicitação será organizada em uma mensagem para nosso WhatsApp.",
  },
  {
    question: "Quais serviços estão disponíveis?",
    answer:
      "Trabalhamos com banho, tosa e cuidados estéticos. Entre em contato para confirmar os serviços indicados para seu pet.",
  },
];

type FormData = {
  tutor: string;
  phone: string;
  pet: string;
  breed: string;
  service: string;
  neighborhood: string;
  pickup: string;
  details: string;
};

const initialForm: FormData = {
  tutor: "",
  phone: "",
  pet: "",
  breed: "",
  service: "Banho",
  neighborhood: "",
  pickup: "Não",
  details: "",
};

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState<FormData>(initialForm);

  function updateForm(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = [
      "Olá, PETBABY! Gostaria de solicitar um agendamento.",
      "",
      `Tutor(a): ${form.tutor}`,
      `Telefone: ${form.phone}`,
      `Nome do pet: ${form.pet}`,
      `Raça/porte: ${form.breed || "Não informado"}`,
      `Serviço: ${form.service}`,
      `Bairro em Viamão: ${form.neighborhood}`,
      `Busca e entrega: ${form.pickup}`,
      `Informações adicionais: ${form.details || "Nenhuma"}`,
    ].join("\n");

    window.open(
      `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <MapPin size={14} /> Atendimento em Viamão - RS
          </span>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
            <MessageCircle size={14} /> Fale com a PETBABY
          </a>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-container">
          <a href="#inicio" className="brand" aria-label="PETBABY - Início">
            <span className="brand-icon"><PawPrint size={27} /></span>
            <span className="brand-name">
              PETBABY
              <small>CARINHO EM CADA CUIDADO</small>
            </span>
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
            <a href="#inicio" onClick={closeMenu}>Início</a>
            <a href="#servicos" onClick={closeMenu}>Serviços</a>
            <a href="#sobre" onClick={closeMenu}>A PETBABY</a>
            <a href="#galeria" onClick={closeMenu}>Galeria</a>
            <a href="#contato" onClick={closeMenu}>Contato</a>
            <a
              href="#agendamento"
              className="nav-cta"
              onClick={closeMenu}
            >
              Agendar agora <ArrowRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-image" />
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=2000&q=90"
        >
          <source src="/videos/petbaby-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />

        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">
              <PawPrint size={15} /> CUIDADO, CARINHO E BEM-ESTAR
            </span>
            <h1>
              Seu pet merece
              <em> todo esse carinho.</em>
            </h1>
            <p>
              Banho, tosa e cuidados especiais para quem faz parte da sua
              família. Um atendimento cheio de carinho em Viamão.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#agendamento">
                Quero agendar <ArrowRight size={18} />
              </a>
              <a
                className="button button-outline-light"
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} /> Falar pelo WhatsApp
              </a>
            </div>

            <div className="hero-note">
              <span><Check size={15} /> Atendimento acolhedor</span>
              <span><Check size={15} /> Viamão - RS</span>
            </div>
          </div>

          <div className="hero-stamp">
            <PawPrint size={27} />
            <span>AMOR EM<br />CADA DETALHE</span>
          </div>
        </div>

        <a href="#servicos" className="scroll-indicator">
          <span>DESCUBRA A PETBABY</span>
          <ChevronDown size={18} />
        </a>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><Heart /><span>Carinho em primeiro lugar</span></div>
          <div><ShieldCheck /><span>Cuidado responsável</span></div>
          <div><MapPin /><span>Viamão - RS</span></div>
          <div><MessageCircle /><span>Agendamento fácil</span></div>
        </div>
      </section>

      <section className="section services-section" id="servicos">
        <div className="container">
          <div className="section-heading centered">
            <span className="eyebrow">NOSSO CUIDADO</span>
            <h2>Um momento especial<br /><em>para seu melhor amigo.</em></h2>
            <p>
              Mais do que estética: cuidado, higiene e atenção aos detalhes
              para que seu pet se sinta bem.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-image">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span className="service-number">{service.number}</span>
                </div>
                <div className="service-content">
                  <span className="service-icon">{service.icon}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#agendamento">
                    Consultar atendimento <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="service-disclaimer">
            Serviços e procedimentos sujeitos à avaliação e disponibilidade.
            Consulte as opções para seu pet.
          </p>
        </div>
      </section>

      <section className="pickup-section">
        <div className="pickup-photo">
          <img
            src="https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=1100&q=85"
            alt="Cachorro recebendo carinho"
            loading="lazy"
          />
        </div>
        <div className="pickup-content">
          <span className="eyebrow eyebrow-light">MAIS COMODIDADE PARA VOCÊ</span>
          <h2>O carinho da PETBABY<br /><em>também chega até sua casa.</em></h2>
          <p>
            Sua rotina é corrida? Consulte nosso serviço de busca e entrega
            em domicílio em Viamão. Mais praticidade para você e cuidado
            especial para seu companheiro.
          </p>
          <ul>
            <li><Check /> Consulte a disponibilidade no seu bairro</li>
            <li><Check /> Combine os detalhes pelo WhatsApp</li>
            <li><Check /> Mais comodidade para a sua família</li>
          </ul>
          <a
            className="button button-light"
            href={`${WHATSAPP_LINK}?text=${encodeURIComponent("Olá! Gostaria de consultar a disponibilidade de busca e entrega do meu pet em Viamão.")}`}
            target="_blank"
            rel="noreferrer"
          >
            Consultar busca e entrega <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="section about-section" id="sobre">
        <div className="container about-grid">
          <div className="about-visual">
            <img
              src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1100&q=85"
              alt="Cachorro feliz após os cuidados"
              loading="lazy"
            />
            <div className="about-note">
              <PawPrint size={24} />
              <strong>Seu pet é<br />parte da família.</strong>
            </div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">SOBRE A PETBABY</span>
            <h2>Cuidado de verdade,<br /><em>com carinho em cada detalhe.</em></h2>
            <p>
              Acreditamos que cada pet merece ser tratado com respeito,
              atenção e muito carinho. Por isso, nossa proposta é oferecer
              uma experiência acolhedora, pensando no bem-estar do seu
              companheiro em cada etapa do atendimento.
            </p>
            <p>
              Estamos em Viamão e queremos fazer parte da rotina de cuidado
              de quem considera seu pet um verdadeiro membro da família.
            </p>
            <a className="text-link" href="#agendamento">
              Conheça nosso atendimento <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="benefits-section">
        <div className="container">
          <div className="section-heading centered">
            <span className="eyebrow">POR QUE ESCOLHER</span>
            <h2>Pequenos detalhes.<br /><em>Um cuidado enorme.</em></h2>
          </div>
          <div className="benefits-grid">
            {benefits.map((benefit) => (
              <article className="benefit-card" key={benefit.title}>
                <span className="benefit-icon">{benefit.icon}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section gallery-section" id="galeria">
        <div className="container">
          <div className="gallery-heading">
            <div className="section-heading">
              <span className="eyebrow">MOMENTOS PETBABY</span>
              <h2>Amor que dá<br /><em>vontade de fotografar.</em></h2>
            </div>
            <p>
              Cada pet tem seu jeitinho especial. Aqui celebramos todos eles!
            </p>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <div className={`gallery-item ${item.className}`} key={item.alt}>
                <img src={item.image} alt={item.alt} loading="lazy" />
                <span><PawPrint size={18} /> PETBABY</span>
              </div>
            ))}
          </div>
          <p className="gallery-disclaimer">
            Imagens ilustrativas. Em breve, esta galeria poderá receber fotos
            reais dos atendimentos PETBABY, mediante autorização dos tutores.
          </p>
        </div>
      </section>

      <section className="appointment-section" id="agendamento">
        <div className="container appointment-grid">
          <div className="appointment-copy">
            <span className="eyebrow eyebrow-light">VAMOS CUIDAR DO SEU PET?</span>
            <h2>O próximo momento especial<br /><em>começa aqui.</em></h2>
            <p>
              Conte um pouquinho sobre seu pet. Vamos preparar sua solicitação
              para atendimento pelo WhatsApp.
            </p>
            <div className="contact-detail">
              <span><MessageCircle /></span>
              <div>
                <small>FALE DIRETAMENTE COM A GENTE</small>
                <strong>(51) 99753-5789</strong>
              </div>
            </div>
            <div className="contact-detail">
              <span><MapPin /></span>
              <div>
                <small>LOCAL DE ATENDIMENTO</small>
                <strong>Viamão - Rio Grande do Sul</strong>
              </div>
            </div>
          </div>

          <form className="appointment-form" onSubmit={submitForm}>
            <div className="form-heading">
              <span className="eyebrow">SOLICITAÇÃO DE ATENDIMENTO</span>
              <h3>Vamos conhecer seu pet?</h3>
              <p>Preencha os dados e continue pelo WhatsApp.</p>
            </div>

            <div className="form-grid">
              <label>
                Seu nome *
                <input
                  name="tutor"
                  value={form.tutor}
                  onChange={updateForm}
                  placeholder="Nome do tutor"
                  required
                />
              </label>
              <label>
                Seu telefone *
                <input
                  name="phone"
                  value={form.phone}
                  onChange={updateForm}
                  placeholder="(51) 99999-9999"
                  required
                />
              </label>
              <label>
                Nome do pet *
                <input
                  name="pet"
                  value={form.pet}
                  onChange={updateForm}
                  placeholder="Como ele se chama?"
                  required
                />
              </label>
              <label>
                Raça ou porte
                <input
                  name="breed"
                  value={form.breed}
                  onChange={updateForm}
                  placeholder="Ex.: Shih-tzu, pequeno..."
                />
              </label>
              <label>
                Serviço desejado *
                <select name="service" value={form.service} onChange={updateForm}>
                  <option>Banho</option>
                  <option>Tosa</option>
                  <option>Banho e tosa</option>
                  <option>Hidratação</option>
                  <option>Quero orientação</option>
                </select>
              </label>
              <label>
                Bairro em Viamão *
                <input
                  name="neighborhood"
                  value={form.neighborhood}
                  onChange={updateForm}
                  placeholder="Seu bairro"
                  required
                />
              </label>
              <label className="full-field">
                Precisa de busca e entrega?
                <select name="pickup" value={form.pickup} onChange={updateForm}>
                  <option>Não</option>
                  <option>Sim, gostaria de consultar</option>
                  <option>Quero saber como funciona</option>
                </select>
              </label>
              <label className="full-field">
                Alguma informação importante?
                <textarea
                  name="details"
                  value={form.details}
                  onChange={updateForm}
                  placeholder="Conte mais sobre seu pet ou o atendimento desejado..."
                  rows={3}
                />
              </label>
            </div>

            <button className="button button-primary form-submit" type="submit">
              Enviar solicitação pelo WhatsApp <ArrowRight size={18} />
            </button>
            <small className="form-privacy">
              Ao continuar, seus dados serão enviados ao WhatsApp da PETBABY
              para atendimento.
            </small>
          </form>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <div className="section-heading">
            <span className="eyebrow">DÚVIDAS FREQUENTES</span>
            <h2>Quer saber<br /><em>mais alguma coisa?</em></h2>
            <p>
              Reunimos algumas respostas para facilitar seu primeiro contato
              com a PETBABY.
            </p>
            <a className="text-link" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              Pergunte pelo WhatsApp <ArrowRight size={17} />
            </a>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <article className={`faq-item ${openFaq === index ? "faq-active" : ""}`} key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                >
                  {faq.question}
                  <ChevronDown size={19} />
                </button>
                {openFaq === index && <p>{faq.answer}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-cta-inner">
          <PawPrint size={38} />
          <span className="eyebrow eyebrow-light">PETBABY • VIAMÃO - RS</span>
          <h2>Seu melhor amigo merece<br /><em>esse cuidado.</em></h2>
          <a className="button button-light" href="#agendamento">
            Agendar atendimento <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <footer className="site-footer" id="contato">
        <div className="container footer-main">
          <div className="footer-brand">
            <a href="#inicio" className="brand brand-footer">
              <span className="brand-icon"><PawPrint size={27} /></span>
              <span className="brand-name">
                PETBABY
                <small>CARINHO EM CADA CUIDADO</small>
              </span>
            </a>
            <p>
              Cuidado, carinho e bem-estar para seu melhor amigo.
              Atendimento em Viamão - RS.
            </p>
          </div>

          <div className="footer-column">
            <h4>NAVEGAÇÃO</h4>
            <a href="#inicio">Início</a>
            <a href="#servicos">Serviços</a>
            <a href="#sobre">A PETBABY</a>
            <a href="#galeria">Galeria</a>
          </div>

          <div className="footer-column">
            <h4>ATENDIMENTO</h4>
            <a href="#agendamento">Agendar horário</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">WhatsApp</a>
            <span>Viamão - RS</span>
          </div>

          <div className="footer-column">
            <h4>FALE COM A GENTE</h4>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
              (51) 99753-5789
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={16} /> Instagram
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} PETBABY. Todos os direitos reservados.</span>
          <span>Feito com carinho <Heart size={14} fill="currentColor" /></span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar com a PETBABY pelo WhatsApp"
      >
        <MessageCircle size={25} />
        <span>Fale conosco</span>
      </a>
    </main>
  );
}
