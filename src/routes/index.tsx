import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Download,
  Gift,
  Heart,
  Leaf,
  LockKeyhole,
  Menu,
  Printer,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  TreePine,
  X,
} from "lucide-react";
import hero from "@/assets/natal-hero.asset.json";
import collection from "@/assets/natal-collection.asset.json";
import { offers, type OfferKind } from "@/lib/offers";
import { useOfferInvitation } from "@/hooks/use-offer-invitation";

const title = "Fábrica de Mimos de Natal | Crie, presenteie e encante";
const description =
  "Transforme papel em presentes especiais com moldes natalinos prontos para imprimir. Conheça a versão básica por R$ 10,00 e a completa por R$ 19,90.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: hero.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: hero.url },
    ],
  }),
  component: Index,
});
const basicItems = [
  "Ebook Fábrica de Mimos de Natal",
  "30 moldes principais",
  "60 versões de moldes",
  "8 categorias de projetos",
  "Orientações de impressão e montagem",
];
const extras = [
  "Mega Coleção de Embalagens",
  "30 moldes adicionais",
  "Kit de Divulgação",
  "Textos prontos para divulgação",
  "Roteiros curtos para vídeos",
  "Sugestões de conteúdo e divulgação",
];
const categories = [
  "Caixinhas para presentes",
  "Embalagens natalinas",
  "Cartões e envelopes",
  "Tags e rótulos",
  "Porta-doces e lembrancinhas",
  "Enfeites decorativos",
  "Miniálbuns e projetos criativos",
];
const faqs = [
  [
    "Preciso ter experiência com artesanato?",
    "Não. O material foi pensado para orientar a impressão, o recorte e a montagem. Você pode começar com os projetos mais simples e criar no seu ritmo.",
  ],
  [
    "Receberei algum produto físico?",
    "Não. É um produto digital. Você imprime os moldes e monta as peças usando seus próprios materiais.",
  ],
  [
    "Como receberei o material?",
    "O acesso será disponibilizado digitalmente após a confirmação do pagamento, conforme a configuração da plataforma de checkout.",
  ],
  [
    "Posso imprimir os moldes em casa?",
    "Sim, desde que tenha impressora, papel adequado e os materiais necessários para montagem.",
  ],
  [
    "Qual a diferença entre as versões?",
    "A básica inclui o produto principal. A completa acrescenta a Mega Coleção de Embalagens, com 30 moldes adicionais, e o Kit de Divulgação.",
  ],
];

