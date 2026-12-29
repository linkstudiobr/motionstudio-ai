import { Config } from '@remotion/cli/config';

// Configurações globais para renderização consistente e otimizada
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(90);
Config.setOverwriteOutput(true);

// No Windows com WebGL/Three.js, o ANGLE oferece maior estabilidade e performance
Config.setChromiumOpenGlRenderer('angle');
Config.setChromiumDisableWebSecurity(true);

