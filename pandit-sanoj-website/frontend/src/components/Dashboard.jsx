import { useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';

const ADMIN_PHONE = '8013149084';

export default function Dashboard({ onBack }) {
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.customers();
      setCustomers(data.customers || []);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(c => c.name.toLowerCase().includes(q) || c.phone.includes(q));
  }, [customers, query]);

  const weekCount = useMemo(() => {
    const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
    return customers.filter(c => c.createdAt && new Date(c.createdAt).getTime() > weekAgo).length;
  }, [customers]);

  const topService = useMemo(() => {
    const counts = {};
    customers.forEach(c => { if (c.service) counts[c.service] = (counts[c.service] || 0) + 1; });
    let top = '–', n = 0;
    Object.entries(counts).forEach(([k, v]) => { if (v > n) { n = v; top = k; } });
    return top.length > 18 ? top.slice(0, 16) + '…' : top;
  }, [customers]);

  const fmt = iso => {
    if (!iso) return '–';
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      + ' ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="dash">
      <div className="wrap dash-head">
        <div className="eyebrow">यजमान</div>
        <h2>Customer dashboard</h2>
        <div className="who">Logged in as Pandit Sanoj Pathak ({ADMIN_PHONE})</div>

        <div className="stat-row">
          <div className="stat"><div className="n">{customers.length}</div><div className="l">Total signups</div></div>
          <div className="stat"><div className="n">{weekCount}</div><div className="l">This week</div></div>
          <div className="stat"><div className="n">{topService}</div><div className="l">Most asked service</div></div>
        </div>

        <div className="dash-tools">
          <input type="text" placeholder="Search name or phone…" value={query}
            onChange={e => setQuery(e.target.value)} aria-label="Search customers" />
          <button className="btn ghost" onClick={load}>Refresh</button>
          <button className="btn ghost" onClick={onBack}>Back to site</button>
        </div>

        {error && <div className="msg err" style={{ display: 'block', marginBottom: 16 }}>{error}</div>}

        <div className="tbl-wrap">
          <table>
            <thead>
              <tr><th>Name</th><th>Phone</th><th>Email</th><th>Interested in</th><th>Signed up</th><th></th></tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.phone}>
                  <td>{c.name}{c.phone === ADMIN_PHONE && <span className="dim"> (you)</span>}</td>
                  <td>{c.phone}</td>
                  <td>{c.email || <span className="dim">–</span>}</td>
                  <td>{c.service || '–'}</td>
                  <td className="dim">{fmt(c.createdAt)}</td>
                  <td>
                    {c.phone !== ADMIN_PHONE && (
                      <a className="wa-row" target="_blank" rel="noopener noreferrer"
                        href={`https://wa.me/91${c.phone}?text=${encodeURIComponent(`Namaste ${c.name} ji, Pandit Sanoj Pathak here. You requested a consultation for ${c.service || 'astrology services'} on my website. When would be a good time to talk?`)}`}>
                        WhatsApp
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && filtered.length === 0 && (
            <div className="empty">No signups yet. When customers create accounts, they will appear here.</div>
          )}
          {loading && <div className="empty">Loading…</div>}
        </div>
      </div>
    </div>
  );
}
