import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

const title = "Termos de uso | Fábrica de Mimos de Natal";
const description =
  "Condições de compra e uso dos moldes digitais, incluindo a venda de peças físicas.";
export const Route = createFileRoute("/termos-de-uso")({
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
  component: Terms,
});
function Terms() {
  return (
    <LegalPage
      title="Termos de uso"
      intro="Estes termos descrevem a compra e o uso do material digital Fábrica de Mimos de Natal. Leia também as informações da oferta e do checkout antes de pagar."
    >
      <h2>1. Produto digital e versões</h2>
      <p>
        Não há envio de produto físico. A versão básica, de R$ 10,00, inclui o ebook, 30 moldes
        principais, 60 versões de moldes, 8 categorias de projetos e orientações de impressão e
        montagem. A versão completa, de R$ 19,90, inclui o conteúdo da básica, a Mega Coleção de
        Embalagens com 30 moldes adicionais e o Kit de Divulgação.
      </p>
      <p>
        Impressora, papel, tinta, ferramentas e outros materiais de montagem não estão incluídos. As
        imagens da página são ilustrativas e não representam necessariamente peças montadas com os
        moldes do material.
      </p>
      <h2>2. Pagamento e acesso</h2>
      <p>
        A compra é realizada em checkout externo da Cakto. Confira o produto escolhido, o valor
        final e eventuais itens adicionais antes de concluir. O acesso é disponibilizado
        digitalmente após a confirmação do pagamento, conforme as instruções e os prazos informados
        na plataforma. Não prometemos acesso antes dessa confirmação.
      </p>
      <h2>3. O que você pode fazer</h2>
      <p>
        Você pode imprimir e utilizar os moldes para criar peças para uso pessoal, presentear e
        vender as peças físicas que produzir. A compra concede uma licença de uso ao comprador, não
        a propriedade dos arquivos ou dos direitos autorais.
      </p>
      <h2>4. O que não é permitido</h2>
      <p>
        Não é permitido revender, compartilhar, distribuir gratuitamente, publicar ou disponibilizar
        os arquivos digitais, o ebook ou os moldes, inclusive em grupos, sites, redes sociais e
        plataformas de venda. Também não é permitido apresentar o material digital como se fosse de
        sua autoria. A permissão de vender peças físicas não autoriza a venda dos arquivos.
      </p>
      <h2>5. Produção e resultados</h2>
      <p>
        O resultado das peças depende da impressão, dos materiais e da montagem. O Kit de Divulgação
        oferece sugestões, não uma promessa de vendas, renda ou resultados financeiros. Se vender
        peças físicas, você é responsável pela qualidade, segurança e informações fornecidas aos
        seus clientes.
      </p>
      <h2>6. Garantia</h2>
      <p>
        Você pode solicitar reembolso integral em até 7 dias após a compra, sem apresentar
        justificativa. Consulte a <Link to="/garantia">política de garantia e reembolso</Link>.
        Nenhum destes termos elimina os direitos previstos na legislação aplicável.
      </p>
      <h2>7. Privacidade e atendimento</h2>
      <p>
        Consulte nossa <Link to="/privacidade">política de privacidade</Link> para entender o
        tratamento de informações durante a navegação e a compra. Para assuntos relacionados ao
        pedido, entre em contato com a Nexy Labs pelo e-mail{" "}
        <a href="mailto:suporteluanbusiness@gmail.com">suporteluanbusiness@gmail.com</a>. Você
        também pode utilizar o canal informado no checkout ou no comprovante da Cakto.
      </p>
      <h2>8. Atualizações</h2>
      <p>
        Estes termos podem ser atualizados para refletir mudanças na oferta ou no funcionamento do
        site. Alterações posteriores não reduzem as condições da oferta contratada nem os direitos
        do comprador.
      </p>
    </LegalPage>
  );
}
