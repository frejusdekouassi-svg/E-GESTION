import React, { useState } from 'react';
import './index.css';

const NAVY = '#0A2342';
const NAVY2 = '#102A4C';
const GOLD = '#C9A227';
const GOLD2 = '#E6C65A';
const LIGHT = '#F4F6F9';

const offres = [
  { nom: 'Diagnostic Express 48h', desc: 'Analyse rapide et plan d’action opérationnel', prix: 'À partir de 150 000 FCFA', icon: '⚡' },
  { nom: 'Pack RH', desc: 'Recrutement, GRH, Accompagnement Ressources Humaines', prix: 'Sur devis', icon: '👥' },
  { nom: 'Étude de cas', desc: 'Analyse sectorielle et recommandations', prix: 'Sur devis', icon: '📋' },
  { nom: 'Audit Flash', desc: 'Audit ciblé conformité & optimisation', prix: 'À partir de 250 000 FCFA', icon: '🛡️' },
];

const domaines = [
  { t: 'Conseil en Management', d: 'Stratégie, organisation, pilotage de performance' },
  { t: 'Finance-Comptabilité', d: 'Gestion financière, comptabilité, contrôle de gestion' },
  { t: 'Ingénierie de Formation', d: 'Parcours, modules, renforcement de capacités' },
  { t: 'Agro-Pastorale', d: 'Projets agricoles, élevage, conseil technique' },
];

const fondateurs = [
  { nom: 'KOUASSI FREJUS', role: 'Conseiller Psychologue', init: 'KF' },
  { nom: 'Mme SOUMAHORO KOROTOUMOU', role: 'Éducateur Spécialisé', init: 'SK' },
  { nom: 'KONAN MATHURIN', role: 'Docteur en Sciences Agronomique et Génie Rural', init: 'KM' },
  { nom: 'KOUAKOU MATHIAS', role: 'Expert Comptable', init: 'KM2' },
];

