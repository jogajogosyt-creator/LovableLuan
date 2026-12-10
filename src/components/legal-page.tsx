import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="legal-page wrap">
      <header className="legal-header">
        <Link to="/" className="legal-brand">
          Fábrica de Mimos de Natal
        </Link>
        <Link to="/">← Voltar à página de vendas</Link>
      </header>
      <main className="legal-document">
        <span className="eyebrow">INFORMAÇÕES SOBRE SUA COMPRA</span>
        <h1>{title}</h1>
        <p className="legal-date">Atualizado em 10 de dezembro de 2026</p>
        <p>{intro}</p>
        <p>
          <strong>Responsável: Nexy Labs.</strong> Atendimento:{" "}
          <a href="mailto:suporteluanbusiness@gmail.com">suporteluanbusiness@gmail.com</a>.
        </p>
        {children}
      </main>
      <footer className="legal-navigation" aria-label="Informações legais">
        <Link to="/garantia">Garantia e reembolso</Link>
        <Link to="/privacidade">Política de privacidade</Link>
        <Link to="/termos-de-uso">Termos de uso</Link>
      </footer>
    </div>
  );
}
