import React, { useState } from 'react';
import './index.css';

const NAVY = '#0A2342';
const GOLD = '#C9A227';
const GOLD2 = '#E6C65A';

const formations = [
  { id: 'F1', domaine: 'Conseil en Management', titre: 'Leadership et Gestion d equipe', seances: 6, duree: '6 seances - 2 semaines', desc: 'Devenir un leader qui motive, decide et fait grandir son equipe.', icon: '👑', niveau: 'Debutant a Avance' },
  { id: 'F2', domaine: 'Conseil en Management', titre: 'Gestion de Projet', seances: 4, duree: '4 seances - 1 semaine', desc: 'Planifier, piloter et livrer un projet sans stress.', icon: '🎯', niveau: 'Tous niveaux' },
  { id: 'F3', domaine: 'Conseil en Management', titre: 'Entrepreneuriat et Creation d entreprise', seances: 6, duree: '6 seances - 2 semaines', desc: 'De l idee au business : business plan, lancement, premiers clients.', icon: '🚀', niveau: 'Porteurs de projet' },
  { id: 'F4', domaine: 'Finance-Comptabilite', titre: 'Gestion Financiere PME', seances: 6, duree: '6 seances - 2 semaines', desc: 'Comprendre tes chiffres, gerer ta tresorerie et faire grandir ta PME.', icon: '💰', niveau: 'Gerants et Comptables' },
  { id: 'F5', domaine: 'Finance-Comptabilite', titre: 'Comptabilite Simplifiee', seances: 4, duree: '4 seances - 1 semaine', desc: 'Les bases de la comptabilite, sans jargon, avec des cas pratiques.', icon: '🧾', niveau: 'Debutant' },
  { id: 'F6', domaine: 'Ingenierie de Formation', titre: 'Techniques d Animation et Formateur', seances: 4, duree: '4 seances - 1 semaine', desc: 'Animer avec impact, capter l attention et faire retenir.', icon: '🎤', niveau: 'Formateurs et Enseignants' },
  { id: 'F7', domaine: 'Ingenierie de Formation', titre: 'Conception de Modules de Formation', seances: 6, duree: '6 seances - 2 semaines', desc: 'Creer un module complet : objectifs, supports, evaluation.', icon: '📚', niveau: 'Formateurs et RH' },
  { id: 'F8', domaine: 'Agro-Pastorale', titre: 'Gestion d Exploitation Agricole', seances: 6, duree: '6 seances - 2 semaines', desc: 'Rentabiliser ton exploitation : planification, couts, commercialisation.', icon: '🌱', niveau: 'Agriculteurs et Cooperatives' },
  { id: 'F9', domaine: 'Agro-Pastorale', titre: 'Elevage Moderne', seances: 4, duree: '4 seances - 1 semaine', desc: 'Techniques modernes d elevage, sante animale, rentabilite.', icon: '🐄', niveau: 'Eleveurs' },
];

const fondateurs = [
  { nom: 'KOUASSI FREJUS', role: 'Conseiller Psychologue', init: 'KF' },
  { nom: 'SOUMAHORO KOROTOUMOU', role: 'Educateur Specialise', init: 'SK' },
  { nom: 'KONAN MATHURIN', role: 'Docteur en Sciences Agronomique', init: 'KM' },
  { nom: 'KOUAKOU MATHIAS', role: 'Expert Comptable', init: 'KM' },
];

