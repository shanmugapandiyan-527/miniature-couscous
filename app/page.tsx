import { LegacyPage } from "@/components/LegacyPage";
import { getLegacyPage } from "@/lib/legacy-pages";

export default function Home() {
  const page = getLegacyPage("index");

  if (!page) {
    return null;
  }

  return <LegacyPage html={page.html} useSharedChrome={page.useSharedChrome} />;
}
