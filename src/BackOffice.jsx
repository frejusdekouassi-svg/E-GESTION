import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export default function BackOffice({ user, onLogout }) {
  const [demandes, setDemandes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDemandes()
  }, [])

  async function fetchDemandes() {
    const { data } = await supabase.from('demandes').select('*').order('created_at', { ascending: false })
    setDemandes(data || [])
    setLoading(false)
  }

  async function changerStatut(id, statut) {
    await supabase.from('demandes').update({ statut }).eq('id', id)
    fetchDemandes()
  }

  return (
    <div style={{ maxWidth: 1000, margin: '20px auto', padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Tableau de Bord E-GESTION</h2>
        <button onClick={onLogout} style={{ padding: '8px 16px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer' }}>Déconnexion</button>
      </div>
      <p>Connecté en tant que : <b>{user?.email}</b></p>

      <h3 style={{ marginTop: 30 }}>Demandes reçues ({demandes.length})</h3>
      {loading ? <p>Chargement...</p> : demandes.length === 0 ? (
        <p style={{ background: '#f8f9fa', padding: 20, borderRadius: 8 }}>Aucune demande pour le moment. Quand un visiteur remplit le formulaire sur le site, ça apparaîtra ici.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
          <thead>
            <tr style={{ background: '#0A3D62', color: 'white' }}>
              <th style={{ padding: 10, textAlign: 'left' }}>Nom</th>
              <th style={{ padding: 10, textAlign: 'left' }}>Téléphone</th>
              <th style={{ padding: 10, textAlign: 'left' }}>Pôle</th>
              <th style={{ padding: 10, textAlign: 'left' }}>Message</th>
              <th style={{ padding: 10 }}>Statut</th>
            </tr>
          </thead>
          <tbody>
            {demandes.map(d => (
              <tr key={d.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: 10 }}>{d.nom}<br/><small>{d.email}</small></td>
                <td style={{ padding: 10 }}>{d.telephone}</td>
                <td style={{ padding: 10 }}>{d.pole}</td>
                <td style={{ padding: 10 }}>{d.message}</td>
                <td style={{ padding: 10, textAlign: 'center' }}>
                  <select value={d.statut} onChange={e => changerStatut(d.id, e.target.value)} style={{ padding: 6, borderRadius: 6 }}>
                    <option value="nouvelle">Nouvelle</option>
                    <option value="en_cours">En cours</option>
                    <option value="traitee">Traitée</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