export default function App() {
  const [view, setView] = useState('accueil');
  const [filtre, setFiltre] = useState('Toutes');
  const [selected, setSelected] = useState(null);
  const [nom, setNom] = useState('');
  const [tel, setTel] = useState('');
  const [ville, setVille] = useState('Abidjan');
  const [mode, setMode] = useState('Présentiel');
  const [refForm, setRefForm] = useState('');
  const [sent, setSent] = useState(false);

  const card = {
    background: 'white',
    borderRadius: 16,
    padding: 20,
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
  };

  const btnGold = {
    background: GOLD,
    color: NAVY,
    border: 'none',
    padding: '12px 22px',
    borderRadius: 10,
    fontWeight: 800,
    cursor: 'pointer'
  };

  const btnOut = {
    background: 'white',
    color: NAVY,
    border: '2px solid #0A2342',
    padding: '10px 20px',
    borderRadius: 10,
    fontWeight: 700,
    cursor: 'pointer'
  };

  const input = {
    width: '100%',
    padding: 12,
    borderRadius: 10,
    border: '1px solid #ddd',
    marginTop: 6,
    marginBottom: 14,
    boxSizing: 'border-box',
    fontSize: 14
  };

  const nav = (v) => {
    setView(v);
    window.scrollTo(0, 0);
  };

  const formationsFiltrees = formations.filter((f) => {
    if (filtre === 'Toutes') return true;
    return f.domaine === filtre;
  });

  const envoyerFormation = () => {
    if (!nom || !tel || !selected) {
      alert('Mets ton nom + ton telephone');
      return;
    }
    const r = 'FORM-' + Math.floor(1000 + Math.random() * 9000);
    setRefForm(r);
    setSent(true);
  };

  const ouvrirInscription = (f) => {
    setSelected(f);
    setSent(false);
    setNom('');
    setTel('');
    setVille('Abidjan');
    setMode('Présentiel');
    nav('inscription');
  };

  const waLink = 'https://wa.me/2250707971022?text=' + encodeURIComponent('Bonjour EPF SUITE, je veux un devis gratuit.');

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#F4F6F9', minHeight: '100vh' }}>
      <div style={{ background: NAVY, color: 'white', padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => nav('accueil')}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: GOLD, color: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>EPF</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 20 }}>EPF SUITE <span style={{ fontSize: 10, background: GOLD, color: NAVY, padding: '2px 6px', borderRadius: 10 }}>V11.1</span></div>
            <div style={{ fontSize: 10, color: GOLD2 }}>EXPERTISE - PRO FORMA</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button onClick={() => nav('accueil')} style={{ background: view === 'accueil' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Accueil</button>
          <button onClick={() => nav('formations')} style={{ background: view === 'formations' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Formations</button>
          <button onClick={() => nav('fondateurs')} style={{ background: view === 'fondateurs' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Fondateurs</button>
          <a href={waLink} target="_blank" rel="noreferrer" style={{ background: '#25D366', color: 'white', padding: '8px 14px', borderRadius: 8, fontWeight: 800, textDecoration: 'none' }}>WhatsApp</a>
        </div>
      </div>

      {view === 'accueil' && (
        <div>
          <div style={{ background: NAVY, color: 'white', textAlign: 'center', padding: '50px 20px 40px' }}>
            <div style={{ color: GOLD2, fontWeight: 800 }}>100% DIGITAL - FORMATIONS - PAIEMENT MOBILE MONEY</div>
            <h1 style={{ fontSize: 40, margin: '14px 0', lineHeight: 1.2 }}>Conseiller - Former - Accompagner<br />Batir ensemble</h1>
            <p style={{ color: '#D0D8E4', maxWidth: 600, margin: '0 auto' }}>Diagnostic en 48h, Formations en presentiel et en ligne, devis gratuit, suivi en temps reel.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' }}>
              <button onClick={() => nav('formations')} style={btnGold}>Voir les 9 Formations</button>
              <button onClick={() => nav('fondateurs')} style={{ background: 'white', color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer' }}>Voir les Fondateurs</button>
            </div>
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginTop: 28, flexWrap: 'wrap', fontSize: 13 }}>
              <div><b style={{ fontSize: 22, color: GOLD2 }}>48h</b><br />Diagnostic Express</div>
              <div><b style={{ fontSize: 22, color: GOLD2 }}>9</b><br />Modules Formation</div>
              <div><b style={{ fontSize: 22, color: GOLD2 }}>4 villes</b><br />Presentiel</div>
              <div><b style={{ fontSize: 22, color: GOLD2 }}>0 FCFA</b><br />Devis Gratuit</div>
            </div>
          </div>
          <div style={{ padding: '30px 18px', maxWidth: 1100, margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', color: NAVY }}>Comment ca marche ?</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14 }}>
              <div style={card}><div style={{ fontSize: 32 }}>1</div><h3>1. Tu demandes</h3><p style={{ color: '#666', fontSize: 14 }}>Formulaire en 2 minutes. Tu recois ta reference EPF / FORM.</p></div>
              <div style={card}><div style={{ fontSize: 32 }}>2</div><h3>2. On valide en 24h</h3><p style={{ color: '#666', fontSize: 14 }}>Un expert te contacte avec ton devis gratuit.</p></div>
              <div style={card}><div style={{ fontSize: 32 }}>3</div><h3>3. Tu te formes</h3><p style={{ color: '#666', fontSize: 14 }}>Presentiel ou En ligne. 4 a 6 seances. Attestation.</p></div>
              <div style={card}><div style={{ fontSize: 32 }}>4</div><h3>4. Tu suis ton dossier</h3><p style={{ color: '#666', fontSize: 14 }}>Tape ta reference, vois ton avancement.</p></div>
            </div>
          </div>
        </div>
      )}

      {view === 'formations' && (
        <div>
          <div style={{ background: NAVY, color: 'white', textAlign: 'center', padding: '45px 20px 35px' }}>
            <div style={{ color: GOLD2, fontWeight: 800 }}>CABINET DE FORMATION - EPF SUITE</div>
            <h1 style={{ fontSize: 36, margin: '12px 0' }}>Renforcement de Capacites</h1>
            <p style={{ color: '#D0D8E4', maxWidth: 650, margin: '0 auto', fontSize: 15 }}>9 modules pratiques. De 4 seances minimum a 6 seances. En presentiel dans 4 villes, ou en ligne en consultation. Attestation a la fin.</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 18, flexWrap: 'wrap' }}>
              <span style={{ background: GOLD, color: NAVY, padding: '6px 12px', borderRadius: 20, fontWeight: 800, fontSize: 13 }}>Presentiel : Abidjan - Yamoussoukro - Bouake - Korhogo</span>
              <span style={{ background: 'white', color: NAVY, padding: '6px 12px', borderRadius: 20, fontWeight: 800, fontSize: 13 }}>En ligne : Modules en consultation - Visio bientot</span>
            </div>
          </div>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: 18 }}>
            <div style={card}>
              <label style={{ fontWeight: 700, fontSize: 13, color: NAVY }}>Filtrer par domaine :</label>
              <select style={input} value={filtre} onChange={(e) => setFiltre(e.target.value)}>
                <option>Toutes</option>
                <option>Conseil en Management</option>
                <option>Finance-Comptabilite</option>
                <option>Ingenierie de Formation</option>
                <option>Agro-Pastorale</option>
              </select>
              <p style={{ fontSize: 12, color: '#666', margin: 0 }}>Prix non affiche : chaque formation fait l objet d un devis gratuit selon le mode, la ville et le nombre de participants.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14, marginTop: 14 }}>
              {formationsFiltrees.map((f) => (
                <div key={f.id} style={{ background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', borderTop: '4px solid #C9A227' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 28 }}>{f.icon}</span>
                    <span style={{ background: NAVY, color: GOLD2, padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 800 }}>{f.seances} SEANCES</span>
                  </div>
                  <div style={{ fontSize: 11, color: GOLD, fontWeight: 800, marginTop: 8 }}>{f.domaine.toUpperCase()}</div>
                  <h3 style={{ margin: '6px 0', color: NAVY }}>{f.titre}</h3>
                  <p style={{ fontSize: 14, color: '#666' }}>{f.desc}</p>
                  <p style={{ fontSize: 13 }}><b>{f.duree}</b><br />{f.niveau}<br />Presentiel : Abidjan - Yamoussoukro - Bouake - Korhogo<br />En ligne : Consultation</p>
                  <button onClick={() => ouvrirInscription(f)} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', width: '100%' }}>S inscrire</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === 'inscription' && (
        <div style={{ maxWidth: 620, margin: '0 auto', padding: 18 }}>
          <button onClick={() => nav('formations')} style={{ background: 'transparent', border: 'none', color: NAVY, fontWeight: 800, cursor: 'pointer' }}>Retour aux formations</button>
          {!selected && (
            <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 12, textAlign: 'center' }}>
              <p>Choisis d abord une formation.</p>
              <button onClick={() => nav('formations')} style={btnGold}>Voir les formations</button>
            </div>
          )}
          {selected && !sent && (
            <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 12 }}>
              <div style={{ fontSize: 32 }}>{selected.icon}</div>
              <div style={{ fontSize: 11, color: GOLD, fontWeight: 800 }}>{selected.domaine.toUpperCase()}</div>
              <h2 style={{ color: NAVY, margin: '6px 0' }}>{selected.titre}</h2>
              <p style={{ fontSize: 14, color: '#666' }}>{selected.desc}<br /><b>{selected.duree} - {selected.seances} seances - {selected.niveau}</b></p>
              <div style={{ background: '#F4F6F9', padding: 12, borderRadius: 12, fontSize: 13, marginBottom: 12 }}>
                <b>Presentiel :</b> Abidjan - Yamoussoukro - Bouake - Korhogo<br />
                <b>En ligne :</b> Modules en consultation pour le moment, visio bientot.<br />
                <b>Tarif :</b> Sur devis gratuit - selon mode, ville et nombre de participants.
              </div>
              <label style={{ fontWeight: 700, fontSize: 13, color: NAVY }}>Ton nom complet</label>
              <input style={input} value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Ex: Kouassi Frejus" />
              <label style={{ fontWeight: 700, fontSize: 13, color: NAVY }}>Telephone / WhatsApp</label>
              <input style={input} value={tel} onChange={(e) => setTel(e.target.value)} placeholder="07 07 97 97 10 22" />
              <label style={{ fontWeight: 700, fontSize: 13, color: NAVY }}>Mode de formation</label>
              <select style={input} value={mode} onChange={(e) => setMode(e.target.value)}>
                <option>Présentiel</option>
                <option>En ligne - Consultation de modules</option>
                <option>En ligne - Visio (bientot)</option>
              </select>
              <label style={{ fontWeight: 700, fontSize: 13, color: NAVY }}>Ville (si Presentiel)</label>
              <select style={input} value={ville} onChange={(e) => setVille(e.target.value)}>
                <option>Abidjan</option>
                <option>Yamoussoukro</option>
                <option>Bouake</option>
                <option>Korhogo</option>
                <option>Autre ville</option>
              </select>
              <button onClick={envoyerFormation} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', width: '100%' }}>S inscrire a cette formation</button>
            </div>
          )}
          {selected && sent && (
            <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 12, textAlign: 'center' }}>
              <div style={{ fontSize: 52 }}>OK</div>
              <h2>Inscription envoyee !</h2>
              <p>Formation : <b>{selected.titre}</b><br />Mode : {mode} - Ville : {ville}<br />Reference : <b style={{ color: GOLD }}>{refForm}</b></p>
              <p style={{ fontSize: 13, color: '#666' }}>On te recontacte sous 24h avec ton devis gratuit et les dates.</p>
              <button onClick={() => nav('formations')} style={btnOut}>Voir les autres formations</button>
            </div>
          )}
        </div>
      )}

      {view === 'fondateurs' && (
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: 18 }}>
          <h1 style={{ textAlign: 'center', color: NAVY }}>EXPERTISE PRO DIGITAL</h1>
          <p style={{ textAlign: 'center', color: GOLD, fontWeight: 800 }}>Conseiller - Former - Accompagner - Batir ensemble</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14, marginTop: 20 }}>
            {fondateurs.map((f) => (
              <div key={f.nom} style={{ background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', textAlign: 'center', borderTop: '4px solid #C9A227' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: NAVY, color: GOLD2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 900, margin: '0 auto' }}>{f.init}</div>
                <h3 style={{ color: NAVY, fontSize: 15 }}>{f.nom}</h3>
                <p style={{ color: GOLD, fontWeight: 700, fontSize: 13 }}>{f.role}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <a href={waLink} target="_blank" rel="noreferrer" style={{ position: 'fixed', bottom: 18, right: 18, width: 58, height: 58, borderRadius: '50%', background: '#25D366', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, textDecoration: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', zIndex: 99 }}>W</a>
    </div>
  );
}
