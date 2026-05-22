import { useEffect, useRef } from 'react';

export default function CameraView({ onStream, style = {} }) {
  const videoRef = useRef();
  const canvasRef = useRef();

  useEffect(() => {
    let stream;
    navigator.mediaDevices
      .getUserMedia({ video: { width: 320, height: 240, facingMode: 'user' } })
      .then((s) => {
        stream = s;
        videoRef.current.srcObject = s;
        videoRef.current.play();
        onStream?.(videoRef.current, canvasRef.current);
      })
      .catch(console.error);
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, []);

  return (
    <div style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', background: '#000', ...style }}>
      <video ref={videoRef} muted playsInline style={{ width: '100%', display: 'block' }} />
      <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
    </div>
  );
}
