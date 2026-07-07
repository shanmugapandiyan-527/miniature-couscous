import { EnrollmentModal } from "./EnrollmentModal";
import { Footer } from "./Footer";
import { LegacyContent } from "./LegacyContent";
import { Navbar } from "./Navbar";

type LegacyPageProps = {
  html: string;
  useSharedChrome?: boolean;
};

export function LegacyPage({ html, useSharedChrome = true }: LegacyPageProps) {
  if (!useSharedChrome) {
    return <LegacyContent html={html} />;
  }

  return (
    <>
      <Navbar />
      <EnrollmentModal />
      <LegacyContent html={html} />
      <Footer />
    </>
  );
}
