import LegacyMarkup from '../components/LegacyMarkup';
import { getLegacyElement } from '../utils/legacyMarkup';

export default function Home() {
  return <LegacyMarkup markup={getLegacyElement('#home .home')} />;
}