function Index() {
  const hydrated = useHydrated();
  const invitation = useOfferInvitation();
  const [menu, setMenu] = useState(false);
  const [pending, setPending] = useState<OfferKind | null>(null);
  const buy = (kind: OfferKind) => {
    invitation.dismiss();
    const url = offers[kind].checkoutUrl;
    if (url) window.location.assign(url);
    else setPending(kind);
  };
  return (
    <>
      <div className="announcement">
        <Star size={12} fill="currentColor" /> Um Natal feito por você. Um carinho em cada detalhe.{" "}
        <Star size={12} fill="currentColor" />
      </div>
      <header className="site-header wrap">
        <a href="#inicio" className="brand" aria-label="Fábrica de Mimos de Natal — início">
          <span className="brand-symbol">
            <Gift size={26} />
          </span>
          <span>
            Fábrica de Mimos<small>DE NATAL</small>
          </span>
        </a>
        <nav aria-label="Navegação principal" className={menu ? "nav-links is-open" : "nav-links"}>
          <a href="#conteudo" onClick={() => setMenu(false)}>
            O que você recebe
          </a>
          <a href="#como-funciona" onClick={() => setMenu(false)}>
            Como funciona
          </a>
          <a href="#duvidas" onClick={() => setMenu(false)}>
            Dúvidas
          </a>
        </nav>
        <a className="header-cta" href="#ofertas">
          Conhecer as ofertas <ArrowRight size={15} />
        </a>
        {hydrated && (
          <button
            className="menu-button"
            aria-label={menu ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        )}
      </header>
      <main>
        <section id="inicio" className="hero wrap">
          <div className="hero-copy">
            <span className="eyebrow">
              <Sparkles size={15} /> CRIATIVIDADE QUE VIRA CARINHO
            </span>
            <h1>
              Transforme simples folhas de papel em <em>presentes que encantam</em> neste Natal!
            </h1>
            <p>
              Caixinhas, embalagens, lembrancinhas e decorações natalinas com moldes prontos para
              imprimir. Você cria. O Natal ganha um toque só seu.
            </p>
            <a className="button button-primary" href="#ofertas">
              QUERO CRIAR MEUS MIMOS DE NATAL <ArrowRight size={18} />
            </a>
            <div className="hero-notes">
              <span>
                <Download size={15} /> Material 100% digital
              </span>
              <span>
                <Printer size={15} /> Imprima em casa
              </span>
            </div>
            <div className="hero-footnote">
              <span className="little-star">✧</span>
              <span>
                Pequenos detalhes.
                <br />
                <strong>Grandes gestos de carinho.</strong>
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="image-frame">
              <img
                src={hero.url}
                width={1152}
                height={1440}
                fetchPriority="high"
                alt="Composição ilustrativa do livro Fábrica de Mimos de Natal com caixinhas, tags e enfeites de papel"
              />
            </div>
            <div className="image-badge">
              <Gift size={22} />
              <span>
                Feito de papel.<strong>Cheio de possibilidades.</strong>
              </span>
            </div>
            <span className="image-caption">Composição ilustrativa do produto e das criações.</span>
          </div>
        </section>
        <div className="benefit-strip">
          <div className="wrap">
            <span>
              <Scissors /> Moldes prontos para criar
            </span>
            <i>✧</i>
            <span>
              <Heart /> Um toque pessoal em cada presente
            </span>
            <i>✧</i>
            <span>
              <TreePine /> Mais encanto para o seu Natal
            </span>
          </div>
        </div>
        <section id="conteudo" className="section wrap content-section">
          <div className="section-heading">
            <span className="eyebrow">UM MUNDO DE POSSIBILIDADES</span>
            <h2>
              Tudo para tirar suas ideias do papel
              <br />e criar um <em>Natal mais especial!</em>
            </h2>
            <p>
              Um material digital para transformar a vontade de criar em detalhes que fazem a
              diferença.
            </p>
          </div>
          <div className="content-grid">
            <div className="collection-image">
              <img
                src={collection.url}
                width={1536}
                height={1024}
                loading="lazy"
                alt="Exemplos ilustrativos de presentes, cartões, tags, porta-doces e árvore decorativa de papel"
              />
              <span>Ideias para presentear, decorar e encantar.</span>
            </div>
            <div className="category-content">
              <h3>O seu próximo mimo começa aqui.</h3>
              <p>
                Explore diferentes projetos, imprima em casa e siga as instruções de cada molde.
              </p>
              <div className="category-list">
                {categories.map((category) => (
                  <div key={category}>
                    <Check size={16} />
                    {category}
                  </div>
                ))}
              </div>
              <div className="digital-note">
                <Download size={20} />
                <p>
                  <strong>Você recebe os arquivos digitais.</strong>
                  <br />
                  Papel, impressão e materiais de montagem não estão incluídos.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="como-funciona" className="how-section section">
          <div className="wrap">
            <div className="section-heading">
              <span className="eyebrow">SIMPLES DE COMEÇAR. DELICIOSO DE CRIAR.</span>
              <h2>
                Do papel ao <em>primeiro sorriso.</em>
              </h2>
              <p>Quatro passos para dar vida às suas criações natalinas.</p>
            </div>
            <div className="steps">
              {[
                {
                  Icon: Printer,
                  title: "Escolha e imprima",
                  text: "Escolha seu projeto e imprima o molde no papel adequado.",
                },
                {
                  Icon: Scissors,
                  title: "Recorte com carinho",
                  text: "Siga as indicações de recorte de cada projeto.",
                },
                {
                  Icon: Gift,
                  title: "Dobre, monte e cole",
                  text: "Use as orientações para dar forma ao seu mimo.",
                },
                {
                  Icon: Sparkles,
                  title: "Dê o seu toque",
                  text: "Personalize e aproveite o resultado. O carinho é seu!",
                },
              ].map(({ Icon, title, text }, i) => (
                <div className="step" key={title}>
                  <div className="step-icon">
                    <Icon size={34} />
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="ofertas" className="section wrap offers-section">
          <div className="section-heading">
            <span className="eyebrow">
              <Gift size={15} /> ESCOLHA SEU NATAL CRIATIVO
            </span>
            <h2>
              Um pequeno investimento.
              <br />
              <em>Muitas possibilidades de encantar.</em>
            </h2>
            <p>Comece com o essencial ou leve a experiência completa, com ainda mais ideias.</p>
          </div>
          <div className="offers-grid">
            <article className="offer-card basic-card">
              <span className="offer-label">PARA DAR O PRIMEIRO PASSO</span>
              <h3>Versão Básica</h3>
              <p className="offer-intro">O essencial para começar a criar.</p>
              <div className="price">
                <span>R$</span>10<span>,00</span>
              </div>
              <span className="payment-note">Pagamento único · produto digital</span>
              <div className="offer-divider" />
              <ul>
                {basicItems.map((item) => (
                  <li key={item}>
                    <Check size={17} />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="button button-outline" onClick={() => buy("basic")}>
                QUERO A VERSÃO BÁSICA <ArrowRight size={17} />
              </button>
              <span className="offer-bottom">Seu primeiro passo para um Natal feito à mão.</span>
            </article>
            <article className="offer-card complete-card">
              <div className="recommended">
                <Star size={13} fill="currentColor" /> MAIS VANTAJOSA
              </div>
              <span className="offer-label">MAIS IDEIAS. MAIS POSSIBILIDADES.</span>
              <h3>
                Versão Completa <Sparkles size={25} />
              </h3>
              <p className="offer-intro">O kit completo para ir além neste Natal.</p>
              <div className="price">
                <span>R$</span>19<span>,90</span>
              </div>
              <span className="payment-note">Pagamento único · produto digital</span>
              <div className="offer-divider" />
              <div className="includes-basic">
                <Check size={17} /> Tudo da versão básica, mais:
              </div>
              <ul>
                {extras.map((item) => (
                  <li key={item}>
                    <Check size={17} />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="button button-primary" onClick={() => buy("complete")}>
                QUERO A VERSÃO COMPLETA <ArrowRight size={17} />
              </button>
              <span className="offer-bottom">
                <Gift size={14} /> Mais moldes e apoio para divulgar suas criações.
              </span>
            </article>
          </div>
          <div className="offer-security">
            <LockKeyhole size={15} /> Produto digital <span>·</span> Sem envio de produtos físicos{" "}
            <span>·</span> Escolha no seu ritmo
          </div>
        </section>
        <section className="gallery-section section">
          <div className="wrap">
            <div className="section-heading">
              <span className="eyebrow">IMAGINE O QUE VOCÊ PODE CRIAR</span>
              <h2>
                Detalhes que fazem o Natal
                <br />
                <em>ficar na memória.</em>
              </h2>
              <p>Inspirações para dar um toque de carinho a cada ocasião.</p>
            </div>
            <div className="gallery-grid">
              <figure>
                <img
                  src={hero.url}
                  width={1152}
                  height={1440}
                  loading="lazy"
                  alt="Inspiração ilustrativa de caixinhas e embalagens natalinas"
                />
                <figcaption>
                  Presentes cheios de carinho <Gift size={18} />
                </figcaption>
              </figure>
              <figure>
                <img
                  src={collection.url}
                  width={1536}
                  height={1024}
                  loading="lazy"
                  alt="Inspiração ilustrativa de cartões, porta-doces e enfeites natalinos"
                />
                <figcaption>
                  Pequenos mimos, grandes sorrisos <Heart size={18} />
                </figcaption>
              </figure>
            </div>
            <p className="gallery-disclaimer">
              Imagens ilustrativas geradas para apresentar possibilidades criativas. Não representam
              necessariamente peças montadas com os moldes do material.
            </p>
          </div>
        </section>
        <section id="duvidas" className="section wrap faq-section">
          <div>
            <span className="eyebrow">PODE PERGUNTAR</span>
            <h2>
              Antes de criar,
              <br />
              <em>tire suas dúvidas.</em>
            </h2>
            <p>Tudo o que você precisa saber para começar com tranquilidade.</p>
            <Leaf className="faq-leaf" size={70} strokeWidth={1} />
          </div>
          <div className="faqs">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <ChevronDown size={18} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="trust-section wrap">
          <ShieldCheck size={31} />
          <div>
            <h3>Clareza e cuidado com a sua compra.</h3>
            <p>
              Você tem 7 dias após a compra para solicitar reembolso integral, sem precisar
              apresentar justificativa.
            </p>
            <Link to="/garantia">Conhecer a garantia e o reembolso</Link>
          </div>
        </section>
        <section className="closing">
          <span>✧</span>
          <h2>
            O presente é simples.
            <br />
            <em>O carinho faz toda a diferença.</em>
          </h2>
          <a className="button button-primary" href="#ofertas">
            ESCOLHER MEUS MIMOS DE NATAL <ArrowRight size={18} />
          </a>
        </section>
      </main>
      <footer className="wrap">
        <div className="footer-top">
          <a href="#inicio" className="brand">
            <span className="brand-symbol">
              <Gift size={25} />
            </span>
            <span>
              Fábrica de Mimos<small>DE NATAL</small>
            </span>
          </a>
          <p>Mais criatividade. Mais carinho. Mais Natal.</p>
          <span className="support-note">
            Nexy Labs · Suporte:{" "}
            <a href="mailto:suporteluanbusiness@gmail.com">suporteluanbusiness@gmail.com</a>
          </span>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getUTCFullYear()} Fábrica de Mimos de Natal. Produto 100% digital.
          </span>
          <div>
            <Link to="/garantia">Garantia e reembolso</Link>
            <Link to="/privacidade">Política de privacidade</Link>
            <Link to="/termos-de-uso">Termos de uso</Link>
          </div>
        </div>
      </footer>
      {hydrated && invitation.open && (
        <aside
          className="invitation"
          role="dialog"
          aria-modal="false"
          aria-labelledby="invitation-title"
        >
          <button className="close-button" aria-label="Fechar convite" onClick={invitation.dismiss}>
            <X size={20} />
          </button>
          <span className="invitation-icon">
            <Gift size={26} />
          </span>
          <span className="eyebrow">UM POUCO MAIS DE MAGIA</span>
          <h2 id="invitation-title">
            Espere! Você pode levar muito mais por apenas <em>R$ 19,90!</em>
          </h2>
          <p>
            Além dos moldes principais, receba a Mega Coleção de Embalagens e o Kit de Divulgação
            para ampliar suas possibilidades.
          </p>
          <strong className="invitation-price">Versão completa por R$ 19,90</strong>
          <button className="button button-primary" onClick={() => buy("complete")}>
            QUERO APROVEITAR A VERSÃO COMPLETA <ArrowRight size={16} />
          </button>
          <button
            className="invitation-secondary"
            onClick={() => {
              invitation.dismiss();
              document.getElementById("ofertas")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Continuar com a versão básica
          </button>
        </aside>
      )}
      {pending && (
        <div
          className="notice-overlay"
          onClick={() => {
            setPending(null);
          }}
        >
          <section
            className="notice-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-title"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setPending(null);
              }
            }}
          >
            <button
              autoFocus
              className="close-button"
              aria-label="Fechar aviso"
              onClick={() => {
                setPending(null);
              }}
            >
              <X size={20} />
            </button>
            <Gift size={32} />
            <h2 id="notice-title">Pagamento em configuração</h2>
            <p>
              {`A compra da versão ${pending === "basic" ? "básica" : "completa"} de R$ ${offers[pending].price} ainda não está disponível. O link de pagamento será adicionado em breve.`}
            </p>
            <button
              className="button button-outline"
              onClick={() => {
                setPending(null);
              }}
            >
              Voltar à página
            </button>
          </section>
        </div>
      )}
    </>
  );
}
