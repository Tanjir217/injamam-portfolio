import LegacyMarkup from '../components/LegacyMarkup';
import { getLegacyElement } from '../utils/legacyMarkup';

export default function About() {
  return <LegacyMarkup markup={getLegacyElement('#about')} />;
}
