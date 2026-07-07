type LegacyContentProps = {
  html: string;
};

export function LegacyContent({ html }: LegacyContentProps) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
