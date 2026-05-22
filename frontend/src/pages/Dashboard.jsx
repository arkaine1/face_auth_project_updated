import { useRef, useState } from 'react';
import CameraView from '../components/CameraView';
import { detectDescriptor, drawBox } from '../utils/faceApi';
import { apiSaveFace } from '../utils/api';

export default function Dashboard({ user, onLogout }) {
  const [enrolled, setEnrolled] = useState(false);
  const [msg, setMsg]           = useState(null);
  const [loading, setLoading]   = useState(false);
  const refs = useRef({});
  let ticker;

  const onStream = (video, canvas) => {
    refs.current = { video, canvas };
    ticker = setInterval(() => drawBox(video, canvas), 300);
    refs.current.ticker = ticker;
  };

  const enroll = async () => {
    setMsg(null); setLoading(true);
    clearInterval(refs.current.ticker);
    const desc = await detectDescriptor(refs.current.video);
    if (!desc) {
      setMsg({ type: 'err', text: 'No face detected' });
      setLoading(false); return;
    }
    try {
      await apiSaveFace(user.id, desc);
      setEnrolled(true);
      setMsg({ type: 'ok', text: 'Face enrolled and saved to database!' });
    } catch (e) {
      setMsg({ type: 'err', text: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <span className="badge">✓ Authenticated</span>
      <h2>Welcome, {user.name}</h2>
      <p className="sub">Signed in via Face ID · {user.email}</p>

      <div className="grid">
        {[['Name', user.name], ['Email', user.email], ['User ID', `#${user.id}`], ['Auth', 'Face Recognition']].map(([l, v]) => (
          <div key={l} className="card"><div className="lbl">{l}</div><div className="val">{v}</div></div>
        ))}
      </div>

      {!enrolled ? (
        <div>
          <p style={{ marginBottom: 10, color: '#666', fontSize: 14 }}>Enroll your face for future logins:</p>
          <CameraView onStream={onStream} style={{ marginBottom: 10 }} />
          <button onClick={enroll} disabled={loading}>{loading ? 'Saving…' : 'Enroll face'}</button>
        </div>
      ) : (
        <p className="ok" style={{ padding: '10px 14px', borderRadius: 8 }}>✓ Face descriptor stored in MySQL</p>
      )}

      {msg && <p className={msg.type} style={{ marginTop: 10 }}>{msg.text}</p>}
      <button className="link" style={{ marginTop: 16 }} onClick={onLogout}>Sign out</button>
    </div>
  );
}
