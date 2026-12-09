import React, { useState, useEffect } from 'react';
import './index.css';
const NAVY='#0A2342'; const GOLD='#C9A227'; const GOLD2='#E6C65A'; const LIGHT='#F4F6F9';
const offres=[
 {nom:'Diagnostic Express 48h',desc:'Analyse rapide et plan d’action opérationnel',prix:'À partir de 150 000 FCFA',icon:'⚡'},
 {nom:'Pack RH',desc:'Recrutement, GRH, Accompagnement RH',prix:'Sur devis',icon:'👥'},
 {nom:'Étude de cas',desc:'Analyse sectorielle et recommandations',prix:'Sur devis',icon:'📋'},
 {nom:'Audit Flash',desc:'Audit ciblé conformité & optimisation',prix:'À partir de 250 000 FCFA',icon:'🛡️'},
];
const domaines=[
 {t:'Conseil en Management',d:'Stratégie, organisation, pilotage de performance'},
 {t:'Finance-Comptabilité',d:'Gestion financière, comptabilité, contrôle de gestion'},
 {t:'Ingénierie de Formation',d:'Parcours, modules, renforcement de capacités'},
 {t:'Agro-Pastorale',d:'Projets agricoles, élevage, conseil technique'},
];
const fondateurs=[
 {nom:'KOUASSI FREJUS',role:'Conseiller Psychologue',init:'KF'},
 {nom:'Mme SOUMAHORO KOROTOUMOU',role:'Éducateur Spécialisé',init:'SK'},
 {nom:'KONAN MATHURIN',role:'Docteur en Sciences Agronomique et Génie Rural',init:'KM'},
 {nom:'KOUAKOU MATHIAS',role:'Expert Comptable',init:'KM2'},
];
const modulesPro=[
 {n:'PILOTAGE PRO',i:'🎯',d:'Tableaux de bord, indicateurs, suivi des missions en temps réel',f:['Tableau de bord fondateur','Suivi des demandes','Statistiques revenus']},
 {n:'EFFECTIF PRO',i:'👥',d:'Gestion des équipes, des formateurs et des clients',f:['Fiches clients','Équipe & formateurs','Rôles et accès']},
 {n:'FORMATION PRO',i:'🎓',d:'Création de parcours, modules et sessions de formation',f:['Catalogue de formations','Sessions & participants','Attestations PDF']},
 {n:'DÉPENSE PRO',i:'💰',d:'Devis, factures, paiements Wave / Orange Money / MTN MoMo',f:['Devis & factures','Paiements mobiles','Relances automatiques']},
];

