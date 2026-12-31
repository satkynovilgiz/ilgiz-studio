import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — ILGIZ.STUDIO",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This site is a personal portfolio. It does not collect personal data,
        does not use tracking cookies, and does not run any third-party
        analytics.
      </p>
      <p>
        Your desktop settings, such as the wallpaper, theme and icon positions,
        are saved in your own browser and never leave it. A message draft or
        price estimate is kept only until you close the page, and is sent only
        if you send it yourself.
      </p>
      <p>
        Any information you choose to share via email, LinkedIn, Telegram, or
        Instagram when reaching out is used only to discuss and deliver the project you
        contacted me about, and is never sold or shared with third parties.
      </p>
      <p>
        If you have questions about this policy, reach out via the contact
        details on the site.
      </p>
    </LegalPage>
  );
}
