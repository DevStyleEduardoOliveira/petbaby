"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  Heart,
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

const services = [
  {
    number: "01",
    icon: "bath",
    title: "Banho completo",
    description:
      "Higienização cuidadosa, produtos adequados e aquele cheirinho de pet bem cuidado.",
    tag: "Cuidado essencial",
  },
  {
    number: "02",
    icon: "scissors",
    title: "Tosa especializada",
    description:
      "Tosa higiênica ou estética, respeitando as características e o conforto de cada pet.",
    tag: "Beleza e conforto",
  },
  {
    number: "03",
    icon: "sparkles",
    title: "Hidratação",
    description:
      "Tratamento especial para ajudar a manter a pelagem macia, bonita e saudável.",
    tag: "Momento especial",
  },
  {
    number: "04",
    icon: "heart",
    title: "Cuidados especiais",
    description:
      "Atenção individual, carinho e cuidado em cada etapa do atendimento.",
    tag: "Atenção individual",
  },
];

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85",
    title: "Carinho em cada detalhe",
    category: "Nosso cuidado",
  },
  {
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85",
    title: "Alegria que contagia",
    category: "Amor pelos pets",
  },
  {
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=85",
    title: "Beleza e bem-estar",
    category: "Resultado especial",
  },
];

const testimonials = [
  {
    quote:
      "Atendimento cheio de carinho. A gente percebe quando o pet é tratado com atenção de verdade.",
    author: "Cliente PETBABY",
  },
  {
    quote:
      "A praticidade da busca em casa faz toda a diferença. Muito mais tranquilidade para a rotina.",
    author: "Cliente PETBABY",
  },
  {
    quote:
      "Meu pet voltou limpinho, cheiroso e muito feliz. Recomendo demais!",
    author: "Cliente PETBABY",
  },
];

