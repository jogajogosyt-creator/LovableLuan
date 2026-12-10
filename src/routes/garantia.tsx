import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

const title = "Garantia e reembolso | Fábrica de Mimos de Natal";
const description =
  "Conheça a garantia de 7 dias e as condições de reembolso das versões básica e completa.";
export const Route = createFileRoute("/garantia")({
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
  component: Guarantee,
});
function Guarantee() {
  return (
    <LegalPage
      title="Garantia e reembolso"
      intro="Queremos que você escolha seu material digital com tranquilidade. Esta garantia vale para as duas versões da Fábrica de Mimos de Natal."
    >
      <h2>7 dias para solicitar seu reembolso</h2>
      <p>
        Você pode solicitar o reembolso integral do valor pago pelo produto em até 7 dias após a
        compra, sem precisar apresentar justificativa. A garantia se aplica tanto à versão básica de
        R$ 10,00 quanto à versão completa de R$ 19,90.
      </p>
      <h2>Como solicitar</h2>
      <p>
        Envie sua solicitação à Nexy Labs pelo e-mail{" "}
        <a href="mailto:suporteluanbusiness@gmail.com">suporteluanbusiness@gmail.com</a> ou use o
        canal de reembolso informado na sua compra na Cakto. Informe o e-mail utilizado na compra e
        o identificador da transação, quando solicitado, para localizar o pagamento. Guarde o
        registro da solicitação feita dentro do prazo.
      </p>
      <h2>Como o valor é devolvido</h2>
      <p>
        O reembolso será processado pela plataforma de pagamento. O prazo para o valor aparecer
        depende do meio de pagamento e da instituição financeira; não prometemos devolução imediata.
        Consulte as informações apresentadas pela Cakto para acompanhar o processamento.
      </p>
      <h2>Após o reembolso</h2>
      <p>
        O reembolso encerra a licença de uso do material adquirido. Você deve deixar de utilizar os
        arquivos digitais e excluir suas cópias. Esta condição não impede nem condiciona a
        solicitação de reembolso dentro dos 7 dias.
      </p>
      <h2>Seus direitos permanecem</h2>
      <p>
        Esta garantia não limita os direitos previstos na legislação aplicável, inclusive em caso de
        problemas no acesso ou no conteúdo entregue. Não há garantia adicional de renda, vendas ou
        resultados com o uso dos moldes.
      </p>
    </LegalPage>
  );
}
