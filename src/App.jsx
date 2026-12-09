import React from 'react';
import './index.css';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: 'white', fontFamily: 'sans-serif', textAlign: 'center', padding: 20 }}>
      <div>
        <h1 style={{ fontSize: 48, marginBottom: 10 }}>E-GESTION 🎉</h1>
        <p style={{ fontSize: 20, opacity: 0.8 }}>Ton site est ENFIN en ligne !</p>
        <p style={{ marginTop: 20, background: '#22c55e', display: 'inline-block', padding: '10px 20px', borderRadius: 10, fontWeight: 'bold' }}>✅ Déploiement réussi</p>
      </div>
    </div>
  );
}
