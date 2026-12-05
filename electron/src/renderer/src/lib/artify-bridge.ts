// artify: "Usar no vídeo" manda o arquivo pronto ao app do artify, que abre artify-voz://usar no
// processo principal (o webview não tem outra saída). `src` vai relativo ao motor.
export function useInVideoUrl(src: string, name: string): string {
  let path = src;
  if (/^https?:\/\//i.test(src)) {
    const u = new URL(src);
    path = u.pathname + u.search;
  }
  return 'artify-voz://usar?src=' + encodeURIComponent(path) + '&name=' + encodeURIComponent(name);
}

/** Mesmo formato do saveExport: (url, nome). Devolve null: nada foi salvo no Mac. */
export async function sendToArtify(url: string, name: string): Promise<null> {
  window.open(useInVideoUrl(url, name));
  return null;
}

/** Formato do Dub que vira áudio/vídeo no projeto (legenda, texto e pacotes não). */
export function usableInVideo(format: string): boolean {
  return format === 'wav' || format === 'mp3' || format === 'mp4';
}
