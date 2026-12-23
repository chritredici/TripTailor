import { render, within } from "@testing-library/react";
import { expect, it } from "vitest";

import { SiteFooter } from "@/components/landing/site-footer";

it("il blocco sui dati personali dice a chi vanno e porta all'informativa", () => {
  render(<SiteFooter />);
  // Dentro l'ancora, non altrove: «Google Gemini» compare anche fra le fonti dei dati.
  const ancora = document.getElementById("dati-personali")!;
  expect(within(ancora).getByRole("heading", { name: "Dati personali" })).toBeInTheDocument();
  expect(ancora).toHaveTextContent("Ciò che inserisci va a Google Gemini");
  expect(within(ancora).getByRole("link", { name: "Informativa sulla privacy" })).toHaveAttribute(
    "href",
    "/privacy"
  );
});
