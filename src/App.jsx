import React, { useState, useEffect } from 'react';
import './index.css';

const NAVY = '#0A2342';
const GOLD = '#C9A227';
const GOLD2 = '#E6C65A';

const offres = [
  { nom: 'Diagnostic Express 48h', desc: 'Analyse rapide et plan d action en 48h', prix: 'A partir de 150 000 FCFA', montant: 150000, icon: '⚡' },
  { nom: 'Pack RH', desc: 'Recrutement, GRH, Accompagnement RH', prix: 'Sur devis', montant: 0, icon: '👥' },
  { nom: 'Etude de cas', desc: 'Analyse sectorielle et recommandations', prix: 'Sur devis', montant: 0, icon: '📋' },
  { nom: 'Audit Flash', desc: 'Audit cible conformite et optimisation', prix: 'A partir de 250 000 FCFA', montant: 250000, icon: '🛡️' },
];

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

const STATUTS = ['En attente', 'Validée', 'En cours', 'Terminée'];

function fmt(n) {
  return new Intl.NumberFormat('fr-FR').format(n) + ' FCFA';
}

export default function App() {
  const [view, setView] = useState('accueil');
  const [filtre, setFiltre] = useState('Toutes');

  // Formations
  const [selected, setSelected] = useState(null);
  const [fNom, setFNom] = useState('');
  const [fTel, setFTel] = useState('');
  const [fVille, setFVille] = useState('Abidjan');
  const [fMode, setFMode] = useState('Présentiel');
  const [fRef, setFRef] = useState('');
  const [fSent, setFSent] = useState(false);
  const [inscriptions, setInscriptions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('epf_formations') || '[]'); } catch (e) { return []; }
  });

  // Demande de devis
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ domaine: '', entreprise: '', secteur: '', ville: '', demandeur: '', offre: 'Diagnostic Express 48h', tel: '', whatsapp: '', email: '', besoin: '', resultat: '', delai: '' });
  const [sent, setSent] = useState(false);
  const [ref, setRef] = useState('');
  const [demandes, setDemandes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('epf_demandes') || '[]'); } catch (e) { return []; }
  });

  // Suivi
  const [suiviRef, setSuiviRef] = useState('');
  const [suiviResult, setSuiviResult] = useState(null);
  const [suiviMsg, setSuiviMsg] = useState('');

  useEffect(() => { localStorage.setItem('epf_demandes', JSON.stringify(demandes)); }, [demandes]);
  useEffect(() => { localStorage.setItem('epf_formations', JSON.stringify(inscriptions)); }, [inscriptions]);

  const card = { background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' };
  const btnGold = { background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer' };
  const btnOut = { background: 'white', color: NAVY, border: '2px solid #0A2342', padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' };
  const input = { width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginTop: 6, marginBottom: 14, boxSizing: 'border-box', fontSize: 14 };
  const label = { fontWeight: 700, fontSize: 13, color: NAVY };

  const nav = (v) => { setView(v); window.scrollTo(0, 0); };
  const set = (k, v) => setForm({ ...form, [k]: v });

  const montantOffre = (nomOffre) => {
    const o = offres.find((x) => x.nom === nomOffre);
    return o ? o.montant : 0;
  };

  const envoyerDemande = () => {
    const r = 'EPF-' + Math.floor(1000 + Math.random() * 9000);
    setRef(r);
    const nouvelle = { ...form, ref: r, date: new Date().toLocaleDateString('fr-FR'), statut: 'En attente', montant: montantOffre(form.offre), paye: false, moyen: '' };
    setDemandes([nouvelle, ...demandes]);
    setSent(true);
  };

  const envoyerFormation = () => {
    if (!fNom || !fTel || !selected) { alert('Mets ton nom + ton telephone'); return; }
    const r = 'FORM-' + Math.floor(1000 + Math.random() * 9000);
    const nouvelle = { nom: fNom, tel: fTel, ville: fVille, mode: fMode, formation: selected.titre, domaine: selected.domaine, seances: selected.seances, ref: r, date: new Date().toLocaleDateString('fr-FR'), statut: 'En attente' };
    setInscriptions([nouvelle, ...inscriptions]);
    setFRef(r);
    setFSent(true);
  };

  const ouvrirInscription = (f) => {
    setSelected(f);
    setFSent(false);
    setFNom('');
    setFTel('');
    setFVille('Abidjan');
    setFMode('Présentiel');
    nav('inscription');
  };

  const chercherSuivi = () => {
    const q = suiviRef.trim().toUpperCase();
    const found = demandes.find((d) => d.ref.toUpperCase() === q) || inscriptions.find((d) => d.ref.toUpperCase() === q);
    if (!found) {
      setSuiviResult(null);
      setSuiviMsg('Aucun dossier trouve avec ' + q + '. Verifie ta reference (EPF-XXXX ou FORM-XXXX).');
    } else {
      setSuiviResult(found);
      setSuiviMsg('');
    }
  };

  const progress = (s) => {
    if (s === 'En attente') return 15;
    if (s === 'Validée') return 45;
    if (s === 'En cours') return 75;
    if (s === 'Terminée') return 100;
    return 15;
  };

  const formationsFiltrees = formations.filter((f) => {
    if (filtre === 'Toutes') return true;
    return f.domaine === filtre;
  });

  const waGeneral = 'https://wa.me/2250707971022?text=' + encodeURIComponent('Bonjour EPF SUITE, je veux un devis gratuit.');
  const waPourDossier = (d) => {
    let txt = 'Bonjour EPF SUITE, demande ' + (d ? d.ref : ref) + ' | ' + (d ? d.entreprise : form.entreprise) + ' | ' + (d ? d.offre : form.offre) + ' | ' + (d ? d.demandeur : form.demandeur) + ' - ' + (d ? d.tel : form.tel) + ' | ' + (d ? d.besoin : form.besoin);
    return 'https://wa.me/2250707971022?text=' + encodeURIComponent(txt);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#F4F6F9', minHeight: '100vh' }}>
      <div style={{ background: NAVY, color: 'white', padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => nav('accueil')}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: GOLD, color: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>EPF</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 20 }}>EPF SUITE <span style={{ fontSize: 10, background: GOLD, color: NAVY, padding: '2px 6px', borderRadius: 10 }}>V11.2</span></div>
            <div style={{ fontSize: 10, color: GOLD2 }}>EXPERTISE - PRO FORMA</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button onClick={() => nav('accueil')} style={{ background: view === 'accueil' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Accueil</button>
          <button onClick={() => nav('formations')} style={{ background: view === 'formations' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Formations</button>
          <button onClick={() => nav('suivi')} style={{ background: view === 'suivi' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Suivre mon dossier</button>
          <button onClick={() => nav('fondateurs')} style={{ background: view === 'fondateurs' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Fondateurs</button>
          <button onClick={() => { nav('demande'); setStep(1); setSent(false); }} style={btnGold}>Demander un Devis Gratuit</button>
        </div>
      </div>

      {view === 'accueil' && (
        <div>
          <div style={{ background: NAVY, color: 'white', textAlign: 'center', padding: '50px 20px 40px' }}>
            <div style={{ color: GOLD2, fontWeight: 800 }}>100% DIGITAL - FORMATIONS - PAIEMENT MOBILE MONEY</div>
            <h1 style={{ fontSize: 40, margin: '14px 0', lineHeight: 1.2 }}>Conseiller - Former - Accompagner<br />Batir ensemble</h1>
            <p style={{ color: '#D0D8E4', maxWidth: 600, margin: '0 auto' }}>Diagnostic en 48h, Formations en presentiel et en ligne, devis gratuit, suivi en temps reel.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' }}>
              <button onClick={() => { nav('demande'); setStep(1); }} style={btnGold}>Demander un Devis Gratuit</button>
              <button onClick={() => nav('formations')} style={{ background: 'white', color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer' }}>Voir les Formations</button>
            </div>
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginTop: 28, flexWrap: 'wrap', fontSize: 13 }}>
              <div><b style={{ fontSize: 22, color: GOLD2 }}>48h</b><br />Diagnostic Express</div>
              <div><b style={{ fontSize: 22, color: GOLD2 }}>9</b><br />Modules Formation</div>
              <div><b style={{ fontSize: 22, color: GOLD2 }}>4 villes</b><br />Presentiel</div>
              <div><b style={{ fontSize: 22, color: GOLD2 }}>0 FCFA</b><br />Devis Gratuit</div>
            </div>
          </div>
          <div style={{ padding: '30px 18px', maxWidth: 1100, margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', color: NAVY }}>Nos Offres</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: 14 }}>
              {offres.map((o) => (
                <div key={o.nom} style={card}>
                  <div style={{ fontSize: 28 }}>{o.icon}</div>
                  <h3 style={{ color: NAVY }}>{o.nom}</h3>
                  <p style={{ color: '#666', fontSize: 14 }}>{o.desc}</p>
                  <b style={{ color: GOLD }}>{o.prix}</b>
                  <br />
                  <button onClick={() => { set('offre', o.nom); nav('demande'); setStep(2); }} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', marginTop: 12, width: '100%' }}>Choisir</button>
                </div>
              ))}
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
          </div>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: 18 }}>
            <div style={card}>
              <label style={label}>Filtrer par domaine :</label>
              <select style={input} value={filtre} onChange={(e) => setFiltre(e.target.value)}>
                <option>Toutes</option>
                <option>Conseil en Management</option>
                <option>Finance-Comptabilite</option>
                <option>Ingenierie de Formation</option>
                <option>Agro-Pastorale</option>
              </select>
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
                  <p style={{ fontSize: 13 }}><b>{f.duree}</b><br />{f.niveau}</p>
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
          {selected && !fSent && (
            <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 12 }}>
              <div style={{ fontSize: 32 }}>{selected.icon}</div>
              <h2 style={{ color: NAVY, margin: '6px 0' }}>{selected.titre}</h2>
              <p style={{ fontSize: 14, color: '#666' }}>{selected.desc}<br /><b>{selected.duree} - {selected.seances} seances</b></p>
              <label style={label}>Ton nom complet</label>
              <input style={input} value={fNom} onChange={(e) => setFNom(e.target.value)} placeholder="Ex: Kouassi Frejus" />
              <label style={label}>Telephone / WhatsApp</label>
              <input style={input} value={fTel} onChange={(e) => setFTel(e.target.value)} placeholder="07 07 97 97 10 22" />
              <label style={label}>Mode de formation</label>
              <select style={input} value={fMode} onChange={(e) => setFMode(e.target.value)}>
                <option>Présentiel</option>
                <option>En ligne - Consultation de modules</option>
                <option>En ligne - Visio (bientot)</option>
              </select>
              <label style={label}>Ville (si Presentiel)</label>
              <select style={input} value={fVille} onChange={(e) => setFVille(e.target.value)}>
                <option>Abidjan</option>
                <option>Yamoussoukro</option>
                <option>Bouake</option>
                <option>Korhogo</option>
                <option>Autre ville</option>
              </select>
              <button onClick={envoyerFormation} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', width: '100%' }}>S inscrire a cette formation</button>
            </div>
          )}
          {selected && fSent && (
            <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 12, textAlign: 'center' }}>
              <div style={{ fontSize: 52 }}>OK</div>
              <h2>Inscription envoyee !</h2>
              <p>Formation : <b>{selected.titre}</b><br />Mode : {fMode} - Ville : {fVille}<br />Reference : <b style={{ color: GOLD }}>{fRef}</b></p>
              <button onClick={() => { setSuiviRef(fRef); nav('suivi'); }} style={btnOut}>Suivre mon inscription</button>
            </div>
          )}
        </div>
      )}

      {view === 'demande' && (
        <div style={{ maxWidth: 620, margin: '0 auto', padding: 18 }}>
          <h2 style={{ color: NAVY, textAlign: 'center' }}>Demande de devis - 3 etapes - Gratuit</h2>
          {!sent && (
            <div style={card}>
              {step === 1 && (
                <div>
                  <h3>Etape 1/3</h3>
                  <label style={label}>Domaine</label>
                  <select style={input} value={form.domaine} onChange={(e) => set('domaine', e.target.value)}>
                    <option value="">Selectionner...</option>
                    <option>Conseil en Management</option>
                    <option>Finance-Comptabilite</option>
                    <option>Ingenierie de Formation</option>
                    <option>Agro-Pastorale</option>
                  </select>
                  <label style={label}>Nom entreprise</label>
                  <input style={input} value={form.entreprise} onChange={(e) => set('entreprise', e.target.value)} />
                  <label style={label}>Secteur</label>
                  <input style={input} value={form.secteur} onChange={(e) => set('secteur', e.target.value)} />
                  <label style={label}>Localisation</label>
                  <input style={input} value={form.ville} onChange={(e) => set('ville', e.target.value)} />
                  <label style={label}>Nom demandeur</label>
                  <input style={input} value={form.demandeur} onChange={(e) => set('demandeur', e.target.value)} />
                  <button onClick={() => setStep(2)} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', width: '100%' }}>Suivant</button>
                </div>
              )}
              {step === 2 && (
                <div>
                  <h3>Etape 2/3</h3>
                  <label style={label}>Offre</label>
                  <select style={input} value={form.offre} onChange={(e) => set('offre', e.target.value)}>
                    {offres.map((o) => (<option key={o.nom}>{o.nom} - {o.prix}</option>))}
                  </select>
                  <label style={label}>Telephone</label>
                  <input style={input} value={form.tel} onChange={(e) => set('tel', e.target.value)} />
                  <label style={label}>WhatsApp</label>
                  <input style={input} value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />
                  <label style={label}>Email</label>
                  <input style={input} value={form.email} onChange={(e) => set('email', e.target.value)} />
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={() => setStep(1)} style={{ background: 'white', color: NAVY, border: '2px solid #0A2342', padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', flex: 1 }}>Retour</button>
                    <button onClick={() => setStep(3)} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', flex: 1 }}>Suivant</button>
                  </div>
                </div>
              )}
              {step === 3 && (
                <div>
                  <h3>Etape 3/3</h3>
                  <label style={label}>Besoin</label>
                  <textarea style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginTop: 6, marginBottom: 14, boxSizing: 'border-box', minHeight: 80 }} value={form.besoin} onChange={(e) => set('besoin', e.target.value)} />
                  <label style={label}>Resultat attendu</label>
                  <input style={input} value={form.resultat} onChange={(e) => set('resultat', e.target.value)} />
                  <label style={label}>Delai</label>
                  <input style={input} value={form.delai} onChange={(e) => set('delai', e.target.value)} />
                  <button onClick={envoyerDemande} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', width: '100%' }}>Envoyer ma demande</button>
                </div>
              )}
            </div>
          )}
          {sent && (
            <div style={{ background: 'white', borderRadius: 16, padding: 20, textAlign: 'center' }}>
              <div style={{ fontSize: 52 }}>OK</div>
              <h2>Demande envoyee !</h2>
              <p>Reference : <b style={{ color: GOLD }}>{ref}</b><br />Montant estime : <b>{fmt(montantOffre(form.offre))}</b></p>
              <a href={waPourDossier(null)} target="_blank" rel="noreferrer" style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, textDecoration: 'none', display: 'inline-block' }}>Envoyer sur WhatsApp</a>
              <br />
              <button onClick={() => { setSuiviRef(ref); nav('suivi'); }} style={{ background: 'white', color: NAVY, border: '2px solid #0A2342', padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', marginTop: 10 }}>Suivre mon dossier</button>
            </div>
          )}
        </div>
      )}

      {view === 'suivi' && (
        <div style={{ maxWidth: 620, margin: '0 auto', padding: 18 }}>
          <h1 style={{ color: NAVY, textAlign: 'center' }}>Suivre mon dossier</h1>
          <p style={{ textAlign: 'center', color: '#666', fontSize: 14 }}>Entre ta reference (EPF-XXXX ou FORM-XXXX)</p>
          <div style={card}>
            <label style={label}>Ta reference EPF / FORM</label>
            <input style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginTop: 6, marginBottom: 14, boxSizing: 'border-box', textTransform: 'uppercase' }} value={suiviRef} onChange={(e) => setSuiviRef(e.target.value)} placeholder="EPF-XXXX ou FORM-XXXX" />
            <button onClick={chercherSuivi} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', width: '100%' }}>Voir mon dossier</button>
            {suiviMsg && (<p style={{ color: 'red', fontSize: 13, marginTop: 10 }}>{suiviMsg}</p>)}
          </div>
          {suiviResult && (
            <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <b>Dossier {suiviResult.ref}</b>
                <span style={{ background: GOLD, padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 800 }}>{suiviResult.statut}</span>
              </div>
              <p style={{ fontSize: 14, color: '#666' }}>{suiviResult.entreprise || suiviResult.formation || ''} - {suiviResult.offre || suiviResult.domaine || ''}<br />Date : {suiviResult.date} | Ville : {suiviResult.ville} | Mode : {suiviResult.mode || '-'}</p>
              {suiviResult.montant ? (
                <div style={{ background: '#eee', padding: 12, borderRadius: 12, margin: '10px 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span>Montant : <b>{fmt(suiviResult.montant || 0)}</b></span>
                    <span>{suiviResult.paye ? 'PAYE' : 'NON PAYE'}</span>
                  </div>
                </div>
              ) : (
                <p style={{ fontSize: 13, color: '#666' }}>Formation : {suiviResult.formation} - {suiviResult.seances} seances - {suiviResult.mode} - {suiviResult.ville}</p>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 700, color: NAVY }}>
                {STATUTS.map((s) => (<span key={s} style={{ opacity: STATUTS.indexOf(s) <= STATUTS.indexOf(suiviResult.statut) ? 1 : 0.35 }}>{s}</span>))}
              </div>
              <div style={{ background: '#eee', height: 14, borderRadius: 10, marginTop: 8 }}>
                <div style={{ width: progress(suiviResult.statut) + '%', background: GOLD, height: 14, borderRadius: 10 }}></div>
              </div>
              <p style={{ textAlign: 'center', fontWeight: 900, fontSize: 22, color: NAVY, margin: '10px 0' }}>{progress(suiviResult.statut)}% d avancement</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <a href={waPourDossier(suiviResult)} target="_blank" rel="noreferrer" style={{ background: 'white', color: NAVY, border: '2px solid #0A2342', padding: '10px 20px', borderRadius: 10, fontWeight: 700, textAlign: 'center', textDecoration: 'none', flex: 1 }}>Contacter EPF</a>
              </div>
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

      <a href={waGeneral} target="_blank" rel="noreferrer" style={{ position: 'fixed', bottom: 18, right: 18, width: 58, height: 58, borderRadius: '50%', background: '#25D366', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, textDecoration: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', zIndex: 99 }}>W</a>
    </div>
  );
}
