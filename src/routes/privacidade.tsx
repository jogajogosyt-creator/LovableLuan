import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

const title = "Política de privacidade | Fábrica de Mimos de Natal";
const description =
  "Como as informações de navegação, pagamento e atendimento são tratadas neste site.";
export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});
function Privacy() {
  return (
    <LegalPage
      title="Política de privacidade"
      intro="Esta política explica o tratamento de informações na página de vendas da Fábrica de Mimos de Natal e o encaminhamento ao checkout externo."
    >
      <h2>1. Informações fornecidas por você</h2>
      <p>
        Esta página de vendas não possui formulário de cadastro, conta de usuário ou campo para
        dados de pagamento. Ao escolher uma oferta, você é direcionado à Cakto, onde os dados
        necessários para processar a compra, como identificação, contato e informações de pagamento,
        são solicitados pela plataforma.
      </p>
      <p>
        A Cakto e os prestadores envolvidos no pagamento recebem e tratam essas informações conforme
        seus próprios termos e políticas. O responsável pela oferta pode receber os dados do pedido
        disponibilizados pela plataforma para entregar o material, atender você e tratar reembolsos.
        Dados completos de cartão não são coletados por esta página.
      </p>
      <h2>2. Estatísticas de navegação</h2>
      <p>
        Usamos as estatísticas da Lovable para entender a navegação e melhorar o site. Essa análise
        não usa cookies, não armazena nada no dispositivo do visitante, não mantém endereços IP e
        não identifica visitantes.
      </p>
      <p>
        Ela registra as páginas visitadas, de onde os visitantes vieram, país, navegador, sistema
        operacional e tipo de dispositivo, quanto tempo permanecem, a velocidade de carregamento,
        erros e cliques em botões e links.
      </p>
      <p>
        Registramos cliques e outras ações de todos os visitantes, exceto quando o navegador envia
        um sinal de Controle Global de Privacidade (Global Privacy Control). Contamos estatísticas
        básicas de visita para todos os visitantes: páginas visitadas, tempo na página, velocidade
        de carregamento e erros. Isso não usa cookies e não identifica você.
      </p>
      <p>
        Os dados detalhados são mantidos por 90 dias e os resumos diários por um ano. A Lovable
        coleta esses dados para nós. A{" "}
        <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">
          política de privacidade da Lovable
        </a>{" "}
        explica como ela os trata.
      </p>
      <h2>3. Hospedagem e cookie necessário</h2>
      <p>
        Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que cada
        página carregada venha da mesma versão do site. Não contém informações sobre você e expira
        em até 7 dias.
      </p>
      <p>
        A Lovable também processa requisições técnicas para disponibilizar o site e diagnosticar
        falhas de funcionamento.
      </p>
      <h2>4. Fontes e serviços externos</h2>
      <p>
        O site carrega fontes do Google Fonts. Ao carregar essas fontes, seu navegador se conecta ao
        Google, que recebe informações técnicas da requisição, incluindo o endereço IP. Esse
        tratamento é separado das estatísticas da Lovable. Consulte a{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          política de privacidade do Google
        </a>
        .
      </p>
      <p>
        O checkout da Cakto é um site externo e pode utilizar cookies e outros recursos próprios.
        Confira a política de privacidade apresentada por ela antes de fornecer seus dados. Esta
        página não carrega pixels de publicidade do Facebook ou do Google nem vídeos incorporados.
      </p>
      <h2>5. Finalidades e direitos</h2>
      <p>
        Informações de compra e atendimento são utilizadas para executar o pedido, entregar o
        produto, responder solicitações, tratar reembolsos e cumprir obrigações legais, conforme as
        bases legais aplicáveis. O prazo de conservação desses registros depende da finalidade e das
        obrigações legais; os prazos das estatísticas de navegação estão descritos acima.
      </p>
      <p>
        Você pode solicitar informações sobre o tratamento de seus dados, correção, acesso ou
        exclusão quando cabível, além dos demais direitos previstos na legislação aplicável. Para
        dados do pedido e atendimento, entre em contato com a Nexy Labs pelo e-mail{" "}
        <a href="mailto:suporteluanbusiness@gmail.com">suporteluanbusiness@gmail.com</a>. Para o
        tratamento realizado diretamente pela Cakto, procure os canais indicados pela própria
        plataforma.
      </p>
      <h2>6. Atualizações desta política</h2>
      <p>
        Esta política poderá ser atualizada se os serviços ou as práticas do site mudarem. A data
        acima indica a última revisão.
      </p>
    </LegalPage>
  );
}
