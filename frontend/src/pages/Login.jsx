import { useRef, useState } from 'react';
import CameraView from '../components/CameraView';
import { detectDescriptor, drawBox } from '../utils/faceApi';
import { apiLoginFace } from '../utils/api';

export default function Login({ faceReady, onLogin, onSwitch }) {
  const [email, setEmail]     = useState('');
  const [step, setStep]       = useState('email'); // 'email' | 'camera'
  const [msg, setMsg]         = useState(null);
  const [loading, setLoading] = useState(false);
  const refs = useRef({});
  let ticker;

  const startCamera = () => {
    setMsg(null);
    setStep('camera');
  };

  const onStream = (video, canvas) => {
    refs.current = { video, canvas };
    ticker = setInterval(() => drawBox(video, canvas), 300);
    refs.current.ticker = ticker;
  };

  const scan = async () => {
    setMsg(null); setLoading(true);
    clearInterval(refs.current.ticker);
    const desc = await detectDescriptor(refs.current.video);
    if (!desc) {
      setMsg({ type: 'err', text: 'No face detected — look straight at the camera' });
      setLoading(false); return;
    }
    try {
      const data = await apiLoginFace(email, desc);
      onLogin(data.user);
    } catch (e) {
      setMsg({ type: 'err', text: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {step === 'email' ? (
        <>
          <input placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
          <button onClick={startCamera} disabled={!faceReady || !email}>
            {faceReady ? 'Continue →' : 'Loading models…'}
          </button>
        </>
      ) : (
        <>
          <CameraView onStream={onStream} style={{ marginBottom: 12 }} />
          <button onClick={scan} disabled={loading}>{loading ? 'Scanning…' : '📸 Scan face'}</button>
          <button className="link" onClick={() => { clearInterval(refs.current.ticker); setStep('email'); }}>← Back</button>
        </>
      )}
      {msg && <p className={msg.type}>{msg.text}</p>}
      <button className="link" onClick={onSwitch}>No account? Register</button>
    </div>
  );
}
