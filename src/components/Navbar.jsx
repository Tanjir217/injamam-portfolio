import LegacyMarkup from './LegacyMarkup';
import { getLegacyElement } from '../utils/legacyMarkup';

export default function Navbar() {
  return <LegacyMarkup markup={getLegacyElement('.mobile-bottom-nav')} />;
}
