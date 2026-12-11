import React, { useState, useEffect, useRef } from 'react';
import './index.css';
import Login from './Login'
import BackOffice from './BackOffice'
import { supabase } from './supabase'
const NAVY = '#0A2342';
const GOLD = '#C9A227';
const GOLD2 = '#E6C65A';
const PASSWORD = 'EPF2026';
const STATUTS = ['En attente', 'Validée', 'En cours', 'Terminée'];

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
  { nom: 'KOUAKOU MATHIAS', role: 'Directeur Général', init: 'KM', photo: '/E-GESTION/mathias.jpg' },
  { nom: 'KOUASSI FREJUS', role: 'Directeur des Opérations', init: 'KF', photo: '/E-GESTION/frejus.png' },
  { nom: 'KONAN MATHURIN', role: 'Directeur du Pôle Agro-Pastorale', init: 'KM', photo: '/E-GESTION/mathurin.jpg' },
  { nom: 'SOUMAHORO KOROTOUMOU', role: 'Directrice du Pôle Développement Humain et Social', init: 'SK', photo: '/E-GESTION/korotoumou.jpg' },
];

function fmt(n) {
  return new Intl.NumberFormat('fr-FR').format(n) + ' FCFA';
}

export default function App() {
  const [page, setPage] = useState('accueil')
  const [user, setUser] = useState(null)

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setPage('accueil')
  }

  if (page === 'login') {
    if (user) return <BackOffice user={user} onLogout={handleLogout} />
    return <Login onLogin={(u) => setUser(u)} />
  }
  const [view, setView] = useState('accueil');
  const [filtre, setFiltre] = useState('Toutes');
  const [lang, setLang] = useState('FR');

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

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ domaine: '', entreprise: '', secteur: '', ville: '', demandeur: '', offre: 'Diagnostic Express 48h', tel: '', whatsapp: '', email: '', besoin: '', resultat: '', delai: '' });
  const [sent, setSent] = useState(false);
  const [ref, setRef] = useState('');
  const [demandes, setDemandes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('epf_demandes') || '[]'); } catch (e) { return []; }
  });

  const [partenaires, setPartenaires] = useState(() => {
    try { return JSON.parse(localStorage.getItem('epf_partenaires') || '[]'); } catch (e) { return []; }
  });
  const [pForm, setPForm] = useState({ nom: '', org: '', type: 'Partenaire institutionnel', email: '', tel: '', message: '' });
  const [pSent, setPSent] = useState(false);
  const [pRef, setPRef] = useState('');

  const [suiviRef, setSuiviRef] = useState('');
  const [suiviResult, setSuiviResult] = useState(null);
  const [suiviMsg, setSuiviMsg] = useState('');

  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('epf_admin') === '1');
  const [pwd, setPwd] = useState('');
  const [pwdError, setPwdError] = useState(false);
  const [search, setSearch] = useState('');
  const [filtreStatut, setFiltreStatut] = useState('Toutes');
  const [showAdd, setShowAdd] = useState(false);
  const [newD, setNewD] = useState({ entreprise: '', demandeur: '', offre: 'Diagnostic Express 48h', tel: '', ville: '', besoin: '', montant: 150000 });
  const [paySel, setPaySel] = useState(null);
  const [payMethod, setPayMethod] = useState('Wave');
  const fileRef = useRef(null);

  useEffect(() => { localStorage.setItem('epf_demandes', JSON.stringify(demandes)); }, [demandes]);
  useEffect(() => { localStorage.setItem('epf_formations', JSON.stringify(inscriptions)); }, [inscriptions]);
  useEffect(() => { localStorage.setItem('epf_partenaires', JSON.stringify(partenaires)); }, [partenaires]);

  const card = { background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' };
  const btnGold = { background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer' };
  const btnOut = { background: 'white', color: NAVY, border: '2px solid #0A2342', padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' };
  const btnSmall = { background: GOLD, color: NAVY, border: 'none', padding: '6px 12px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontSize: 12 };
  const btnDel = { background: '#FFEBEB', color: '#c00', border: 'none', padding: '6px 12px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontSize: 12 };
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

  const envoyerPartenaire = () => {
    if (!pForm.nom || !pForm.org) { alert('Mets ton nom + ton organisation'); return; }
    const r = 'PART-' + Math.floor(1000 + Math.random() * 9000);
    setPartenaires([{ ...pForm, ref: r, date: new Date().toLocaleDateString('fr-FR') }, ...partenaires]);
    setPRef(r);
    setPSent(true);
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

  const avancer = (r) => {
    setDemandes(demandes.map((d) => {
      if (d.ref !== r) return d;
      const i = STATUTS.indexOf(d.statut);
      return { ...d, statut: STATUTS[Math.min(i + 1, 3)] };
    }));
  };

  const supprimerDemande = (r) => { if (window.confirm('Supprimer ?')) setDemandes(demandes.filter((d) => d.ref !== r)); };
  const supprimerPart = (r) => { if (window.confirm('Supprimer ce partenaire ?')) setPartenaires(partenaires.filter((p) => p.ref !== r)); };
  const supprimerForm = (r) => { if (window.confirm('Supprimer cette inscription ?')) setInscriptions(inscriptions.filter((x) => x.ref !== r)); };

  const marquerPaye = (r, moyen) => {
    setDemandes(demandes.map((d) => {
      if (d.ref !== r) return d;
      return { ...d, paye: true, moyen: moyen || 'Wave', statut: d.statut === 'En attente' ? 'Validée' : d.statut };
    }));
    setPaySel(null);
    alert('Paiement enregistre !');
  };

  const telechargerDevis = (d) => {
    const prix = d.montant ? fmt(d.montant) : 'Sur devis';
    const html = '<html><body style="font-family:sans-serif;padding:30px"><h1 style="color:#0A2342">EPF SUITE - DEVIS</h1><p><b>Ref:</b> ' + d.ref + ' | <b>Date:</b> ' + d.date + ' | <b>Statut:</b> ' + d.statut + ' | <b>Paiement:</b> ' + (d.paye ? 'PAYE (' + (d.moyen || '') + ')' : 'EN ATTENTE') + '</p><hr><p><b>Client:</b> ' + d.entreprise + ' (' + d.demandeur + ')<br><b>Tel:</b> ' + d.tel + ' | <b>Ville:</b> ' + d.ville + '</p><p><b>Offre:</b> ' + d.offre + ' - ' + prix + '</p><p><b>Besoin:</b> ' + d.besoin + '</p><hr><p>Abidjan | contact@epfsuite.pro | +225 07 07 97 97 10 22</p><script>window.print()</script></body></html>';
    const w = window.open('', '_blank');
    w.document.write(html);
    w.document.close();
  };

  const telechargerRecu = (d) => {
    const html = '<html><head><title>Recu ' + d.ref + '</title></head><body style="font-family:sans-serif;padding:20px;background:#0A2342;display:flex;justify-content:center"><div style="width:650px;background:#0A2342;color:white;border:3px solid #C9A227;padding:40px"><h1 style="text-align:center;color:#C9A227">EPF SUITE</h1><p style="text-align:center">RECU DE PAIEMENT OFFICIEL</p><h2 style="text-align:center;background:#C9A227;color:#0A2342;padding:12px">RECU N ' + d.ref + '</h2><p style="text-align:center;background:#16a34a;display:inline-block;padding:8px 20px;border-radius:20px">PAIEMENT CONFIRME - ' + (d.moyen || 'Wave') + '</p><p>Entreprise : <b>' + d.entreprise + '</b><br>Demandeur : <b>' + d.demandeur + '</b><br>Offre : <b>' + d.offre + '</b><br>Tel : <b>' + d.tel + '</b><br>Date : <b>' + d.date + '</b></p><h2 style="text-align:center;border:2px dashed #C9A227;padding:15px">MONTANT PAYE : ' + fmt(d.montant || 0) + '</h2><p style="text-align:center;color:#C9A227">Conseiller - Former - Accompagner - Batir ensemble<br>Cote d Ivoire</p></div><script>window.print()</script></body></html>';
    const w = window.open('', '_blank');
    w.document.write(html);
    w.document.close();
  };

  const telechargerDossier = () => {
    const html = '<html><body style="font-family:sans-serif;padding:30px;max-width:800px;margin:auto"><h1 style="color:#0A2342">EPF SUITE - EXPERTISE PRO FORMA</h1><p style="color:#C9A227;font-weight:800">Conseiller - Former - Accompagner - Batir ensemble</p><hr><h2>1. Le Probleme</h2><p>Les PME en Cote d Ivoire manquent d accompagnement structure.</p><h2>2. Notre Solution</h2><p>EPF SUITE: plateforme 100% digitale. Demande en 2 min, devis gratuit, reference EPF, suivi temps reel, PDF, paiement Mobile Money.</p><h2>3. Offres</h2><ul><li>Diagnostic Express 48h - A partir de 150 000 FCFA</li><li>Pack RH - Sur devis</li><li>Etude de cas - Sur devis</li><li>Audit Flash - A partir de 250 000 FCFA</li></ul><h2>4. Formations</h2><p>9 modules, 4 a 6 seances, Presentiel Abidjan / Yamoussoukro / Bouake / Korhogo + En ligne (consultation, visio bientot).</p><h2>5. Vision</h2><p>Devenir la reference du conseil digital + formation en Cote d Ivoire, puis Afrique de l Ouest.</p><hr><p><b>Contact:</b> Abidjan | contact@epfsuite.pro | +225 07 07 97 97 10 22</p><script>window.print()</script></body></html>';
    const w = window.open('', '_blank');
    w.document.write(html);
    w.document.close();
  };

  const login = () => {
    if (pwd === PASSWORD) { setIsAdmin(true); localStorage.setItem('epf_admin', '1'); setPwdError(false); }
    else setPwdError(true);
  };
  const logout = () => { setIsAdmin(false); localStorage.removeItem('epf_admin'); };

  const caTotal = demandes.filter((d) => d.paye).reduce((s, d) => s + (d.montant || 0), 0);
  const caAttente = demandes.filter((d) => !d.paye).reduce((s, d) => s + (d.montant || 0), 0);

  const filtered = demandes.filter((d) => {
    const q = search.toLowerCase();
    const okQ = !q || (d.entreprise + d.demandeur + d.offre + d.ref).toLowerCase().includes(q);
    const okF = filtreStatut === 'Toutes' || d.statut === filtreStatut;
    return okQ && okF;
  });

  const exporterCSV = () => {
    if (!demandes.length) { alert('Aucune demande'); return; }
    const rows = [['Ref', 'Date', 'Entreprise', 'Demandeur', 'Offre', 'Tel', 'Ville', 'Statut', 'Montant', 'Paye', 'Moyen', 'Besoin'], ...demandes.map((d) => [d.ref, d.date, d.entreprise, d.demandeur, d.offre, d.tel, d.ville, d.statut, d.montant || 0, d.paye ? 'OUI' : 'NON', d.moyen || '', d.besoin || ''])];
    const csv = rows.map((r) => r.map((c) => '"' + String(c || '').replace(/"/g, '""') + '"').join(';')).join('\n');
    const b = new Blob(['﻿' + csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = 'EPF-demandes.csv';
    a.click();
  };

  const sauvegarder = () => {
    const b = new Blob([JSON.stringify({ demandes, partenaires, inscriptions }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = 'EPF-sauvegarde-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    alert('Sauvegarde telechargee !');
  };

  const restaurer = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        const dms = Array.isArray(data) ? data : (data.demandes || []);
        const pts = Array.isArray(data) ? [] : (data.partenaires || []);
        const ins = Array.isArray(data) ? [] : (data.inscriptions || data.formations || []);
        if (window.confirm('Restaurer ' + dms.length + ' demandes + ' + pts.length + ' partenaires + ' + ins.length + ' inscriptions ?')) {
          setDemandes(dms); setPartenaires(pts); setInscriptions(ins); alert('Restaure !');
        }
      } catch (err) { alert('Fichier invalide.'); }
    };
    r.readAsText(f);
    e.target.value = '';
  };

  const ajouterManuel = () => {
    if (!newD.entreprise || !newD.demandeur) { alert('Mets Entreprise + Demandeur'); return; }
    const r = 'EPF-' + Math.floor(1000 + Math.random() * 9000);
    setDemandes([{ ...newD, ref: r, date: new Date().toLocaleDateString('fr-FR'), statut: 'En attente', domaine: '', secteur: '', whatsapp: '', email: '', resultat: '', delai: '', paye: false, moyen: '' }, ...demandes]);
    setShowAdd(false);
    setNewD({ entreprise: '', demandeur: '', offre: 'Diagnostic Express 48h', tel: '', ville: '', besoin: '', montant: 150000 });
    alert('Demande ' + r + ' ajoutee !');
  };

  const formationsFiltrees = formations.filter((f) => {
    if (filtre === 'Toutes') return true;
    return f.domaine === filtre;
  });

  const waGeneral = 'https://wa.me/2250707971022?text=' + encodeURIComponent('Bonjour EPF SUITE, je veux un devis gratuit.');
  const waPartenaire = 'https://wa.me/2250707971022?text=' + encodeURIComponent('Bonjour EPF SUITE, je suis interesse par un partenariat.');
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
            <div style={{ fontWeight: 900, fontSize: 20 }}>EPF SUITE <span style={{ fontSize: 10, background: GOLD, color: NAVY, padding: '2px 6px', borderRadius: 10 }}>V11.3</span></div>
            <div style={{ fontSize: 10, color: GOLD2 }}>EXPERTISE - PRO FORMA</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button onClick={() => nav('accueil')} style={{ background: view === 'accueil' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Accueil</button>
          <button onClick={() => nav('formations')} style={{ background: view === 'formations' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Formations</button>
          <button onClick={() => nav('suivi')} style={{ background: view === 'suivi' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Suivre mon dossier</button>
        
          <button onClick={() => nav('partenaires')} style={{ background: view === 'partenaires' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Partenaires</button>
          <button onClick={() => nav('fondateurs')} style={{ background: view === 'fondateurs' ? GOLD : 'transparent', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Fondateurs</button>
          <button onClick={() => { nav('demande'); setStep(1); setSent(false); }} style={btnGold}>Demander un Devis Gratuit</button>
        </div>
      </div>

      {view === 'accueil' && (
      {/* HERO - BASILIQUE */}
<div style={{ position: 'relative', height: 520, overflow: 'hidden', borderRadius: 16, marginBottom: 20 }}>
  <img 
    src="/E-GESTION/basilique.jpg" 
    alt="Basilique Notre-Dame de la Paix, Yamoussoukro"
    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
  />
  <div style={{ position: 'absolute', inset: 0, background: 'rgba(15,42,68,0.60)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 30px' }}>
    <h1 style={{ color: 'white', fontSize: 48, margin: 0, lineHeight: 1.1 }}>E-GESTION</h1>
    <p style={{ color: 'white', fontSize: 22, maxWidth: 600, margin: '15px 0' }}>
      Votre partenaire pour structurer, former et faire grandir votre organisation.
    </p>
    <span style={{ color: GOLD2, fontWeight: 800 }}>
      Yamoussoukro • Bondoukou • Côte d'Ivoire
    </span>
  </div>
</div>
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
          <div style={{ background: NAVY, color: 'white', padding: 28, textAlign: 'center' }}>
            <h2 style={{ color: GOLD2 }}>Pret a batir ensemble ?</h2>
            <button onClick={() => { nav('demande'); setStep(1); }} style={btnGold}>Devis Gratuit</button>
            <p style={{ marginTop: 10 }}>Tu es une institution ou un investisseur ? <button onClick={() => nav('partenaires')} style={{ background: 'transparent', color: GOLD2, border: 'none', fontWeight: 800, cursor: 'pointer', textDecoration: 'underline' }}>Voir la page Partenaires</button></p>
            <p>Abidjan | contact@epfsuite.pro | +225 07 07 97 97 10 22</p>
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
                  {!suiviResult.paye && suiviResult.montant > 0 && (
                    <div style={{ marginTop: 10 }}>
                      <p style={{ fontSize: 12, color: '#666' }}>Payer par Mobile Money au <b>07 07 97 97 10 22</b>, puis envoie ta preuve sur WhatsApp.</p>
                      <a href={waPourDossier(suiviResult)} target="_blank" rel="noreferrer" style={{ background: GOLD, color: NAVY, padding: '12px 22px', borderRadius: 10, fontWeight: 800, display: 'block', textAlign: 'center', textDecoration: 'none' }}>J ai paye, envoyer ma preuve</a>
                    </div>
                  )}
                  {suiviResult.paye && (
                    <button onClick={() => telechargerRecu(suiviResult)} style={{ background: 'white', color: NAVY, border: '2px solid #0A2342', padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', marginTop: 10, width: '100%' }}>Telecharger mon Recu</button>
                  )}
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
            </div>
          )}
        </div>
      )}

      {view === 'partenaires' && (
        <div>
          <div style={{ background: NAVY, color: 'white', textAlign: 'center', padding: '50px 20px 40px' }}>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
              <button onClick={() => setLang('FR')} style={{ background: lang === 'FR' ? GOLD : 'transparent', color: lang === 'FR' ? NAVY : 'white', border: '1px solid white', padding: '6px 14px', borderRadius: 20, fontWeight: 800, cursor: 'pointer' }}>Francais</button>
              <button onClick={() => setLang('EN')} style={{ background: lang === 'EN' ? GOLD : 'transparent', color: lang === 'EN' ? NAVY : 'white', border: '1px solid white', padding: '6px 14px', borderRadius: 20, fontWeight: 800, cursor: 'pointer' }}>English</button>
            </div>
            <div style={{ color: GOLD2, fontWeight: 800, marginTop: 16 }}>{lang === 'FR' ? 'DOSSIER PARTENAIRES ET INVESTISSEURS' : 'PARTNERS AND INVESTORS DOSSIER'}</div>
            <h1 style={{ fontSize: 36, margin: '14px 0' }}>{lang === 'FR' ? 'EPF SUITE : Le conseil digital pour l Afrique qui entreprend' : 'EPF SUITE: Digital consulting for Africa that builds'}</h1>
            <p style={{ color: '#D0D8E4', maxWidth: 650, margin: '0 auto' }}>{lang === 'FR' ? 'Une plateforme deja operationnelle, une equipe pluridisciplinaire, un marche immense.' : 'A platform already live, a multidisciplinary team, a huge market.'}</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' }}>
              <button onClick={telechargerDossier} style={btnGold}>{lang === 'FR' ? 'Telecharger le Dossier Partenaire (PDF)' : 'Download Partner Dossier (PDF)'}</button>
              <a href={waPartenaire} target="_blank" rel="noreferrer" style={{ background: '#25D366', color: 'white', padding: '12px 22px', borderRadius: 10, fontWeight: 800, textDecoration: 'none' }}>{lang === 'FR' ? 'Discuter d un partenariat' : 'Discuss a partnership'}</a>
            </div>
          </div>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 18px' }}>
            <div style={{ background: NAVY, color: 'white', borderRadius: 16, padding: 20, border: '2px solid #C9A227' }}>
              <h2 style={{ color: GOLD2, textAlign: 'center', margin: 0 }}>POURQUOI DEVENIR PARTENAIRE PRO ?</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14, marginTop: 14 }}>
                <div style={{ textAlign: 'center' }}><div style={{ fontSize: 28 }}>Cible</div><b>Visibilite</b><br /><span style={{ fontSize: 13 }}>Votre logo sur EPF SUITE</span></div>
                <div style={{ textAlign: 'center' }}><div style={{ fontSize: 28 }}>Argent</div><b>Commissions</b><br /><span style={{ fontSize: 13 }}>Sur chaque client apporte</span></div>
                <div style={{ textAlign: 'center' }}><div style={{ fontSize: 28 }}>Reseau</div><b>Reseau</b><br /><span style={{ fontSize: 13 }}>Acces entrepreneurs + evenements</span></div>
                <div style={{ textAlign: 'center' }}><div style={{ fontSize: 28 }}>Medaille</div><b>Credibilite</b><br /><span style={{ fontSize: 13 }}>Code officiel PART-XXXX</span></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 14, marginTop: 16, textAlign: 'center' }}>
                <div><b style={{ fontSize: 26, color: GOLD2 }}>{demandes.length}+</b><br /><span style={{ fontSize: 12 }}>Dossiers geres</span></div>
                <div><b style={{ fontSize: 26, color: GOLD2 }}>{partenaires.length}+</b><br /><span style={{ fontSize: 12 }}>Partenaires deja</span></div>
                <div><b style={{ fontSize: 26, color: GOLD2 }}>{inscriptions.length}+</b><br /><span style={{ fontSize: 12 }}>Inscriptions formations</span></div>
                <div><b style={{ fontSize: 26, color: GOLD2 }}>48h</b><br /><span style={{ fontSize: 12 }}>Diagnostic Express</span></div>
              </div>
            </div>
            <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 16 }}>
              <h2 style={{ color: NAVY, textAlign: 'center' }}>NOS 3 NIVEAUX DE PARTENARIAT</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
                <div style={{ background: '#F4F6F9', borderRadius: 12, padding: 16, textAlign: 'center' }}><b>PARTENAIRE</b><p style={{ fontSize: 13 }}>Apport d affaires<br />Commission par client<br />Code PART-XXXX</p></div>
                <div style={{ background: GOLD, color: NAVY, borderRadius: 12, padding: 16, textAlign: 'center', fontWeight: 800 }}><b>PARTENAIRE PRO</b><p style={{ fontSize: 13 }}>Logo + Visibilite<br />Acces prioritaire<br />Co-evenements</p></div>
                <div style={{ background: '#F4F6F9', borderRadius: 12, padding: 16, textAlign: 'center' }}><b>INSTITUTIONNEL</b><p style={{ fontSize: 13 }}>Chambres, Mairies, ONG<br />Conventions officielles<br />Projets conjoints</p></div>
              </div>
            </div>
            <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 16, border: '2px solid #C9A227' }}>
              <h2 style={{ color: NAVY }}>{lang === 'FR' ? 'Devenir Partenaire - Laisse tes coordonnees' : 'Become a Partner - Leave your details'}</h2>
              <p style={{ color: '#666', fontSize: 13 }}>{lang === 'FR' ? 'On te recontacte sous 24h sur WhatsApp / Email.' : 'We contact you within 24h on WhatsApp / Email.'}</p>
              {!pSent && (
                <div>
                  <label style={label}>{lang === 'FR' ? 'Ton nom complet' : 'Your full name'}</label>
                  <input style={input} value={pForm.nom} onChange={(e) => setPForm({ ...pForm, nom: e.target.value })} />
                  <label style={label}>{lang === 'FR' ? 'Ton organisation / entreprise' : 'Your organization / company'}</label>
                  <input style={input} value={pForm.org} onChange={(e) => setPForm({ ...pForm, org: e.target.value })} />
                  <label style={label}>{lang === 'FR' ? 'Tu es ?' : 'You are?'}</label>
                  <select style={input} value={pForm.type} onChange={(e) => setPForm({ ...pForm, type: e.target.value })}>
                    <option>Partenaire institutionnel</option>
                    <option>Client entreprise</option>
                    <option>Apporteur d affaires</option>
                    <option>Investisseur</option>
                    <option>Autre</option>
                  </select>
                  <label style={label}>Email</label>
                  <input style={input} value={pForm.email} onChange={(e) => setPForm({ ...pForm, email: e.target.value })} />
                  <label style={label}>{lang === 'FR' ? 'Telephone / WhatsApp' : 'Phone / WhatsApp'}</label>
                  <input style={input} value={pForm.tel} onChange={(e) => setPForm({ ...pForm, tel: e.target.value })} />
                  <label style={label}>{lang === 'FR' ? 'Ton message / proposition' : 'Your message / proposal'}</label>
                  <textarea style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginTop: 6, marginBottom: 14, boxSizing: 'border-box', minHeight: 80 }} value={pForm.message} onChange={(e) => setPForm({ ...pForm, message: e.target.value })} />
                  <button onClick={envoyerPartenaire} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', width: '100%' }}>{lang === 'FR' ? 'Envoyer ma demande de partenariat' : 'Send my partnership request'}</button>
                </div>
              )}
              {pSent && (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 48 }}>OK</div>
                  <h3>{lang === 'FR' ? 'Demande envoyee !' : 'Request sent!'}</h3>
                  <p>{lang === 'FR' ? 'Merci ! On te recontacte tres vite. Ta reference partenaire :' : 'Thank you! We will contact you very soon. Your partner reference:'} <b style={{ color: GOLD }}>{pRef}</b></p>
                  <a href={waPartenaire} target="_blank" rel="noreferrer" style={{ background: GOLD, color: NAVY, padding: '12px 22px', borderRadius: 10, fontWeight: 800, textDecoration: 'none', display: 'inline-block' }}>{lang === 'FR' ? 'Discuter d un partenariat' : 'Discuss a partnership'}</a>
                  <br />
                  <button onClick={() => { setPSent(false); setPForm({ nom: '', org: '', type: 'Partenaire institutionnel', email: '', tel: '', message: '' }); }} style={{ background: 'white', color: NAVY, border: '2px solid #0A2342', padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', marginTop: 10 }}>{lang === 'FR' ? 'Envoyer une autre demande' : 'Send another request'}</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {view === 'dashboard' && (
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: 18 }}>
          {!isAdmin && (
            <div style={{ background: 'white', borderRadius: 16, padding: 20, maxWidth: 420, margin: '40px auto', textAlign: 'center' }}>
              <div style={{ fontSize: 44 }}>Cadenas</div>
              <h2 style={{ color: NAVY }}>Espace Fondateur</h2>
              <input type="password" style={input} value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="Mot de passe" />
              {pwdError && (<p style={{ color: 'red' }}>Incorrect</p>)}
              <button onClick={login} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', width: '100%' }}>Deverrouiller</button>
              <p style={{ fontSize: 12, color: '#888' }}>Mot de passe : <b>EPF2026</b></p>
            </div>
          )}
          {isAdmin && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <h1 style={{ color: NAVY, margin: 0 }}>Tableau de bord V11.3</h1>
                  <p style={{ color: '#666' }}>{demandes.length} demandes - {partenaires.length} partenaires - {inscriptions.length} inscriptions formations - CA {fmt(caTotal)}</p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button onClick={() => setShowAdd(!showAdd)} style={btnGold}>Ajouter</button>
                  <button onClick={exporterCSV} style={btnOut}>Excel</button>
                  <button onClick={sauvegarder} style={btnOut}>Sauvegarder</button>
                  <button onClick={() => fileRef.current.click()} style={btnOut}>Restaurer</button>
                  <input ref={fileRef} type="file" accept=".json" style={{ display: 'none' }} onChange={restaurer} />
                  <button onClick={logout} style={btnOut}>Deconnexion</button>
                </div>
              </div>
              <div style={{ background: NAVY, color: 'white', borderRadius: 16, padding: 20, marginTop: 14 }}>
                <h3 style={{ margin: '0 0 10px', color: GOLD2 }}>PILOTAGE - Chiffre d affaires</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 14 }}>
                  <div><div style={{ fontSize: 12, opacity: 0.8 }}>Encaisse (Paye)</div><div style={{ fontSize: 28, fontWeight: 900, color: GOLD2 }}>{fmt(caTotal)}</div></div>
                  <div><div style={{ fontSize: 12, opacity: 0.8 }}>En attente de paiement</div><div style={{ fontSize: 28, fontWeight: 900 }}>{fmt(caAttente)}</div></div>
                  <div><div style={{ fontSize: 12, opacity: 0.8 }}>Terminees</div><div style={{ fontSize: 28, fontWeight: 900 }}>{demandes.filter((d) => d.statut === 'Terminée').length}</div></div>
                  <div><div style={{ fontSize: 12, opacity: 0.8 }}>Taux de paiement</div><div style={{ fontSize: 28, fontWeight: 900 }}>{demandes.length ? Math.round((demandes.filter((d) => d.paye).length / demandes.length) * 100) : 0}%</div></div>
                </div>
              </div>
              {showAdd && (
                <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 14, border: '2px solid #C9A227' }}>
                  <h3>Ajouter manuellement</h3>
                  <label style={label}>Entreprise</label>
                  <input style={input} value={newD.entreprise} onChange={(e) => setNewD({ ...newD, entreprise: e.target.value })} />
                  <label style={label}>Demandeur</label>
                  <input style={input} value={newD.demandeur} onChange={(e) => setNewD({ ...newD, demandeur: e.target.value })} />
                  <label style={label}>Offre</label>
                  <select style={input} value={newD.offre} onChange={(e) => { const v = e.target.value; setNewD({ ...newD, offre: v, montant: montantOffre(v) }); }}>
                    {offres.map((o) => (<option key={o.nom}>{o.nom}</option>))}
                  </select>
                  <label style={label}>Montant (FCFA)</label>
                  <input type="number" style={input} value={newD.montant} onChange={(e) => setNewD({ ...newD, montant: Number(e.target.value) })} />
                  <label style={label}>Tel</label>
                  <input style={input} value={newD.tel} onChange={(e) => setNewD({ ...newD, tel: e.target.value })} />
                  <label style={label}>Ville</label>
                  <input style={input} value={newD.ville} onChange={(e) => setNewD({ ...newD, ville: e.target.value })} />
                  <label style={label}>Besoin</label>
                  <input style={input} value={newD.besoin} onChange={(e) => setNewD({ ...newD, besoin: e.target.value })} />
                  <button onClick={ajouterManuel} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', width: '100%' }}>Ajouter</button>
                </div>
              )}
              <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 14, border: '2px solid #C9A227' }}>
                <h3>Inscriptions Formations ({inscriptions.length})</h3>
                {inscriptions.length === 0 ? (<p style={{ color: '#666', fontSize: 13 }}>Aucune inscription pour le moment.</p>) : inscriptions.map((x) => (
                  <div key={x.ref} style={{ padding: '10px 0', borderBottom: '1px solid #eee', fontSize: 13 }}>
                    <b>{x.ref}</b> - {x.nom} - {x.formation} ({x.seances} seances)<br />
                    <span style={{ color: '#666' }}>{x.mode} - {x.ville} - {x.tel} - {x.date} - {x.statut}</span><br />
                    <button onClick={() => supprimerForm(x.ref)} style={btnDel}>Supprimer</button>
                  </div>
                ))}
              </div>
              <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 14, border: '2px solid #C9A227' }}>
                <h3>Demandes de partenariat ({partenaires.length})</h3>
                {partenaires.length === 0 ? (<p style={{ color: '#666', fontSize: 13 }}>Aucun partenaire pour le moment.</p>) : partenaires.map((p) => (
                  <div key={p.ref} style={{ padding: '10px 0', borderBottom: '1px solid #eee', fontSize: 13 }}>
                    <b>{p.ref}</b> - {p.nom} - {p.org} - <span style={{ background: GOLD, padding: '2px 8px', borderRadius: 10 }}>{p.type}</span><br />
                    <span style={{ color: '#666' }}>{p.email} | {p.tel} | {p.date}</span><br />{p.message}<br />
                    <button onClick={() => supprimerPart(p.ref)} style={btnDel}>Supprimer</button>
                  </div>
                ))}
              </div>
              <div style={{ background: 'white', borderRadius: 16, padding: 20, marginTop: 14 }}>
                <h3>Gerer demandes ({filtered.length} / {demandes.length}) - Paiement integre</h3>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginTop: 6, marginBottom: 14, boxSizing: 'border-box', flex: 2 }} placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} />
                  <select style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #ddd', marginTop: 6, marginBottom: 14, boxSizing: 'border-box', flex: 1 }} value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}>
                    <option>Toutes</option>
                    {STATUTS.map((s) => (<option key={s}>{s}</option>))}
                  </select>
                </div>
                {filtered.length === 0 ? (<p>Aucune demande.</p>) : filtered.map((d) => (
                  <div key={d.ref} style={{ padding: '12px 0', borderBottom: '1px solid #eee' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 13 }}>
                      <b>{d.ref}</b>
                      <span>{d.demandeur} - {d.entreprise}</span>
                      <span>{d.offre} - {fmt(d.montant || 0)}</span>
                      <span style={{ background: d.paye ? '#D1FAE5' : '#FEF3C7', padding: '2px 8px', borderRadius: 12, fontWeight: 800 }}>{d.paye ? 'PAYE ' + (d.moyen || '') : 'NON PAYE'}</span>
                      <span style={{ background: GOLD, padding: '2px 8px', borderRadius: 12 }}>{d.statut}</span>
                    </div>
                    {paySel === d.ref && (
                      <div style={{ background: '#F4F6F9', padding: 12, borderRadius: 12, marginTop: 8 }}>
                        <b style={{ fontSize: 13 }}>Enregistrer un paiement pour {d.ref} - {fmt(d.montant || 0)}</b>
                        <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                          {['Wave', 'Orange Money', 'MTN MoMo', 'Especes', 'Virement'].map((m) => (
                            <button key={m} onClick={() => setPayMethod(m)} style={{ background: payMethod === m ? GOLD : '#ddd', border: 'none', padding: '8px 12px', borderRadius: 20, fontWeight: 800, cursor: 'pointer' }}>{m}</button>
                          ))}
                        </div>
                        <button onClick={() => marquerPaye(d.ref, payMethod)} style={{ background: GOLD, color: NAVY, border: 'none', padding: '12px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', marginTop: 10, width: '100%' }}>Confirmer paiement {payMethod}</button>
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                      <button onClick={() => avancer(d.ref)} style={btnSmall}>Faire avancer</button>
                      {!d.paye ? (<button onClick={() => { setPaySel(d.ref); setPayMethod('Wave'); }} style={{ background: '#25D366', color: 'white', border: 'none', padding: '6px 12px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontSize: 12 }}>Marquer Paye</button>) : (<button onClick={() => telechargerRecu(d)} style={btnOut}>Recu</button>)}
                      <button onClick={() => telechargerDevis(d)} style={btnOut}>Devis PDF</button>
                      <a href={waPourDossier(d)} target="_blank" rel="noreferrer" style={{ background: 'white', color: NAVY, border: '2px solid #0A2342', padding: '6px 12px', borderRadius: 10, fontWeight: 700, fontSize: 12, textDecoration: 'none' }}>WhatsApp</a>
                      <button onClick={() => supprimerDemande(d.ref)} style={btnDel}>Supprimer</button>
                    </div>
                  </div>
                ))}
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
              <img src={f.photo} alt={f.nom} style={{width:"110px", height:"110px", borderRadius:"50%", objectFit:"cover", border:"4px solid #C9A227", display:"block", margin:"0 auto"}} />
                <h3 style={{ color: NAVY, fontSize: 15 }}>{f.nom}</h3>
                <p style={{ color: GOLD, fontWeight: 700, fontSize: 13 }}>{f.role}</p>
              </div>
            ))}
          </div>
        </div>
      )}

         <div style={{ background: NAVY, color: 'white', padding: '20px', textAlign: 'center', fontSize: 13 }}>
        <p style={{ margin: 0, color: '#D0D8E4' }}>EPF SUITE - EXPERTISE PRO FORMA - Abidjan | contact@epfsuite.pro | +225 07 07 97 97 10 22</p>
        <p style={{ margin: '6px 0 0', color: '#D0D8E4' }}>Conseiller - Former - Accompagner - Batir ensemble</p>
        <button onClick={() => setPage('login')}} style={{ background: 'transparent', color: '#5A6A80', border: 'none', fontSize: 11, cursor: 'pointer', marginTop: 10, textDecoration: 'underline' }}>Espace Pro</button>
      </div>  
    <a href={waGeneral} target="_blank" rel="noreferrer" style={{ position: 'fixed', bottom: 18, right: 18, width: 58, height: 58, borderRadius: '50%', background: '#25D366', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, textDecoration: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', zIndex: 99 }}>W</a>
    </div>
  );
}
