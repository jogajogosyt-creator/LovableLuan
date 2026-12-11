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
import { offers } from "@/lib/offers";

const title = "Fábrica de Mimos de Natal | Crie, presenteie e encante";
const description =
  "Crie presentes, embalagens e lembrancinhas com moldes natalinos prontos para imprimir. Escolha a Edição Essencial por R$ 8,90 ou leve 150 modelos na Edição Completa por R$ 15,90.";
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
const categories = [
  "Caixinhas para presentes",
  "Embalagens natalinas",
  "Cartões e envelopes",
  "Tags e rótulos",
  "Porta-doces e lembrancinhas",
  "Enfeites decorativos",
  "Miniálbuns e projetos criativos",
];
const basicItems = [
  "30 modelos de criações natalinas",
  "Versões coloridas e econômicas dos mesmos modelos",
  "8 categorias de projetos",
  "Orientações gerais de impressão e montagem",
  "Licença comercial para vender as peças físicas montadas",
];
const completeItems = [
  "150 modelos de criações natalinas",
  "Versões coloridas e econômicas dos mesmos modelos",
  "8 categorias de projetos",
  "Catálogo visual",
  "Orientações de impressão e montagem",
  "Guia de precificação",
  "Licença comercial para vender as peças físicas montadas",
];
const faqs = [
  [
    "Preciso ter experiência com artesanato?",
    "Não. Os moldes prontos e as orientações ajudam você a imprimir, recortar e montar cada projeto no seu ritmo.",
  ],
  [
    "As versões coloridas e econômicas são modelos diferentes?",
    "Não. São alternativas de impressão dos mesmos modelos. A Edição Completa tem 150 modelos, não 300.",
  ],
  [
    "Receberei algum produto físico?",
    "Não. O produto é digital. Você imprime os moldes e monta as peças usando seus próprios materiais.",
  ],
  [
    "Posso vender as peças que montar?",
    "Sim. As duas edições incluem licença comercial para vender as peças físicas montadas. A licença não permite revender ou compartilhar os arquivos digitais.",
  ],
  [
    "Como receberei o material?",
    "O acesso será disponibilizado digitalmente após a confirmação do pagamento, conforme as instruções da plataforma de checkout.",
  ],
];

