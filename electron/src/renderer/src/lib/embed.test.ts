import { afterEach, describe, expect, it } from 'vitest';
import { EMBED_HIDDEN, embedPrefill, isEmbedded } from './embed';

afterEach(() => {
  sessionStorage.clear();
  history.replaceState(null, '', '/');
});

describe('modo embutido (artify)', () => {
  it('liga com ?embed=1 e continua ligado depois de navegar pelo hash', () => {
    history.replaceState(null, '', '/?embed=1#/');
    expect(isEmbedded()).toBe(true);
    history.replaceState(null, '', '/#/dub');
    expect(isEmbedded()).toBe(true);
  });

  it('fica desligado sem ?embed=1', () => {
    history.replaceState(null, '', '/#/');
    expect(isEmbedded()).toBe(false);
  });

  it('lê o texto do card do hash, inteiro', () => {
    const text = 'Olá & #1\nlinha 2';
    expect(embedPrefill('#/clone?text=' + encodeURIComponent(text))).toBe(text);
    expect(embedPrefill('#/clone')).toBeNull();
  });

  it('esconde só o que não é voz', () => {
    for (const route of ['/clone', '/design', '/personas', '/stories', '/audiobook', '/dub', '/batch', '/tools', '/projects', '/settings']) {
      expect(EMBED_HIDDEN).not.toContain(route);
    }
    expect(EMBED_HIDDEN).toContain('/gallery');
    expect(EMBED_HIDDEN).toContain('/integrations');
  });
});
