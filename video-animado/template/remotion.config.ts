import {Config} from '@remotion/cli/config';

Config.setEntryPoint('./src/index.ts');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);

// Alias `@/` → src: os componentes do snapcn (src/components/snap-cn, instalados pelo CLI do shadcn) importam assim.
// O bundler do Remotion ignora os paths do tsconfig, por isso o alias é repetido aqui.
import path from 'path';
Config.overrideWebpackConfig((c) => ({...c, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@': path.join(process.cwd(), 'src')}}}));
