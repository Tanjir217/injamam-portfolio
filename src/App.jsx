import legacyDocument from './legacy-markup.html?raw';
import '../style.css';

const bodyMarkup = legacyDocument.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';

export default function App() {
  return <div dangerouslySetInnerHTML={{ __html: bodyMarkup }} />;
}
