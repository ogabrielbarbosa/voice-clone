import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const here = import.meta.dirname;
const read = (p: string) => readFileSync(resolve(here, p), 'utf8');

describe('tema do artify', () => {
  it('marca o HTML servido como a Voz do artify', () => {
    expect(read('../../index.html')).toContain('<meta name="artify-voz" content="1">');
  });

  it('troca as cores escuras pelas do artify', () => {
    const css = read('artify-theme.css');
    const dark = css.slice(css.indexOf('.dark'));
    expect(dark).toContain('--studio-dark-action: #e4ff57');
    expect(dark).toContain('--studio-dark-canvas: #09090b');
    expect(dark).toContain('--studio-dark-sidebar: #0b0b0d');
    expect(dark).toContain('--primary-foreground: #0b0d02');
  });

  it('entra depois do tema base', () => {
    const g = read('globals.css');
    const base = g.indexOf("@import './t3-theme.css'");
    const artify = g.indexOf("@import './artify-theme.css'");
    expect(base).toBeGreaterThan(-1);
    expect(artify).toBeGreaterThan(base);
  });
});
