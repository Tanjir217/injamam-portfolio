import LegacyMarkup from './LegacyMarkup';
import { getLegacyElement } from '../utils/legacyMarkup';

export default function Footer() {
  return <LegacyMarkup markup={getLegacyElement('#footer-section')} />;
}
