import { describe, expect, it } from 'vitest';
import { useInVideoUrl } from './artify-bridge';

describe('ponte "Usar no vídeo" (artify)', () => {
  it('manda caminho relativo e nome codificados', () => {
    expect(useInVideoUrl('/audio/a b.wav', 'Fala #1')).toBe(
      'artify-voz://usar?src=%2Faudio%2Fa%20b.wav&name=Fala%20%231',
    );
  });

  it('reduz URL absoluta do motor ao caminho', () => {
    expect(useInVideoUrl('http://127.0.0.1:3900/x.wav?t=1', 'n')).toBe(
      'artify-voz://usar?src=' + encodeURIComponent('/x.wav?t=1') + '&name=n',
    );
  });
});
