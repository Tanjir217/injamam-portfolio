import legacyDocument from './legacy-markup.html?raw';
import '../style.css';
import { usePortfolioInteractions } from './usePortfolioInteractions';

const bodyMarkup = legacyDocument.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';

export default function App() {
  usePortfolioInteractions();
  return <div dangerouslySetInnerHTML={{ __html: bodyMarkup }} />;
}
