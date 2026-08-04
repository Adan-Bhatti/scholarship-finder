import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('png');
Config.setCodec('h264');
Config.setCrf(16);
Config.setPixelFormat('yuv420p');
Config.setOverwriteOutput(true);
// Font loading holds a delayRender handle; the 30s default is tight when a
// render worker page is recreated mid-render.
Config.setDelayRenderTimeoutInMilliseconds(120000);
// Flat colour and fine grain: keep the encoder from smearing the texture.
Config.setEntryPoint('src/index.ts');
