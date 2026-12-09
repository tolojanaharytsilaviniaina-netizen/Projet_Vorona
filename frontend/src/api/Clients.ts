
// appeler le backend avec fetch(i et gerer les erreurs)


const API = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';

export class ErreurApi extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// // Un seul argument : options vaut {}
// const profil = await api<Utilisateur>('/profil');

// // Avec options
// const reponse = await api<{ token: string }>('/connexion', {
//   method: 'POST',
//   body: JSON.stringify({ email, motDePasse }),
// });

export async function api<T>(chemin: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('token');

  let res: Response;
  try {
    res = await fetch(`${API}${chemin}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
  } catch {
    throw new ErreurApi(0, 'Impossible de joindre le serveur');
  }

  const donnees = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ErreurApi(res.status, donnees?.message ?? 'Une erreur est survenue');
  }
  return donnees as T;
}