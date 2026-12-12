import LegacyMarkup from '../components/LegacyMarkup';
import { getLegacyElement } from '../utils/legacyMarkup';

export default function Testimonials() {
  return <LegacyMarkup markup={getLegacyElement('#client-review-main')} />;
}
