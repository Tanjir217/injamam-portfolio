import LegacyMarkup from './LegacyMarkup';
import { getLegacyElement } from '../utils/legacyMarkup';

export default function Header() {
  return <LegacyMarkup markup={getLegacyElement('.nav')} />;
}
