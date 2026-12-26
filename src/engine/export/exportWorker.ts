/// <reference lib="webworker" />
export interface ExportJob {
  width: number;
  height: number;
  fps: number;
  bitrate: number;
  codec: string;
}

self.onmessage = async (event: MessageEvent<{ type: 'CHECK_SUPPORT' | 'START'; job?: ExportJob }>) => {
  if (event.data.type === 'CHECK_SUPPORT') {
    const supported = typeof VideoEncoder !== 'undefined';
    self.postMessage({ type: 'SUPPORT_STATUS', webcodecs: supported });
    return;
  }

  if (event.data.type === 'START' && event.data.job) {
    const { width, height, fps, bitrate, codec } = event.data.job;
    if (typeof VideoEncoder === 'undefined') {
      self.postMessage({ type: 'ERROR', message: 'WebCodecs não disponível neste navegador. Use fallback MediaRecorder.' });
      return;
    }
    const config: VideoEncoderConfig = {
      codec: codec === 'h265' ? 'hev1.1.6.L93.B0' : 'avc1.640028',
      width,
      height,
      bitrate,
      framerate: fps,
    };
    const check = await VideoEncoder.isConfigSupported(config);
    self.postMessage({ type: 'CONFIG_READY', supported: check.supported, config: check.config });
  }
};
