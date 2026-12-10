import React, { useState } from 'react';
import './index.css';

const NAVY = '#0A2342';
const GOLD = '#C9A227';

export default function App() {
  const [view, setView] = useState('accueil');

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#F4F6F9', minHeight: '100vh' }}>
      <div style={{ background: NAVY, color: 'white', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontWeight: 900, fontSize: 20 }}>EPF SUITE <span style={{ fontSize: 10, background: GOLD, color: NAVY, padding: '2px 6px', borderRadius: 10 }}>V11</span></div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setView('accueil')} style={{ background: view === 'accueil' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8 }}>Accueil</button>
          <button onClick={() => setView('fondateurs')} style={{ background: view === 'fondateurs' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8 }}>Fondateurs</button>
        </div>
      </div>

      {view === 'accueil' && (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <h1 style={{ color: NAVY }}>Conseiller - Former - Accompagner</h1>
          <p>Batir ensemble</p>
          <button onClick={() => setView('fondateurs')} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800 }}>Voir les Fondateurs</button>
          <p style={{ marginTop: 20, color: 'green', fontWeight: 800 }}>Si tu vois ce texte, ton site marche !</p>
        </div>
      )}

      {view === 'fondateurs' && (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: 20 }}>
          <h1 style={{ textAlign: 'center', color: NAVY }}>EXPERTISE PRO DIGITAL</h1>
          <p style={{ textAlign: 'center', color: GOLD, fontWeight: 800 }}>Conseiller - Former - Accompagner - Batir ensemble</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14, marginTop: 20 }}>
            <div style={{ background: 'white', padding: 20, borderRadius: 16, textAlign: 'center', borderTop: '4px solid #C9A227' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: NAVY, color: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 900, margin: '0 auto' }}>KF</div>
              <h3>KOUASSI FREJUS</h3><p style={{ color: GOLD, fontWeight: 700 }}>Conseiller Psychologue</p>
            </div>
            <div style={{ background: 'white', padding: 20, borderRadius: 16, textAlign: 'center', borderTop: '4px solid #C9A227' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: NAVY, color: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 900, margin: '0 auto' }}>SK</div>
              <h3>SOUMAHORO KOROTOUMOU</h3><p style={{ color: GOLD, fontWeight: 700 }}>Educateur Specialise</p>
            </div>
            <div style={{ background: 'white', padding: 20, borderRadius: 16, textAlign: 'center', borderTop: '4px solid #C9A227' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: NAVY, color: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 900, margin: '0 auto' }}>KM</div>
              <h3>KONAN MATHURIN</h3><p style={{ color: GOLD, fontWeight: 700 }}>Docteur en Sciences Agronomique</p>
            </div>
            <div style={{ background: 'white', padding: 20, borderRadius: 16, textAlign: 'center', borderTop: '4px solid #C9A227' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: NAVY, color: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 900, margin: '0 auto' }}>KM</div>
              <h3>KOUAKOU MATHIAS</h3><p style={{ color: GOLD, fontWeight: 700 }}>Expert Comptable</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
