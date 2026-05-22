import { useState } from 'react';
import { apiRegister } from '../utils/api';

export default function Register({ onSwitch, onLogin }) {
  const [form, setForm]   = useState({ name: '', email: '', password: '' });
  const [msg, setMsg]     = useState(null);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async () => {
    setMsg(null); setLoading(true);
    try {
      const data = await apiRegister(form.name, form.email, form.password);

      onLogin({
        id: data.user_id,
        name: form.name,
        email: form.email
      });

      setMsg({ type: 'ok', text: 'Account created!' });
    } catch (e) {
      setMsg({ type: 'err', text: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input placeholder="Full name"        value={form.name}     onChange={set('name')} />
      <input placeholder="Email address"    value={form.email}    onChange={set('email')}    type="email" />
      <input placeholder="Password"         value={form.password} onChange={set('password')} type="password" />
      {msg && <p className={msg.type}>{msg.text}</p>}
      <button onClick={submit} disabled={loading}>{loading ? 'Creating…' : 'Create account'}</button>
      <button className="link" onClick={onSwitch}>Already have an account? Sign in</button>
    </div>
  );
}
