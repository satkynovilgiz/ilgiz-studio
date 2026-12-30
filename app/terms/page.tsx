import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service — ILGIZ.STUDIO",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        By browsing this site, you agree it is provided as-is, as a portfolio
        showcase. Project examples shown are illustrative and content is
        periodically updated.
      </p>
      <p>
        Any work agreed upon after contact is scoped and priced individually in
        a separate agreement between the client and Ilgiz Satkynov, and these
        terms do not constitute that agreement.
      </p>
      <p>
        All illustrations, code, and design on this site remain the property of
        Ilgiz Satkynov unless otherwise agreed in writing. Wallpaper photographs
        come from Unsplash. App icons and names belong to their owners; this
        site is not affiliated with Apple.
      </p>
    </LegalPage>
  );
}
