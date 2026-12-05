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

describe('Dub: só formatos de áudio/vídeo vão para o vídeo', () => {
  it('aceita wav, mp3 e mp4 e recusa legenda e pacotes', async () => {
    const { usableInVideo } = await import('./artify-bridge');
    for (const f of ['wav', 'mp3', 'mp4']) expect(usableInVideo(f)).toBe(true);
    for (const f of ['srt', 'vtt', 'ass', 'txt', 'stems', 'clips']) expect(usableInVideo(f)).toBe(false);
  });
});
