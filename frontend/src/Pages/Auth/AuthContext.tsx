// Qui est connecté?

import { createContext, useContext, useState, type ReactNode } from 'react';
import { api } from '../../api/Clients';

export interface Utilisateur {
  id: string;
  numero: string;
  nom: string;
  prenom: string; 
  email: string;
  idRole: number; // 1 = admin, 2 = client, 3 = équipe
}

interface ContexteAuth {
  utilisateur: Utilisateur | null;
  connexion: (email: string, motDePasse: string) => Promise<void>;
  deconnexion: () => void;
}

const AuthContext = createContext<ContexteAuth | null>(null);


function lireUtilisateur(): Utilisateur | null {
  try {
    const brut = localStorage.getItem('utilisateur');
    return brut ? (JSON.parse(brut) as Utilisateur) : null;
  } catch {
    return null;
  }
}


// Garder qui est connecté meme apres un rafraichissement de la page.
//children peut être n'importe quel contenu affichable.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [utilisateur, setUtilisateur] = useState<Utilisateur | null>(lireUtilisateur);



  // il sait connecter le client 
  async function connexion(email: string, motDePasse: string) {
    const rep = await api<{ token: string; utilisateur: Utilisateur }>('/auth/connexion', {
      method: 'POST',
      body: JSON.stringify({ email, motDePasse }),
    });
    localStorage.setItem('token', rep.token);
    localStorage.setItem('utilisateur', JSON.stringify(rep.utilisateur));
    setUtilisateur(rep.utilisateur);
  }

  // il sait deconnecter le client 
  function deconnexion() {
    localStorage.removeItem('token');
    localStorage.removeItem('utilisateur');
    setUtilisateur(null);
  }

  return (
    <AuthContext.Provider value={{ utilisateur, connexion, deconnexion }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans <AuthProvider>');
  return ctx;
}