function serviceIcon(icon: string) {
  if (icon === "scissors") return <Scissors />;
  if (icon === "sparkles") return <Sparkles />;
  if (icon === "heart") return <Heart />;
  return <PawPrint />;
}

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const pet = String(form.get("pet") || "");
    const service = String(form.get("service") || "");
    const phone = String(form.get("phone") || "");
    const neighborhood = String(form.get("neighborhood") || "");
    const date = String(form.get("date") || "");
    const transport = String(form.get("transport") || "");
    const details = String(form.get("details") || "");

    const message = [
      "Olá, PETBABY! Gostaria de solicitar um agendamento.",
      "",
      `Nome: ${name}`,
      `Pet: ${pet}`,
      `Serviço: ${service}`,
      `Meu telefone: ${phone}`,
      `Bairro: ${neighborhood}`,
      `Data desejada: ${date || "A combinar"}`,
      `Busca e entrega: ${transport || "A combinar"}`,
      `Informações adicionais: ${details || "Não informado"}`,
    ].join("\n");

    setSent(true);
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>Seu melhor amigo merece um cuidado especial.</span>
        <a href={whatsappLink("Olá! Gostaria de conhecer os serviços da PETBABY.")}>
          Fale com a gente <ArrowUpRight size={13} />
        </a>
      </div>

      <header className="site-header">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="PETBABY início">
          <span className="brand-symbol"><PawPrint size={25} strokeWidth={2.3} /></span>
          <span className="brand-name">PETBABY<span>.</span><small>CARINHO EM CADA CUIDADO</small></span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
          <a href="#inicio" onClick={closeMenu}>Início</a>
          <a href="#servicos" onClick={closeMenu}>Serviços</a>
          <a href="#sobre" onClick={closeMenu}>Nosso cuidado</a>
          <a href="#galeria" onClick={closeMenu}>Galeria</a>
          <a href="#contato" onClick={closeMenu}>Contato</a>
          <a className="nav-cta" href="#agendamento" onClick={closeMenu}>
            Agendar horário <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-video">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=2000&q=90"
          >
            <source
              src="https://videos.pexels.com/video-files/6567214/6567214-hd_1920_1080_25fps.mp4"
              type="video/mp4"
            />
          </video>
        </div>
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="eyebrow eyebrow-light">
            <PawPrint size={15} /> PETBABY • VIAMÃO / RS
          </div>
          <h1>
            Mais que banho.
            <br />
            <em>Um carinho</em> especial.
          </h1>
          <p>
            Seu melhor amigo merece cuidado, atenção e muito amor.
            Aqui, cada detalhe é pensado para o bem-estar dele.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#agendamento">
              Quero agendar <ArrowRight size={18} />
            </a>
            <a
              className="button button-glass"
              href={whatsappLink("Olá! Gostaria de saber mais sobre a PETBABY.")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Falar pelo WhatsApp
            </a>
          </div>
          <div className="hero-trust">
            <span><Heart size={15} fill="currentColor" /> Cuidado com carinho</span>
            <span><ShieldCheck size={15} /> Atenção individual</span>
            <span><Truck size={15} /> Busca e entrega</span>
          </div>
        </div>

        <div className="hero-side-note">
          <span>AMOR QUE SE SENTE</span>
          <span className="hero-side-line" />
          <span>VIAMÃO · RS</span>
        </div>

        <a className="scroll-indicator" href="#servicos">
          <span /> Role para descobrir
        </a>
      </section>

      <section className="intro-strip">
        <div className="intro-item">
          <span className="intro-icon"><Heart /></span>
          <div><strong>Carinho de verdade</strong><small>Seu pet tratado com atenção</small></div>
        </div>
        <div className="intro-item">
          <span className="intro-icon"><ShieldCheck /></span>
          <div><strong>Cuidado responsável</strong><small>Respeito ao bem-estar animal</small></div>
        </div>
        <div className="intro-item">
          <span className="intro-icon"><Truck /></span>
          <div><strong>Mais praticidade</strong><small>Consulte busca e entrega</small></div>
        </div>
      </section>

      <section className="section services-section" id="servicos">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> NOSSOS SERVIÇOS</div>
            <h2>Um cuidado completo<br />para quem é <em>parte da família.</em></h2>
          </div>
          <p>
            Cada pet tem seu jeitinho. Por isso, nossos cuidados são pensados
            para oferecer conforto, higiene e beleza em cada atendimento.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top">
                <span className="service-icon">{serviceIcon(service.icon)}</span>
                <span className="service-number">{service.number}</span>
              </div>
              <span className="service-tag">{service.tag}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a
                href={whatsappLink(`Olá! Gostaria de informações sobre ${service.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Consultar serviço <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>

        <div className="services-note">
          <PawPrint size={20} />
          <span>Tem dúvidas sobre qual serviço é ideal para seu pet?</span>
          <a href={whatsappLink("Olá! Gostaria de ajuda para escolher o melhor serviço para meu pet.")}>
            Converse com a gente <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="pickup-section" id="sobre">
        <div className="pickup-image">
          <div className="pickup-image-label">
            <PawPrint size={20} />
            <span>Mais conforto para vocês</span>
          </div>
        </div>
        <div className="pickup-content">
          <div className="eyebrow eyebrow-light"><span /> PETBABY NA SUA CASA</div>
          <h2>Seu pet cuidado.<br /><em>Sua rotina mais leve.</em></h2>
          <p>
            A correria do dia a dia não precisa ser um obstáculo para cuidar
            de quem você ama. Consulte nossa disponibilidade para busca e
            entrega em domicílio em Viamão.
          </p>
          <div className="pickup-steps">
            <div><span>01</span><p><strong>Você solicita</strong><small>Entre em contato e informe seu bairro.</small></p></div>
            <div><span>02</span><p><strong>Combinamos os detalhes</strong><small>Confirmamos disponibilidade e horário.</small></p></div>
            <div><span>03</span><p><strong>Mais praticidade</strong><small>Consulte as condições de busca e entrega.</small></p></div>
          </div>
          <a
            className="button button-primary"
            href={whatsappLink("Olá! Gostaria de consultar a disponibilidade de busca e entrega para meu pet em Viamão.")}
          >
            Consultar disponibilidade <ArrowRight size={18} />
          </a>
          <small className="pickup-disclaimer">Serviço sujeito à disponibilidade e confirmação de endereço.</small>
        </div>
      </section>

      <section className="section gallery-section" id="galeria">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> UM MUNDO DE CARINHO</div>
            <h2>Pequenos momentos.<br /><em>Grandes demonstrações de amor.</em></h2>
          </div>
          <p>
            Cuidar também é criar experiências tranquilas, positivas e cheias
            de carinho para nossos melhores amigos.
          </p>
        </div>

        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <article className={`gallery-card gallery-card-${index + 1}`} key={item.title}>
              <img src={item.image} alt={item.title} />
              <div className="gallery-caption">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
        <p className="gallery-disclaimer">
          Imagens ilustrativas. A galeria poderá receber fotos reais dos atendimentos PETBABY.
        </p>
      </section>

      <section className="care-section">
        <div className="care-decoration"><PawPrint /></div>
        <div className="care-inner">
          <div className="eyebrow eyebrow-light"><span /> NOSSO COMPROMISSO</div>
          <h2>Não é só sobre aparência.<br /><em>É sobre bem-estar.</em></h2>
          <p>
            Acreditamos que todo pet merece ser tratado com respeito,
            paciência e carinho. Nosso compromisso é tornar cada visita
            uma experiência positiva.
          </p>
          <div className="care-points">
            <span><CheckCircle2 /> Atenção às necessidades de cada pet</span>
            <span><CheckCircle2 /> Cuidado e carinho em cada etapa</span>
            <span><CheckCircle2 /> Comunicação próxima com os tutores</span>
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="section-heading centered-heading">
          <div className="eyebrow"><span /> CARINHO QUE CONQUISTA</div>
          <h2>O que importa é ver<br /><em>rabinhos felizes.</em></h2>
          <p>Queremos construir uma relação de confiança com cada tutor e seu pet.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <article className="testimonial-card" key={item.author + index}>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={15} fill="currentColor" />)}
              </div>
              <span className="quote-mark">“</span>
              <p>{item.quote}</p>
              <div className="testimonial-author">
                <span><PawPrint size={17} /></span>
                <div><strong>{item.author}</strong><small>Experiência PETBABY</small></div>
              </div>
            </article>
          ))}
        </div>
        <p className="reviews-note">
          Depoimentos ilustrativos. Substituir por avaliações reais de clientes após autorização.
        </p>
      </section>

      <section className="booking-section" id="agendamento">
        <div className="booking-image">
          <div className="booking-image-text">
            <span>UM NOVO MOMENTO DE CUIDADO</span>
            <strong>Seu melhor amigo<br />merece esse carinho.</strong>
          </div>
        </div>
        <div className="booking-form-area">
          <div className="eyebrow"><span /> VAMOS CONVERSAR?</div>
          <h2>Agende um momento<br /><em>especial para ele.</em></h2>
          <p>
            Preencha os dados e envie sua solicitação pelo WhatsApp.
            Nossa equipe poderá confirmar os detalhes com você.
          </p>

          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Seu nome<input name="name" placeholder="Como podemos chamar você?" required /></label>
              <label>Nome do pet<input name="pet" placeholder="Nome do seu pet" required /></label>
            </div>
            <div className="form-row">
              <label>WhatsApp<input name="phone" type="tel" placeholder="(51) 99999-9999" required /></label>
              <label>Bairro em Viamão<input name="neighborhood" placeholder="Seu bairro" required /></label>
            </div>
            <div className="form-row">
              <label className="full-field">Serviço desejado
                <select name="service" required defaultValue="">
                  <option value="" disabled>Selecione um serviço</option>
                  <option>Banho completo</option>
                  <option>Tosa especializada</option>
                  <option>Banho + Tosa</option>
                  <option>Hidratação</option>
                  <option>Cuidados especiais</option>
                  <option>Quero orientação</option>
                </select>
              </label>
            </div>
            <div className="form-row">
              <label>Data desejada<input name="date" type="date" /></label>
              <label>Busca e entrega
                <select name="transport" defaultValue="Gostaria de consultar">
                  <option>Gostaria de consultar</option>
                  <option>Sim, tenho interesse</option>
                  <option>Não preciso</option>
                </select>
              </label>
            </div>
            <label>Conte um pouco mais (opcional)
              <textarea name="details" rows={3} placeholder="Porte, raça, necessidades especiais ou outras informações..." />
            </label>
            <button className="button button-primary form-submit" type="submit">
              Enviar solicitação pelo WhatsApp <ArrowRight size={18} />
            </button>
            {sent && (
              <p className="form-feedback">
                <CheckCircle2 size={17} /> Solicitação preparada! Se o WhatsApp não abriu, fale conosco pelo botão de contato.
              </p>
            )}
            <small className="privacy-note">
              <ShieldCheck size={14} /> Seus dados serão utilizados para atender sua solicitação.
            </small>
          </form>
        </div>
      </section>

      <section className="contact-strip" id="contato">
        <div className="contact-strip-icon"><MessageCircle /></div>
        <div>
          <span>ESTAMOS AQUI PARA AJUDAR</span>
          <h2>Vamos cuidar de quem você ama?</h2>
          <p>Entre em contato e consulte horários e disponibilidade.</p>
        </div>
        <a
          className="button button-light"
          href={whatsappLink("Olá! Vim pelo site da PETBABY e gostaria de informações.")}
          target="_blank"
          rel="noreferrer"
        >
          Conversar agora <ArrowUpRight size={18} />
        </a>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand brand-footer" href="#inicio">
              <span className="brand-symbol"><PawPrint size={25} /></span>
              <span className="brand-name">PETBABY<span>.</span><small>CARINHO EM CADA CUIDADO</small></span>
            </a>
            <p>Mais carinho, cuidado e bem-estar para quem faz parte da sua família.</p>
          </div>
          <div className="footer-column">
            <strong>Explore</strong>
            <a href="#servicos">Nossos serviços</a>
            <a href="#sobre">Nosso cuidado</a>
            <a href="#galeria">Galeria</a>
            <a href="#agendamento">Agendamento</a>
          </div>
          <div className="footer-column">
            <strong>Atendimento</strong>
            <span><MapPin size={15} /> Viamão – RS</span>
            <a href="tel:+5551997535789"> <MessageCircle size={15} /> (51) 99753-5789</a>
            <span><Clock3 size={15} /> Horários sob consulta</span>
          </div>
          <div className="footer-column">
            <strong>Fale com a gente</strong>
            <a href={whatsappLink("Olá! Gostaria de falar com a PETBABY.")} target="_blank" rel="noreferrer">
              <MessageCircle size={15} /> WhatsApp
            </a>
            <a href="#contato"><Instagram size={15} /> Instagram</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PETBABY. Todos os direitos reservados.</span>
          <span>Feito com <Heart size={13} fill="currentColor" /> para quem ama pets.</span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappLink("Olá! Vim pelo site da PETBABY e gostaria de atendimento.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Fale com a PETBABY pelo WhatsApp"
      >
        <MessageCircle size={25} />
        <span>Fale conosco</span>
      </a>
    </main>
  );
}