function Index() {
  const hydrated = useHydrated();
  const [menu, setMenu] = useState(false);
  return (
    <>
      <div className="announcement">
        <Star size={12} fill="currentColor" /> Crie com as próprias mãos. Presenteie com carinho. <Star size={12} fill="currentColor" />
      </div>
      <header className="site-header wrap">
        <a href="#inicio" className="brand" aria-label="Fábrica de Mimos de Natal — início">
          <span className="brand-symbol"><Gift size={26} /></span>
          <span>Fábrica de Mimos<small>DE NATAL</small></span>
        </a>
        <nav aria-label="Navegação principal" className={menu ? "nav-links is-open" : "nav-links"}>
          <a href="#conteudo" onClick={() => setMenu(false)}>O que você recebe</a>
          <a href="#como-funciona" onClick={() => setMenu(false)}>Como funciona</a>
          <a href="#ofertas" onClick={() => setMenu(false)}>Edições</a>
          <a href="#duvidas" onClick={() => setMenu(false)}>Dúvidas</a>
        </nav>
        <a className="header-cta" href={offers.complete.checkoutUrl}>Conhecer a Edição Completa <ArrowRight size={15} /></a>
        {hydrated && (
          <button className="menu-button" aria-label={menu ? "Fechar menu" : "Abrir menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        )}
      </header>
      <main>
        <section id="inicio" className="hero wrap">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15} /> CRIATIVIDADE QUE VIRA CARINHO</span>
            <h1>Transforme papel em <em>presentes que encantam</em> neste Natal</h1>
            <p>Crie presentes, embalagens e lembrancinhas com moldes prontos para imprimir, recortar e montar. Sem começar do zero — é só escolher seu projeto e dar o seu toque.</p>
            <a className="button button-primary" href={offers.complete.checkoutUrl}>QUERO MINHA COLEÇÃO COMPLETA <ArrowRight size={18} /></a>
            <div className="hero-notes">
              <span><Download size={15} /> Material 100% digital</span>
              <span><Printer size={15} /> Imprima em casa</span>
            </div>
            <div className="hero-footnote"><span className="little-star">✧</span><span>Mais possibilidades para criar.<br /><strong>Mais carinho em cada detalhe.</strong></span></div>
          </div>
          <div className="hero-visual">
            <div className="image-frame"><img src={hero.url} width={1152} height={1440} fetchPriority="high" alt="Composição ilustrativa do livro Fábrica de Mimos de Natal com caixinhas, tags e enfeites de papel" /></div>
            <div className="image-badge"><Gift size={22} /><span>Feito de papel.<strong>Cheio de possibilidades.</strong></span></div>
            <span className="image-caption">Composição ilustrativa do produto e das criações.</span>
          </div>
        </section>
        <div className="benefit-strip">
          <div className="wrap">
            <span><Scissors /> Moldes prontos para criar</span><i>✧</i>
            <span><Heart /> Um toque pessoal em cada presente</span><i>✧</i>
            <span><TreePine /> Mais encanto para o seu Natal</span>
          </div>
        </div>
        <div className="wrap cta-row"><a className="button button-primary" href={offers.complete.checkoutUrl}>QUERO ACESSAR OS 150 MODELOS <ArrowRight size={18} /></a></div>
        <section id="conteudo" className="section wrap content-section">
          <div className="section-heading">
            <span className="eyebrow">UM MUNDO DE POSSIBILIDADES</span>
            <h2>Tire suas ideias do papel<br />e crie um <em>Natal mais especial</em></h2>
            <p>Uma coleção digital para fazer presentes e detalhes natalinos com as próprias mãos.</p>
          </div>
          <div className="content-grid">
            <div className="collection-image"><img src={collection.url} width={1536} height={1024} loading="lazy" alt="Exemplos ilustrativos de presentes, cartões, tags, porta-doces e árvore decorativa de papel" /><span>Ideias para presentear, decorar e encantar.</span></div>
            <div className="category-content">
              <h3>Seu próximo mimo começa aqui.</h3>
              <p>Escolha entre diferentes categorias, imprima o molde e siga as orientações para montar suas criações.</p>
              <div className="category-list">{categories.map((category) => <div key={category}><Check size={16} />{category}</div>)}</div>
              <div className="digital-note"><Download size={20} /><p><strong>Você recebe arquivos digitais prontos para usar.</strong><br />Impressão e materiais de montagem são por sua conta.</p></div>
            </div>
          </div>
          <div className="cta-row"><a className="button button-primary" href={offers.complete.checkoutUrl}>SIM, QUERO A EDIÇÃO COMPLETA <ArrowRight size={18} /></a></div>
        </section>
        <section id="como-funciona" className="how-section section">
          <div className="wrap">
            <div className="section-heading"><span className="eyebrow">SIMPLES DE COMEÇAR. DELICIOSO DE CRIAR.</span><h2>Do papel ao <em>primeiro sorriso</em></h2><p>Escolha, imprima e monte no seu ritmo.</p></div>
            <div className="steps">
              {[
                { Icon: Printer, title: "Escolha e imprima", text: "Escolha seu projeto e imprima o molde no papel adequado." },
                { Icon: Scissors, title: "Recorte com carinho", text: "Siga as indicações de recorte de cada projeto." },
                { Icon: Gift, title: "Dobre, monte e cole", text: "Use as orientações para dar forma ao seu mimo." },
                { Icon: Sparkles, title: "Dê o seu toque", text: "Personalize a criação e prepare um presente especial." },
              ].map(({ Icon, title, text }, i) => <div className="step" key={title}><div className="step-icon"><Icon size={34} /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></div>)}
            </div>
          </div>
        </section>
        <section className="gallery-section section">
          <div className="wrap">
            <div className="section-heading"><span className="eyebrow">IMAGINE O QUE VOCÊ PODE CRIAR</span><h2>Detalhes que fazem o Natal<br /><em>ficar na memória</em></h2><p>Use os moldes como ponto de partida para presentear e decorar.</p></div>
            <div className="gallery-grid">
              <figure><img src={hero.url} width={1152} height={1440} loading="lazy" alt="Inspiração ilustrativa de caixinhas e embalagens natalinas" /><figcaption>Presentes cheios de carinho <Gift size={18} /></figcaption></figure>
              <figure><img src={collection.url} width={1536} height={1024} loading="lazy" alt="Inspiração ilustrativa de cartões, porta-doces e enfeites natalinos" /><figcaption>Pequenos mimos, grandes sorrisos <Heart size={18} /></figcaption></figure>
            </div>
            <p className="gallery-disclaimer">Imagens ilustrativas geradas para apresentar possibilidades criativas. Não representam necessariamente peças montadas com os moldes do material.</p>
            <div className="cta-row"><a className="button button-primary" href={offers.complete.checkoutUrl}>QUERO CRIAR COM A COLEÇÃO COMPLETA <ArrowRight size={18} /></a></div>
          </div>
        </section>
        <section id="ofertas" className="section wrap offers-section">
          <div className="section-heading"><span className="eyebrow"><Gift size={15} /> ESCOLHA SUA COLEÇÃO</span><h2>Comece com o essencial ou leve<br /><em>mais ideias para criar</em></h2><p>Na Edição Completa, você recebe 120 modelos a mais e recursos para planejar suas criações por apenas R$ 7,00 adicionais.</p></div>
          <div className="offers-grid">
            <article className="offer-card basic-card">
              <span className="offer-label">PARA DAR O PRIMEIRO PASSO</span><h3>Edição Essencial</h3><p className="offer-intro">Uma seleção para começar a criar seus mimos natalinos.</p>
              <ul>{basicItems.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
              <div className="price"><span>R$</span>8<span>,90</span></div><span className="payment-note">Pagamento único · produto digital</span>
              <a className="button button-outline" href={offers.basic.checkoutUrl}>QUERO COMEÇAR COM A EDIÇÃO ESSENCIAL <ArrowRight size={17} /></a>
            </article>
            <article className="offer-card complete-card">
              <div className="recommended"><Star size={13} fill="currentColor" /> MAIS COMPLETA</div>
              <span className="offer-label">MAIS CONTEÚDO POR UMA PEQUENA DIFERENÇA</span><h3>Edição Completa <Sparkles size={25} /></h3><p className="offer-intro">150 modelos, catálogo visual e guia de precificação para ampliar suas possibilidades.</p>
              <ul>{completeItems.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
              <div className="price"><span>R$</span>15<span>,90</span></div><span className="payment-note">Pagamento único · produto digital</span>
              <a className="button button-primary" href={offers.complete.checkoutUrl}>GARANTIR MINHA COLEÇÃO POR R$ 15,90 <ArrowRight size={17} /></a>
              <span className="offer-bottom"><Gift size={14} /> A escolha recomendada para explorar a coleção completa.</span>
            </article>
          </div>
          <p className="offer-clarification">As versões coloridas e econômicas são alternativas de impressão dos mesmos modelos. A Edição Completa inclui 150 modelos, não 300.</p>
          <div className="offer-security"><LockKeyhole size={15} /> Produto digital <span>·</span> Sem envio de produto físico <span>·</span> Licença comercial para peças físicas montadas</div>
          <div className="cta-row"><a className="button button-primary" href={offers.complete.checkoutUrl}>SIM, QUERO A EDIÇÃO COMPLETA <ArrowRight size={18} /></a></div>
        </section>
        <section id="duvidas" className="section wrap faq-section">
          <div><span className="eyebrow">PODE PERGUNTAR</span><h2>Antes de criar,<br /><em>tire suas dúvidas</em></h2><p>Informações claras para escolher a edição ideal para você.</p><Leaf className="faq-leaf" size={70} strokeWidth={1} /></div>
          <div className="faqs">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>)}</div>
        </section>
        <section className="trust-section wrap"><ShieldCheck size={31} /><div><h3>Clareza e cuidado com a sua compra.</h3><p>Você tem 7 dias após a compra para solicitar reembolso integral, sem precisar apresentar justificativa.</p><Link to="/garantia">Conhecer a garantia e o reembolso</Link></div></section>
        <section className="closing"><span>✧</span><h2>O presente é simples.<br /><em>O carinho faz toda a diferença.</em></h2><a className="button button-primary" href={offers.complete.checkoutUrl}>GARANTIR MINHA COLEÇÃO POR R$ 15,90 <ArrowRight size={18} /></a></section>
      </main>
      <footer className="wrap">
        <div className="footer-top"><a href="#inicio" className="brand"><span className="brand-symbol"><Gift size={25} /></span><span>Fábrica de Mimos<small>DE NATAL</small></span></a><p>Mais criatividade. Mais carinho. Mais Natal.</p><span className="support-note">Nexy Labs · Suporte: <a href="mailto:suporteluanbusiness@gmail.com">suporteluanbusiness@gmail.com</a></span></div>
        <div className="footer-bottom"><span>© {new Date().getUTCFullYear()} Fábrica de Mimos de Natal. Produto 100% digital.</span><div><Link to="/garantia">Garantia e reembolso</Link><Link to="/privacidade">Política de privacidade</Link><Link to="/termos-de-uso">Termos de uso</Link></div></div>
      </footer>
    </>
  );
}
