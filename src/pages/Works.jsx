import LegacyMarkup from '../components/LegacyMarkup';
import { getLegacyElement } from '../utils/legacyMarkup';

export default function Works() {
  return <LegacyMarkup markup={getLegacyElement('#works')} />;
}
