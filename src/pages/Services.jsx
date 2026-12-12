import LegacyMarkup from '../components/LegacyMarkup';
import { getLegacyElement } from '../utils/legacyMarkup';

export default function Services() {
  return <LegacyMarkup markup={getLegacyElement('#services')} />;
}
