import LegacyMarkup from '../components/LegacyMarkup';
import { getLegacyElement } from '../utils/legacyMarkup';

export default function Contact() {
  return <LegacyMarkup markup={getLegacyElement('#contact-section')} />;
}
