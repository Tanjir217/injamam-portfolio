export default function LegacyMarkup({ markup, className = '' }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: markup }} />;
}
