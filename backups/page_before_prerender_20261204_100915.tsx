import {
  ArrowDown,
  ArrowRight,
  Bath,
  Check,
  ChevronDown,
  Clock3,
  Heart,
  Home,
  MapPin,
  PawPrint,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import ContactForm from "@/components/sections/contact-form";

const WHATSAPP = "https://wa.me/5551997535789";

const services = [
  {
    icon: Bath,
    number: "01",
    title: "Banho",
    description:
      "Um momento de cuidado e higiene para deixar seu companheiro limpinho e confortável.",
  },
  {
    icon: Scissors,
    number: "02",
    title: "Tosa",
    description:
      "Cuidado com a pelagem, respeitando as características e necessidades de cada pet.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Higiene e cuidados",
    description:
      "Atenção aos detalhes que fazem parte da rotina de bem-estar do seu melhor amigo.",
  },
];

const steps = [
  ["01", "Você entra em contato", "Conte o que seu pet precisa pelo formulário ou WhatsApp."],
  ["02", "Combinamos os detalhes", "Alinhamos o serviço, a disponibilidade e a logística."],
  ["03", "Cuidado com seu pet", "O atendimento é combinado com você, com atenção ao seu companheiro."],
];

const faqs = [
  {
    q: "A PETBABY atende em Viamão?",
    a: "Sim. Viamão, no Rio Grande do Sul, é nossa região principal de atendimento. Entre em contato para confirmar a disponibilidade para seu endereço.",
  },
  {
    q: "Vocês buscam e entregam o pet em casa?",
    a: "Você pode consultar a disponibilidade do serviço de busca e entrega em domicílio pelo WhatsApp. A logística é confirmada conforme o endereço e a agenda.",
  },
  {
    q: "Como faço para solicitar um horário?",
    a: "Preencha o formulário desta página. Ele abrirá uma conversa no WhatsApp com os dados da sua solicitação para que possamos combinar os detalhes.",
  },
  {
    q: "Quais serviços estão disponíveis?",
    a: "Você pode consultar opções de banho, tosa e cuidados de higiene. A disponibilidade e a indicação do serviço são confirmadas durante o atendimento.",
  },
];

export default function HomePage() {
  return (
    <main>
      <div className="announcement">
        <PawPrint size={15} />
        <span>Carinho e cuidado em cada detalhe</span>
        <span className="announcement-location">Viamão · RS</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="PETBABY - início">
          <span className="brand-mark"><PawPrint size={25} /></span>
          <span className="brand-name">PET<span>BABY</span><small>CARINHO EM CADA CUIDADO</small></span>
        </a>

        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#servicos">Serviços</a>
          <a href="#domicilio">Busca e entrega</a>
          <a href="#sobre">Nossa essência</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>

        <a className="header-cta" href={WHATSAPP} target="_blank" rel="noreferrer">
          Fale conosco <ArrowRight size={16} />
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-image" />
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=2000&q=85"
          aria-label="Vídeo de apresentação da PETBABY"
        >
          <source src="/videos/petbaby-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />

        <div className="hero-content">
          <div className="hero-kicker"><span /> BANHO, TOSA E MUITO CARINHO</div>
          <h1>Seu pet merece<br />um cuidado <em>especial.</em></h1>
          <p>
            Mais do que higiene, um momento de cuidado, conforto e carinho
            para quem faz parte da sua família.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#contato">
              Agendar atendimento <ArrowRight size={18} />
            </a>
            <a className="hero-secondary" href="#servicos">
              Conheça nossos serviços <ArrowDown size={17} />
            </a>
          </div>
          <div className="hero-location"><MapPin size={16} /> Atendimento em Viamão e região. Consulte disponibilidade.</div>
        </div>

        <div className="hero-stamp">
          <PawPrint size={23} />
          <span>AMOR QUE SE<br />TRANSFORMA EM CUIDADO</span>
        </div>
      </section>

      <section className="intro-strip">
        <div><Heart size={21} /><span>Cuidado com carinho</span></div>
        <div><ShieldCheck size={21} /><span>Atenção ao bem-estar</span></div>
        <div><Home size={21} /><span>Comodidade para você</span></div>
      </section>

      <section className="section services-section" id="servicos">
        <div className="section-heading">
          <span className="eyebrow">CUIDADO DE VERDADE</span>
          <h2>Um cuidado especial<br />para cada <em>patinha.</em></h2>
          <p>Cada pet tem seu jeitinho. Por isso, queremos entender suas necessidades antes de indicar o melhor atendimento.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon"><Icon size={25} /></span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contato">Consultar atendimento <ArrowRight size={15} /></a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="pickup-section" id="domicilio">
        <div className="pickup-photo">
          <div className="pickup-photo-caption"><PawPrint size={18} /> PETBABY · VIAMÃO</div>
        </div>
        <div className="pickup-content">
          <span className="eyebrow eyebrow-light">MAIS COMODIDADE PARA VOCÊ</span>
          <h2>O cuidado chega<br />até a sua <em>porta.</em></h2>
          <p>
            Sua rotina é corrida? Consulte nosso serviço de busca e entrega
            em domicílio. Combinamos os detalhes de acordo com seu endereço
            e a disponibilidade de atendimento.
          </p>
          <ul className="pickup-list">
            <li><Check size={17} /> Consulte a disponibilidade para sua região</li>
            <li><Check size={17} /> Combine endereço e melhor horário</li>
            <li><Check size={17} /> Mais praticidade para a rotina da família</li>
          </ul>
          <a className="button button-light" href={`${WHATSAPP}?text=${encodeURIComponent("Olá! Gostaria de consultar a disponibilidade de busca e entrega em domicílio para meu pet.")}`} target="_blank" rel="noreferrer">
            Consultar busca e entrega <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section className="section experience-section" id="sobre">
        <div className="experience-copy">
          <span className="eyebrow">A ESSÊNCIA PETBABY</span>
          <h2>Porque ele não é<br />apenas um pet.<br /><em>É família.</em></h2>
          <p>
            Acreditamos que os cuidados com os animais devem ser conduzidos
            com atenção, respeito e carinho. Nosso objetivo é tornar cada
            atendimento uma experiência tranquila para você e seu companheiro.
          </p>
          <a className="text-link" href="#contato">Vamos conversar <ArrowRight size={17} /></a>
        </div>
        <div className="experience-image">
          <div className="experience-note">
            <Heart size={21} />
            <strong>Carinho em cada cuidado</strong>
            <span>O bem-estar do seu pet importa.</span>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="section-heading section-heading-light">
          <span className="eyebrow eyebrow-light">SIMPLES E TRANQUILO</span>
          <h2>Como funciona o <em>atendimento?</em></h2>
          <p>Um processo simples para você solicitar o cuidado que seu pet merece.</p>
        </div>
        <div className="steps-grid">
          {steps.map(([number, title, description]) => (
            <article className="step-card" key={number}>
              <span className="step-number">{number}</span>
              <div className="step-line" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="gallery-section">
        <div className="gallery-heading">
          <div>
            <span className="eyebrow">UM UNIVERSO DE FOFURA</span>
            <h2>Amor em forma<br /><em>de patinhas.</em></h2>
          </div>
          <p>Um espaço dedicado aos nossos melhores amigos. Em breve, esta galeria poderá receber fotos dos atendimentos e dos pets da PETBABY.</p>
        </div>
        <div className="gallery-grid">
          <div className="gallery-item gallery-one" role="img" aria-label="Cachorro deitado na grama" />
          <div className="gallery-item gallery-two" role="img" aria-label="Cachorro de pelagem clara" />
          <div className="gallery-item gallery-three" role="img" aria-label="Cachorro recebendo carinho" />
        </div>
      </section>

      <section className="faq-section" id="duvidas">
        <div className="faq-intro">
          <span className="eyebrow">FICOU COM DÚVIDAS?</span>
          <h2>Vamos esclarecer<br /><em>tudo para você.</em></h2>
          <p>Se sua dúvida não estiver aqui, fale diretamente com a gente.</p>
          <a className="text-link" href={WHATSAPP} target="_blank" rel="noreferrer">Chamar no WhatsApp <ArrowRight size={17} /></a>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.q}>
              <summary>{faq.q}<ChevronDown size={19} /></summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contato">
        <div className="contact-intro">
          <span className="eyebrow eyebrow-light">SEU PET MERECE ESSE CARINHO</span>
          <h2>Vamos cuidar<br />do seu <em>melhor amigo?</em></h2>
          <p>Envie sua solicitação. Vamos conversar sobre o melhor atendimento para seu pet.</p>
          <div className="contact-detail"><MapPin size={19} /><span><strong>Viamão — RS</strong><small>Consulte a disponibilidade para seu endereço.</small></span></div>
          <div className="contact-detail"><Clock3 size={19} /><span><strong>Atendimento sob consulta</strong><small>Consulte horários e disponibilidade pelo WhatsApp.</small></span></div>
          <div className="contact-detail"><Truck size={19} /><span><strong>Busca e entrega</strong><small>Consulte a disponibilidade do serviço em domicílio.</small></span></div>
          <a className="contact-phone" href={WHATSAPP} target="_blank" rel="noreferrer">
            (51) 99753-5789 <ArrowRight size={17} />
          </a>
        </div>
        <ContactForm />
      </section>

      <footer className="site-footer">
        <a className="brand brand-footer" href="#inicio">
          <span className="brand-mark"><PawPrint size={23} /></span>
          <span className="brand-name">PET<span>BABY</span><small>CARINHO EM CADA CUIDADO</small></span>
        </a>
        <p>Cuidado, carinho e bem-estar para seu melhor amigo.</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PETBABY. Todos os direitos reservados.</span>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp <ArrowRight size={14} /></a>
        </div>
      </footer>

      <a className="floating-whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Fale com a PETBABY pelo WhatsApp">
        <PawPrint size={22} />
        <span>Fale com a gente</span>
      </a>
    </main>
  );
}