export default function App(){
 const [view,setView]=useState('accueil');
 const [step,setStep]=useState(1);
 const [form,setForm]=useState({domaine:'',entreprise:'',secteur:'',ville:'',demandeur:'',offre:'Diagnostic Express 48h',tel:'',whatsapp:'',email:'',besoin:'',resultat:'',delai:''});
 const [sent,setSent]=useState(false);
 const [ref,setRef]=useState('');
 const [demandes,setDemandes]=useState(()=>{ try{return JSON.parse(localStorage.getItem('epf_demandes')||'[]')}catch{return[]} });
 const [paye,setPaye]=useState(false);
 const [payMethod,setPayMethod]=useState('');
 const [showPay,setShowPay]=useState(false);
 const [moduleSel,setModuleSel]=useState(null);
 useEffect(()=>{ localStorage.setItem('epf_demandes',JSON.stringify(demandes)) },[demandes]);
 const set=(k,v)=>setForm({...form,[k]:v});
 const btnGold={background:GOLD,color:NAVY,border:'none',padding:'12px 22px',borderRadius:10,fontWeight:800,cursor:'pointer'};
 const btnOut={background:'white',color:NAVY,border:`2px solid ${NAVY}`,padding:'10px 20px',borderRadius:10,fontWeight:700,cursor:'pointer'};
 const card={background:'white',borderRadius:16,padding:20,boxShadow:'0 4px 20px rgba(0,0,0,0.08)'};
 const input={width:'100%',padding:12,borderRadius:10,border:'1px solid #ddd',marginTop:6,marginBottom:14,boxSizing:'border-box',fontSize:14};
 const label={fontWeight:700,fontSize:13,color:NAVY};
 const envoyer=()=>{ const r='EPF-'+Math.floor(1000+Math.random()*9000); setRef(r); setDemandes([{...form,ref:r,date:new Date().toLocaleDateString('fr-FR'),statut:'En attente'},...demandes]); setSent(true); };
 const nav=(v)=>{setView(v); window.scrollTo(0,0)};

 return(<div style={{fontFamily:'system-ui,sans-serif',background:LIGHT,minHeight:'100vh',color:'#111'}}>
  <div style={{background:NAVY,color:'white',padding:'14px 18px',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:10,position:'sticky',top:0,zIndex:10}}>
   <div style={{display:'flex',alignItems:'center',gap:10,cursor:'pointer'}} onClick={()=>nav('accueil')}><div style={{width:44,height:44,borderRadius:'50%',background:GOLD,color:NAVY,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,fontSize:18}}>EPF</div><div><div style={{fontWeight:900,fontSize:20}}>EPF SUITE</div><div style={{fontSize:10,color:GOLD2,letterSpacing:2}}>EXPERTISE • PRO FORMA</div></div></div>
   <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
    {[['accueil','Accueil'],['dashboard','Tableau de bord'],['modules','Modules PRO'],['client','Espace Client'],['fondateurs','Fondateurs']].map(([k,l])=><button key={k} onClick={()=>nav(k)} style={{background:view===k?GOLD:'transparent',color:view===k?NAVY:'white',border:'none',padding:'8px 12px',borderRadius:8,fontWeight:700,cursor:'pointer'}}>{l}</button>)}
    <button onClick={()=>{nav('demande');setStep(1);setSent(false)}} style={btnGold}>Demander un Devis Gratuit</button>
   </div>
  </div>

  {view==='accueil' && <div>
   <div style={{background:'white',textAlign:'center',padding:'50px 20px 30px'}}>
    <div style={{color:GOLD,fontWeight:800,letterSpacing:3,fontSize:12}}>EXPERTISE • PRO FORMA</div>
    <h1 style={{fontSize:42,lineHeight:1.1,color:NAVY,margin:'14px 0'}}>Conseiller • Former • Accompagner<br/>Bâtir ensemble</h1>
    <p style={{color:'#555',maxWidth:600,margin:'0 auto'}}>Plateforme digitale intégrée de gestion des demandes, devis, missions et facturation.</p>
    <div style={{display:'flex',gap:12,justifyContent:'center',marginTop:22,flexWrap:'wrap'}}><button onClick={()=>{nav('demande');setStep(1)}} style={btnGold}>Demander un Devis Gratuit →</button><button onClick={()=>nav('modules')} style={btnOut}>Découvrir les Modules PRO</button></div>
    <div style={{background:GOLD,color:NAVY,display:'inline-block',marginTop:22,padding:'12px 20px',borderRadius:10,fontWeight:800}}>🎁 Offre de Lancement — 3 premiers clients • -20% à -30%</div>
   </div>
   <div style={{padding:'30px 18px',maxWidth:1100,margin:'0 auto'}}>
    <h2 style={{textAlign:'center',color:NAVY}}>Nos Domaines d'Expertise</h2>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:14,marginTop:16}}>{domaines.map(d=><div key={d.t} style={card}><div style={{fontSize:28}}>💼</div><h3 style={{color:NAVY}}>{d.t}</h3><p style={{color:'#666',fontSize:14}}>{d.d}</p></div>)}</div>
    <h2 style={{textAlign:'center',color:NAVY,marginTop:36}}>Nos Offres</h2>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:14,marginTop:16}}>{offres.map(o=><div key={o.nom} style={card}><div style={{fontSize:28}}>{o.icon}</div><h3 style={{color:NAVY}}>{o.nom}</h3><p style={{color:'#666',fontSize:14}}>{o.desc}</p><b style={{color:GOLD}}>{o.prix}</b><br/><button onClick={()=>{set('offre',o.nom);nav('demande');setStep(2)}} style={{...btnGold,marginTop:12,width:'100%'}}>Choisir cette offre</button></div>)}</div>
    <h2 style={{textAlign:'center',color:NAVY,marginTop:36}}>Les 4 Modules PRO</h2>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))',gap:14,marginTop:16}}>{modulesPro.map(m=><div key={m.n} style={{...card,textAlign:'center',cursor:'pointer',borderTop:`4px solid ${GOLD}`}} onClick={()=>{setModuleSel(m);nav('modules')}}><div style={{fontSize:36}}>{m.i}</div><h3 style={{color:NAVY}}>{m.n}</h3><p style={{color:'#666',fontSize:13}}>{m.d}</p></div>)}</div>
   </div>
   <div style={{background:NAVY,color:'white',padding:'28px 18px',textAlign:'center'}}><h2 style={{color:GOLD2}}>EXPERTISE PRO DIGITAL</h2><p>📍 Abidjan, Côte d'Ivoire | ✉️ contact@epfsuite.pro | 📞 +225 07 07 97 97 10 22</p><p style={{fontSize:12,opacity:.6}}>© 2026 EPF SUITE — Tous droits réservés</p></div>
  </div>}

  {view==='modules' && <div style={{maxWidth:1000,margin:'0 auto',padding:18}}><h1 style={{color:NAVY}}>Modules PRO — Tout EPF en un seul outil</h1>
   <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:14}}>{modulesPro.map(m=><div key={m.n} style={{...card,border:moduleSel?.n===m.n?`2px solid ${GOLD}`:'none'}}><div style={{fontSize:36}}>{m.i}</div><h3 style={{color:NAVY}}>{m.n}</h3><p style={{color:'#666',fontSize:14}}>{m.d}</p>{m.f.map(f=><div key={f} style={{fontSize:13,padding:'4px 0'}}>✅ {f}</div>)}<button onClick={()=>setModuleSel(m)} style={{...btnGold,marginTop:10,width:'100%'}}>Voir le module</button></div>)}</div>
   {moduleSel && <div style={{...card,marginTop:16,background:NAVY,color:'white'}}><h2 style={{color:GOLD2}}>{moduleSel.i} {moduleSel.n} — Démo</h2><p>{moduleSel.d}</p><p style={{fontSize:14}}>Tu es dans le module <b>{moduleSel.n}</b>. Dans la version finale, chaque module aura son propre tableau avec ajout / modification / suppression.</p><button onClick={()=>nav('demande')} style={btnGold}>Tester avec un vrai devis →</button></div>}
  </div>}

  {view==='demande' && <div style={{maxWidth:620,margin:'0 auto',padding:18}}><h2 style={{color:NAVY,textAlign:'center'}}>Demande de devis • 3 étapes • Sécurisé</h2>
   <div style={{display:'flex',justifyContent:'space-between',margin:'18px 0'}}>{[1,2,3].map(n=><div key={n} style={{textAlign:'center',flex:1}}><div style={{width:38,height:38,borderRadius:'50%',background:step>=n?GOLD:'#ddd',display:'inline-flex',alignItems:'center',justifyContent:'center',fontWeight:900}}>{n}</div><div style={{fontSize:11}}>{n===1?'Domaine & Entreprise':n===2?'Service & Contact':'Besoin & Délai'}</div></div>)}</div>
   {!sent ? <div style={card}>
    {step===1 && <div><h3>Étape 1/3</h3><label style={label}>Domaine</label><select style={input} value={form.domaine} onChange={e=>set('domaine',e.target.value)}><option value="">Sélectionner...</option>{domaines.map(d=><option key={d.t}>{d.t}</option>)}</select><label style={label}>Nom entreprise</label><input style={input} value={form.entreprise} onChange={e=>set('entreprise',e.target.value)} placeholder="Ex. Entreprise SARL"/><label style={label}>Secteur</label><input style={input} value={form.secteur} onChange={e=>set('secteur',e.target.value)} placeholder="Industrie, Services..."/><label style={label}>Localisation</label><input style={input} value={form.ville} onChange={e=>set('ville',e.target.value)} placeholder="Abidjan, San-Pédro..."/><label style={label}>Nom demandeur</label><input style={input} value={form.demandeur} onChange={e=>set('demandeur',e.target.value)} placeholder="Prénom et Nom"/><button onClick={()=>setStep(2)} style={{...btnGold,width:'100%'}}>Suivant →</button></div>}
    {step===2 && <div><h3>Étape 2/3</h3><label style={label}>Offre</label><select style={input} value={form.offre} onChange={e=>set('offre',e.target.value)}>{offres.map(o=><option key={o.nom}>{o.nom}</option>)}</select><label style={label}>Téléphone</label><input style={input} value={form.tel} onChange={e=>set('tel',e.target.value)} placeholder="+225 07 XX XX XX XX"/><label style={label}>WhatsApp</label><input style={input} value={form.whatsapp} onChange={e=>set('whatsapp',e.target.value)} placeholder="+225 07 XX XX XX XX"/><label style={label}>Email</label><input style={input} value={form.email} onChange={e=>set('email',e.target.value)} placeholder="contact@entreprise.com"/><div style={{display:'flex',gap:10}}><button onClick={()=>setStep(1)} style={{...btnOut,flex:1}}>← Retour</button><button onClick={()=>setStep(3)} style={{...btnGold,flex:1}}>Suivant →</button></div></div>}
    {step===3 && <div><h3>Étape 3/3</h3><label style={label}>Description du besoin</label><textarea style={{...input,minHeight:80}} value={form.besoin} onChange={e=>set('besoin',e.target.value)} placeholder="Décrivez votre contexte..."/><label style={label}>Résultat attendu</label><input style={input} value={form.resultat} onChange={e=>set('resultat',e.target.value)} placeholder="Rapport, plan d'action..."/><label style={label}>Délai souhaité</label><input style={input} value={form.delai} onChange={e=>set('delai',e.target.value)} placeholder="Sous 7 jours..."/><button onClick={envoyer} style={{...btnGold,width:'100%',fontSize:16}}>Envoyer ma demande</button></div>}
   </div> : <div style={{...card,textAlign:'center'}}><div style={{fontSize:52}}>✅</div><h2 style={{color:NAVY}}>Demande envoyée !</h2><p>Merci <b>{form.demandeur||'cher client'}</b> — {form.entreprise||'votre entreprise'}</p><p>Offre : <b>{form.offre}</b></p><p style={{background:LIGHT,padding:12,borderRadius:10}}>Référence : <b style={{color:GOLD}}>{ref}</b><br/>Elle apparaît maintenant dans ton Tableau de bord !</p><a href={`https://wa.me/2250707971022?text=${encodeURIComponent('Bonjour EPF SUITE, je viens de faire une demande '+ref+' pour '+form.offre+' - '+form.entreprise)}`} target="_blank" rel="noreferrer" style={{...btnGold,display:'inline-block',textDecoration:'none',marginTop:10}}>💬 Confirmer sur WhatsApp</a><br/><button onClick={()=>nav('dashboard')} style={{...btnOut,marginTop:10}}>Voir le Tableau de bord →</button></div>}
  </div>}

  {view==='dashboard' && <div style={{maxWidth:1100,margin:'0 auto',padding:18}}>
   <div style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:10}}><div><h1 style={{color:NAVY,margin:0}}>Tableau de bord</h1><p style={{color:'#666'}}>Bienvenue, voici l'activité EPF SUITE</p></div><button onClick={()=>{nav('demande');setStep(1)}} style={btnGold}>✦ Nouveau Devis</button></div>
   <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:14,marginTop:18}}>{[{t:'Demandes en attente',v:String(demandes.length+12)},{t:'Dossiers en cours',v:'24'},{t:'Devis envoyés',v:String(demandes.length+18)},{t:'Revenus du mois',v:'8 450 000 FCFA'}].map(c=><div key={c.t} style={card}><div style={{color:'#666',fontSize:13}}>{c.t}</div><div style={{fontSize:30,fontWeight:900,color:NAVY}}>{c.v}</div></div>)}</div>
   <div style={{...card,marginTop:16}}><h3 style={{color:NAVY}}>📋 Toutes les demandes reçues ({demandes.length}) — en temps réel</h3>
    {demandes.length===0 ? <p style={{color:'#666'}}>Aucune demande pour l'instant. Fais un test : va sur "Demander un Devis" et envoie une demande, elle apparaîtra ici.</p> : demandes.map(d=><div key={d.ref} style={{display:'flex',justifyContent:'space-between',padding:'12px 0',borderBottom:'1px solid #eee',flexWrap:'wrap',gap:8,fontSize:13}}><b>{d.ref}</b><span>{d.demandeur} — {d.entreprise}</span><span>{d.offre}</span><span>{d.ville}</span><span style={{background:GOLD,padding:'2px 8px',borderRadius:12}}>{d.statut}</span></div>)}
    <h4 style={{marginTop:18}}>Exemples :</h4>
    {[['#DEM-1042','Martin Durand','Formation Cybersécurité','850 000 FCFA'],['#DEM-1041','Nexora SAS','Audit RGPD','1 250 000 FCFA']].map(r=><div key={r[0]} style={{display:'flex',justifyContent:'space-between',padding:'8px 0',fontSize:13}}><b>{r[0]}</b><span>{r[1]}</span><span>{r[2]}</span><b>{r[3]}</b></div>)}
   </div>
  </div>}

  {view==='client' && <div style={{maxWidth:620,margin:'0 auto',padding:18}}><h1 style={{color:NAVY,margin:0}}>Bonjour Entreprise</h1><p style={{color:'#666'}}>Votre espace client — suivi de votre dossier</p>
   <div style={card}><div style={{display:'flex',justifyContent:'space-between'}}><b>📁 Dossier {ref||'EPF-2026-001'}</b><span style={{background:'#FFE9C9',padding:'4px 10px',borderRadius:12,fontSize:12,fontWeight:700}}>{paye?'✅ Payé':'En cours'}</span></div><p style={{fontSize:13,color:'#666'}}>Service : {form.offre||'Étude de conformité'}</p><div style={{width:140,height:140,borderRadius:'50%',border:`8px solid ${GOLD}`,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',margin:'10px auto'}}><div style={{fontSize:28,fontWeight:900,color:NAVY}}>{paye?'100%':'65%'}</div><div style={{fontSize:11}}>Avancement</div></div></div>
   <div style={{...card,marginTop:14}}><h3>💰 Paiements</h3><div style={{display:'flex',justifyContent:'space-between'}}><span>Total</span><b>850 000 FCFA</b></div><div style={{display:'flex',justifyContent:'space-between',color:'#2e9e5b'}}><span>Payé</span><b>{paye?'850 000 FCFA':'425 000 FCFA'}</b></div><div style={{display:'flex',justifyContent:'space-between'}}><span>Reste</span><b>{paye?'0 FCFA':'425 000 FCFA'}</b></div>
   {!paye ? <button onClick={()=>setShowPay(true)} style={{...btnGold,width:'100%',marginTop:12}}>💳 Payer le solde via Wave / Orange Money / MoMo</button> : <div style={{background:'#E8F9EE',padding:12,borderRadius:10,marginTop:12,textAlign:'center',fontWeight:800}}>✅ Paiement confirmé via {payMethod} — Merci !</div>}
   {showPay && !paye && <div style={{marginTop:12,background:LIGHT,padding:14,borderRadius:12}}><b>Choisis ton moyen de paiement :</b><div style={{display:'flex',gap:8,marginTop:10,flexWrap:'wrap'}}>{['Wave','Orange Money','MTN MoMo'].map(m=><button key={m} onClick={()=>setPayMethod(m)} style={{background:payMethod===m?NAVY:GOLD,color:payMethod===m?'white':NAVY,border:'none',padding:'10px 16px',borderRadius:10,fontWeight:800,cursor:'pointer'}}>{m}</button>)}</div><input placeholder="Ton numéro de paiement ex. 07 07 97 97 10" style={input}/><button onClick={()=>{if(!payMethod) return alert('Choisis Wave, Orange Money ou MoMo'); setPaye(true); setShowPay(false)}} style={{...btnGold,width:'100%'}}>Confirmer le paiement de 425 000 FCFA via {payMethod||'...'}</button><p style={{fontSize:11,color:'#888',textAlign:'center'}}>Démo — Dans la version finale, ceci sera relié au vrai paiement Wave / Orange Money.</p></div>}
   </div>
   <div style={{...card,marginTop:14}}><h3>📅 Chronologie</h3>{[['Demande validée','Terminé',true],['Diagnostic','Terminé',true],['Rapport','En cours',false],['Livraison',paye?'Terminé':'À venir',paye]].map(x=><div key={x[0]} style={{display:'flex',gap:12,padding:'8px 0'}}><b style={{flex:1}}>{x[0]}</b><span style={{fontSize:12}}>{x[1]}</span><span>{x[2]?'✅':'🟡'}</span></div>)}</div>
  </div>}

  {view==='fondateurs' && <div style={{maxWidth:1000,margin:'0 auto',padding:18}}><h1 style={{textAlign:'center',color:NAVY}}>EXPERTISE PRO DIGITAL</h1><p style={{textAlign:'center',color:GOLD,fontWeight:800}}>Conseiller • Former • Accompagner • Bâtir ensemble</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))',gap:14,marginTop:20}}>{fondateurs.map(f=><div key={f.nom} style={{...card,textAlign:'center',borderTop:`4px solid ${GOLD}`}}><div style={{width:80,height:80,borderRadius:'50%',background:NAVY,color:GOLD2,display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,fontWeight:900,margin:'0 auto'}}>{f.init}</div><h3 style={{color:NAVY,fontSize:15}}>{f.nom}</h3><p style={{color:GOLD,fontWeight:700,fontSize:13}}>{f.role}</p></div>)}</div><div style={{textAlign:'center',marginTop:22}}><button onClick={()=>{nav('demande');setStep(1)}} style={{...btnGold,fontSize:18}}>Essai Gratuit 14 Jours →</button><p style={{fontWeight:800,color:NAVY}}>📞 +225 07 07 97 97 10 22</p></div></div>}
 </div>)
}
