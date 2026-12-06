/**
 * Legenda palavra a palavra do modo ANIMADO (opcional). Usa o WordCaptions do snapcn (MIT, src/components/snap-cn)
 * com os tempos medidos pelo scripts/align.py (public/words.json), então a palavra acende quando é falada.
 *
 * Só carrega fonte (Montserrat) se o Video.tsx importar este arquivo: o template continua neutro.
 * Uso, como ÚLTIMA camada do Video.tsx:  <Legenda />  ou  <Legenda preset="pop" accentColor={T.accent2} />
 * Presets: hormozi (bloco colorido, o mais legível no 9:16) · beast · pop · boxed · youtube · clean.
 * Em 16:9 ela vai para o terço inferior; em 9:16, acima da interface do feed.
 */
import React from 'react';
import {useVideoConfig} from 'remotion';
import {WordCaptions, type Caption, type WordCaptionsProps} from './components/snap-cn/word-captions';
import WORDS from '../public/words.json';
import {TL} from './lib';
import {T} from './tema';

/** words.json (segundos relativos ao bloco) + timeline.json (início do bloco) → legendas em ms absolutos. */
export const legendasDoRoteiro = (): Caption[] => {
	const W = WORDS as Record<string, [string, number, number][]>;
	const out: Caption[] = [];
	for (const b of TL.blocks) {
		for (const [text, ini, fim] of W[b.id] ?? []) out.push({text, startMs: (b.start + ini) * 1000, endMs: (b.start + fim) * 1000});
	}
	if (!out.length) throw new Error('public/words.json vazio: rodar scripts/align.py antes de usar a <Legenda />');
	return out;
};

export const Legenda: React.FC<Partial<WordCaptionsProps>> = (props) => {
	const {width, height} = useVideoConfig();
	const aspect = height > width ? '9:16' : width === height ? '1:1' : '16:9';
	return (
		<WordCaptions
			captions={legendasDoRoteiro()}
			preset="hormozi"
			aspect={aspect}
			accentCycle={[T.accent, T.accent2, T.highlight]}
			accentColor={T.accent}
			pageBreakMs={300} // padrão do snapcn é 420: juntava o fim de uma frase com o começo da próxima
			{...props}
		/>
	);
};
