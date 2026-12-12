import legacyDocument from '../legacy-markup.html?raw';

export function getLegacyDocument() {
  return legacyDocument;
}

export function getLegacyBody() {
  return legacyDocument.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
}

export function getLegacyElement(selector) {
  if (typeof DOMParser === 'undefined') return '';
  const document = new DOMParser().parseFromString(getLegacyBody(), 'text/html');
  return document.querySelector(selector)?.outerHTML ?? '';
}