export default function App() {
  const [view, setView] = useState('accueil');
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ domaine: '', entreprise: '', secteur: '', ville: '', demandeur: '', offre: 'Diagnostic Express 48h', tel: '', whatsapp: '', email: '', besoin: '', resultat: '', delai: '' });
  const [sent, setSent] = useState(false);
  const [tabClient, setTabClient] = useState('suivi');

  const set = (k, v) => setForm({ ...form, [k]: v });
  const ref = 'EPF-' + Math.floor(1000 + Math.random() * 9000);

  const btnGold = { background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer' };
  const btnOut = { background: 'white', color: NAVY, border: `2px solid ${NAVY}`, padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' };
  const card = { background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' };
  const input = { width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginTop: 6, marginBottom: 14, boxSizing: 'border-box', fontSize: 14 };
  const label = { fontWeight: 700, fontSize: 13, color: NAVY };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', background: LIGHT, minHeight: '100vh', color: '#111' }}>
      {/* HEADER */}
      <div style={{ background: NAVY, color: 'white', padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => setView('accueil')}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: GOLD, color: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 18 }}>EPF</div>
          <div><div style={{ fontWeight: 900, fontSize: 20, letterSpacing: 1 }}>EPF SUITE</div><div style={{ fontSize: 10, color: GOLD2, letterSpacing: 2 }}>EXPERTISE • PRO FORMA</div></div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button onClick={() => setView('accueil')} style={{ background: view === 'accueil' ? GOLD : 'transparent', color: view === 'accueil' ? NAVY : 'white', border: 'none', padding: '8px 14px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Accueil</button>
          <button onClick={() => setView('dashboard')} style={{ background: view === 'dashboard' ? GOLD : 'transparent', color: view === 'dashboard' ? NAVY : 'white', border: 'none', padding: '8px 14px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Tableau de bord</button>
          <button onClick={() => setView('client')} style={{ background: view === 'client' ? GOLD : 'transparent', color: view === 'client' ? NAVY : 'white', border: 'none', padding: '8px 14px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Espace Client</button>
          <button onClick={() => setView('fondateurs')} style={{ background: view === 'fondateurs' ? GOLD : 'transparent', color: view === 'fondateurs' ? NAVY : 'white', border: 'none', padding: '8px 14px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Fondateurs</button>
          <button onClick={() => { setView('demande'); setStep(1); setSent(false); }} style={btnGold}>Demander un Devis Gratuit</button>
        </div>
      </div>

      {view === 'accueil' && (
        <div>
          <div style={{ background: 'white', textAlign: 'center', padding: '50px 20px 30px' }}>
            <div style={{ color: GOLD, fontWeight: 800, letterSpacing: 3, fontSize: 12 }}>EXPERTISE • PRO FORMA</div>
            <h1 style={{ fontSize: 42, lineHeight: 1.1, color: NAVY, margin: '14px 0' }}>Conseiller • Former • Accompagner<br />Bâtir ensemble</h1>
            <p style={{ color: '#555', maxWidth: 600, margin: '0 auto', fontSize: 16 }}>Plateforme digitale intégrée de gestion des demandes, devis, missions et facturation.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 22, flexWrap: 'wrap' }}>
              <button onClick={() => { setView('demande'); setStep(1); }} style={btnGold}>Demander un Devis Gratuit →</button>
              <button onClick={() => setView('dashboard')} style={btnOut}>Découvrir nos offres</button>
            </div>
            <div style={{ background: GOLD, color: NAVY, display: 'inline-block', marginTop: 22, padding: '12px 20px', borderRadius: 10, fontWeight: 800 }}>🎁 Offre de Lancement — 3 premiers clients • -20% à -30% <span style={{ background: NAVY, color: 'white', padding: '4px 10px', borderRadius: 6, marginLeft: 8, fontSize: 12 }}>Réserver →</span></div>
          </div>

          <div style={{ padding: '30px 18px', maxWidth: 1100, margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', color: NAVY, fontSize: 28 }}>Nos Domaines d'Expertise</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: 14, marginTop: 16 }}>
              {domaines.map(d => <div key={d.t} style={card}><div style={{ fontSize: 28 }}>💼</div><h3 style={{ color: NAVY, margin: '10px 0 6px' }}>{d.t}</h3><p style={{ color: '#666', fontSize: 14, margin: 0 }}>{d.d}</p></div>)}
            </div>
            <h2 style={{ textAlign: 'center', color: NAVY, fontSize: 28, marginTop: 36 }}>Nos Offres</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: 14, marginTop: 16 }}>
              {offres.map(o => <div key={o.nom} style={card}><div style={{ fontSize: 28 }}>{o.icon}</div><h3 style={{ color: NAVY }}>{o.nom}</h3><p style={{ color: '#666', fontSize: 14 }}>{o.desc}</p><b style={{ color: GOLD }}>{o.prix}</b><br /><button onClick={() => { setForm({ ...form, offre: o.nom }); setView('demande'); setStep(2); }} style={{ ...btnGold, marginTop: 12, width: '100%' }}>Choisir cette offre</button></div>)}
            </div>
          </div>

          <div style={{ background: NAVY, color: 'white', padding: '28px 18px', textAlign: 'center' }}>
            <h2 style={{ color: GOLD2, margin: 0 }}>EXPERTISE PRO DIGITAL</h2>
            <p>Conseiller • Former • Accompagner • Bâtir ensemble</p>
            <p style={{ fontSize: 14, opacity: 0.9 }}>📍 Abidjan, Côte d'Ivoire &nbsp;|&nbsp; ✉️ contact@epfsuite.pro &nbsp;|&nbsp; 📞 +225 07 07 97 97 10 22</p>
            <p style={{ fontSize: 12, opacity: 0.6 }}>© 2026 EPF SUITE EXPERTISE PRO FORMA — Tous droits réservés</p>
          </div>
        </div>
      )}

      {view === 'demande' && (
        <div style={{ maxWidth: 620, margin: '0 auto', padding: 18 }}>
          <h2 style={{ color: NAVY, textAlign: 'center' }}>Demande de devis • 3 étapes • Sécurisé</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '18px 0' }}>
            {[1, 2, 3].map(n => <div key={n} style={{ textAlign: 'center', flex: 1 }}><div style={{ width: 38, height: 38, borderRadius: '50%', background: step >= n ? GOLD : '#ddd', color: NAVY, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>{n}</div><div style={{ fontSize: 11, marginTop: 4 }}>{n === 1 ? 'Domaine & Entreprise' : n === 2 ? 'Service & Contact' : 'Besoin & Délai'}</div></div>)}
          </div>
          {!sent ? (
            <div style={card}>
              {step === 1 && <div><h3>Étape 1/3 — Domaine et Entreprise</h3>
                <label style={label}>Domaine d'expertise</label><select style={input} value={form.domaine} onChange={e => set('domaine', e.target.value)}><option value="">Sélectionner...</option>{domaines.map(d => <option key={d.t}>{d.t}</option>)}</select>
                <label style={label}>Nom entreprise</label><input style={input} placeholder="Ex. Entreprise SARL" value={form.entreprise} onChange={e => set('entreprise', e.target.value)} />
                <label style={label}>Secteur</label><input style={input} placeholder="Ex. Industrie, Services, Tech..." value={form.secteur} onChange={e => set('secteur', e.target.value)} />
                <label style={label}>Localisation</label><input style={input} placeholder="Ex. Abidjan, San-Pédro..." value={form.ville} onChange={e => set('ville', e.target.value)} />
                <label style={label}>Nom demandeur</label><input style={input} placeholder="Prénom et Nom" value={form.demandeur} onChange={e => set('demandeur', e.target.value)} />
                <button onClick={() => setStep(2)} style={{ ...btnGold, width: '100%' }}>Suivant →</button></div>}
              {step === 2 && <div><h3>Étape 2/3 — Service et Contact</h3>
                <label style={label}>Offre demandée</label><select style={input} value={form.offre} onChange={e => set('offre', e.target.value)}>{offres.map(o => <option key={o.nom}>{o.nom}</option>)}</select>
                <label style={label}>Téléphone</label><input style={input} placeholder="+225 07 XX XX XX XX" value={form.tel} onChange={e => set('tel', e.target.value)} />
                <label style={label}>WhatsApp</label><input style={input} placeholder="+225 07 XX XX XX XX" value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} />
                <label style={label}>Email</label><input style={input} placeholder="contact@entreprise.com" value={form.email} onChange={e => set('email', e.target.value)} />
                <div style={{ display: 'flex', gap: 10 }}><button onClick={() => setStep(1)} style={{ ...btnOut, flex: 1 }}>← Retour</button><button onClick={() => setStep(3)} style={{ ...btnGold, flex: 1 }}>Suivant →</button></div></div>}
              {step === 3 && <div><h3>Étape 3/3 — Besoin et Délai</h3>
                <label style={label}>Description du besoin</label><textarea style={{ ...input, minHeight: 80 }} placeholder="Décrivez votre contexte, vos objectifs..." value={form.besoin} onChange={e => set('besoin', e.target.value)} />
                <label style={label}>Résultat attendu</label><input style={input} placeholder="Ex. Rapport, recommandations, plan d'action..." value={form.resultat} onChange={e => set('resultat', e.target.value)} />
                <label style={label}>Délai souhaité</label><input style={input} placeholder="Ex. Sous 7 jours, Sous 15 jours..." value={form.delai} onChange={e => set('delai', e.target.value)} />
                <div style={{ background: '#FFF8DC', padding: 12, borderRadius: 10, fontSize: 13, marginBottom: 14 }}>📄 Documents PDF — Vous pourrez les envoyer par WhatsApp après validation.</div>
                <button onClick={() => setSent(true)} style={{ ...btnGold, width: '100%', fontSize: 16 }}>Envoyer ma demande</button>
                <p style={{ textAlign: 'center', fontSize: 12, color: '#888' }}>Référence {ref}</p></div>}
            </div>
          ) : (
            <div style={{ ...card, textAlign: 'center' }}>
              <div style={{ fontSize: 52 }}>✅</div>
              <h2 style={{ color: NAVY }}>Demande envoyée !</h2>
              <p>Merci <b>{form.demandeur || 'cher client'}</b> — {form.entreprise || 'votre entreprise'}</p>
              <p>Offre : <b>{form.offre}</b></p>
              <p style={{ background: LIGHT, padding: 12, borderRadius: 10 }}>Votre référence : <b style={{ color: GOLD }}>{ref}</b><br />Un conseiller vous recontacte sous 24h sur WhatsApp.</p>
              <button onClick={() => setView('client')} style={{ ...btnGold, marginTop: 12 }}>Voir mon Espace Client →</button>
            </div>
          )}
        </div>
      )}

      {view === 'dashboard' && (
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div><h1 style={{ color: NAVY, margin: 0 }}>Tableau de bord</h1><p style={{ color: '#666', margin: '4px 0' }}>Bienvenue, voici l'activité de votre plateforme EPF SUITE</p></div>
            <button onClick={() => { setView('demande'); setStep(1); }} style={btnGold}>✦ Nouveau Devis</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14, marginTop: 18 }}>
            {[{ t: 'Demandes en attente', v: '12', s: '↑ +3 depuis hier' }, { t: 'Dossiers en cours', v: '24', s: '↑ +5 cette semaine' }, { t: 'Devis envoyés', v: '18', s: '↑ +2 depuis hier' }, { t: 'Revenus du mois', v: '8 450 000 FCFA', s: '↑ +12% vs mois dernier' }].map(c => <div key={c.t} style={card}><div style={{ color: '#666', fontSize: 13 }}>{c.t}</div><div style={{ fontSize: 32, fontWeight: 900, color: NAVY }}>{c.v}</div><div style={{ color: '#2e9e5b', fontSize: 12, fontWeight: 700 }}>{c.s}</div></div>)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 14, marginTop: 16 }}>
            <div style={card}><h3 style={{ color: NAVY }}>Dernières demandes</h3>
              {[['#DEM-1042', 'Martin Durand', 'Formation Cybersécurité', '850 000 FCFA', 'Brouillon'], ['#DEM-1041', 'Nexora SAS', 'Audit RGPD', '1 250 000 FCFA', 'À valider'], ['#DEM-1040', 'École Polytech', 'Devis Parcours Data', '2 900 000 FCFA', 'Envoyé'], ['#DEM-1039', 'InnoTech', 'Formation Cloud AWS', '2 050 000 FCFA', 'Accepté']].map(r => <div key={r[0]} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee', fontSize: 13, flexWrap: 'wrap', gap: 6 }}><b>{r[0]}</b><span>{r[1]}</span><span>{r[2]}</span><b>{r[3]}</b><span style={{ background: GOLD, padding: '2px 8px', borderRadius: 12, fontSize: 11 }}>{r[4]}</span></div>)}
            </div>
            <div style={card}><h3 style={{ color: NAVY }}>Évolution des revenus</h3><p style={{ fontSize: 13, color: '#666' }}>Derniers 6 mois</p><div style={{ fontSize: 42, textAlign: 'center' }}>📈</div><p style={{ textAlign: 'center', fontWeight: 800, color: NAVY }}>Moy. mensuelle : 7 200 000 FCFA • Taux de conversion 32%</p><div style={{ background: GOLD, padding: 12, borderRadius: 10, fontWeight: 800, color: NAVY, textAlign: 'center', marginTop: 10 }}>🎁 Offre de lancement — 2/3 bénéficiaires restants</div></div>
          </div>
        </div>
      )}

      {view === 'client' && (
        <div style={{ maxWidth: 620, margin: '0 auto', padding: 18 }}>
          <h1 style={{ color: NAVY, margin: 0 }}>Bonjour Entreprise</h1><p style={{ color: '#666' }}>Votre espace client — suivi de votre dossier</p>
          <div style={card}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><b>📁 Dossier EPF-2026-001</b><span style={{ background: '#FFE9C9', color: '#9a5b00', padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 700 }}>En cours</span></div>
            <p style={{ fontSize: 13, color: '#666' }}>Créé le 12 août 2026 • Service: Étude de conformité</p>
            <div style={{ width: 140, height: 140, borderRadius: '50%', border: `8px solid ${GOLD}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', margin: '10px auto' }}><div style={{ fontSize: 28, fontWeight: 900, color: NAVY }}>65%</div><div style={{ fontSize: 11 }}>Avancement global</div></div>
          </div>
          <div style={{ ...card, marginTop: 14 }}><h3>📅 Chronologie</h3>
            {[['Demande validée', 'Terminé • 12 août', true], ['Diagnostic', 'Terminé • 20 août', true], ['Rapport en préparation', 'En cours • Depuis le 28 août', false], ['Livraison', 'À venir', false]].map(x => <div key={x[0]} style={{ display: 'flex', gap: 12, padding: '8px 0', borderLeft: `3px solid ${x[2] ? '#2e9e5b' : GOLD}`, paddingLeft: 12 }}><b style={{ flex: 1 }}>{x[0]}</b><span style={{ fontSize: 12, color: '#666' }}>{x[1]}</span><span>{x[2] ? '✅' : '🟡'}</span></div>)}
          </div>
          <div style={{ ...card, marginTop: 14 }}><h3>📄 Documents disponibles</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}><span>📕 <b>Devis accepté</b> — PDF • 1,2 Mo</span><span>⬇️</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}><span>📕 <b>Facture acompte</b> — PDF • 980 Ko</span><span>⬇️</span></div>
          </div>
          <div style={{ ...card, marginTop: 14 }}><h3>💰 Paiements</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Total</span><b>850 000 FCFA</b></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2e9e5b' }}><span>Payé</span><b>425 000 FCFA</b></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Reste à payer</span><b>425 000 FCFA</b></div>
            <button style={{ ...btnGold, width: '100%', marginTop: 12 }}>💳 Payer le solde via Wave • Orange Money • MTN MoMo</button>
            <button style={{ ...btnOut, width: '100%', marginTop: 8 }}>💬 Messagerie avec conseiller</button>
          </div>
        </div>
      )}

      {view === 'fondateurs' && (
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: 18 }}>
          <h1 style={{ textAlign: 'center', color: NAVY }}>EXPERTISE PRO DIGITAL</h1>
          <p style={{ textAlign: 'center', color: GOLD, fontWeight: 800 }}>Conseiller • Former • Accompagner • Bâtir ensemble</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14, marginTop: 20 }}>
            {fondateurs.map(f => <div key={f.nom} style={{ ...card, textAlign: 'center', borderTop: `4px solid ${GOLD}` }}><div style={{ width: 80, height: 80, borderRadius: '50%', background: NAVY, color: GOLD2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 900, margin: '0 auto' }}>{f.init}</div><h3 style={{ color: NAVY, fontSize: 15 }}>{f.nom}</h3><p style={{ color: GOLD, fontWeight: 700, fontSize: 13 }}>{f.role}</p></div>)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 14, marginTop: 16 }}>
            {[['🎯', 'PILOTAGE PRO'], ['👥', 'EFFECTIF PRO'], ['🎓', 'FORMATION PRO'], ['💰', 'DÉPENSE PRO']].map(x => <div key={x[1]} style={{ background: NAVY, color: GOLD2, padding: 20, borderRadius: 14, textAlign: 'center', fontWeight: 800 }}><div style={{ fontSize: 32 }}>{x[0]}</div>{x[1]}</div>)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 22 }}><button onClick={() => { setView('demande'); setStep(1); }} style={{ ...btnGold, fontSize: 18, padding: '14px 30px' }}>Essai Gratuit 14 Jours →</button><p style={{ fontWeight: 800, color: NAVY, marginTop: 12 }}>📞 Contact : +225 07 07 97 97 10 22</p></div>
        </div>
      )}
    </div>
  );
}
