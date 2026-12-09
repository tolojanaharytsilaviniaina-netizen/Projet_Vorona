import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthLayout } from '../../assets/components/Utilisateur/AuthLayout';
import { Button } from '../../assets/components/Utilisateur/Button';
import { ChampTexte } from '../../assets/components/Utilisateur/ChampTexte';
import { api } from '../../api/Clients';

export default function ReinitialiserMotDePasse() {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const navigate = useNavigate();

  const [motDePasse, setMotDePasse] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  async function soumettre(e: FormEvent) {
    e.preventDefault();
    setErreur('');

    if (motDePasse.length < 8) {
      setErreur('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    if (motDePasse !== confirmation) {
      setErreur('Les deux mots de passe ne sont pas identiques.');
      return;
    }

    setChargement(true);
    try {
      await api('/auth/reinitialiser-mot-de-passe', {
        method: 'POST',
        body: JSON.stringify({ token, motDePasse }),
      });
      navigate('/connexion', { replace: true });
    } catch (err) {
      setErreur(err instanceof Error ? err.message : 'Erreur inconnue');
    } finally {
      setChargement(false);
    }
  }

  return (
    <AuthLayout
      gauche={
        <div className="w-full">
          <h1 className="text-5xl font-extrabold leading-tight lg:text-6xl xl:text-7xl">
            Nouveau mot de passe
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-seashell/90 lg:text-2xl">
            Choisissez un mot de passe d'au moins 8 caractères.
          </p>
        </div>
      }
    >
      <form
        onSubmit={soumettre}
        noValidate
        className="grid w-full max-w-3xl gap-7 rounded-3xl bg-white p-8 shadow-xl md:p-12 lg:min-h-[70vh] lg:content-center lg:p-16"
      >
        <h2 className="text-3xl font-bold text-oxford lg:text-4xl">Choisir un nouveau mot de passe</h2>

        {!token && (
          <div role="alert" className="rounded-lg bg-cardinal/10 p-3 text-sm text-cardinal">
            Lien invalide. Refaites une demande de réinitialisation.
          </div>
        )}
        {erreur && (
          <div role="alert" className="rounded-lg bg-cardinal/10 p-3 text-sm text-cardinal">
            {erreur}
          </div>
        )}

        <ChampTexte
          id="nouveau-mdp"
          label="Nouveau mot de passe"
          type="password"
          autoComplete="new-password"
          value={motDePasse}
          onChange={setMotDePasse}
        />
        <ChampTexte
          id="confirmation-mdp"
          label="Confirmation"
          type="password"
          autoComplete="new-password"
          value={confirmation}
          onChange={setConfirmation}
        />

        <Button type="submit" disabled={chargement || !token}>
          {chargement ? 'Enregistrement...' : 'Enregistrer'}
        </Button>

        <p className="text-center text-base text-oxford">
          <Link to="/mot-de-passe-oublie" className="font-semibold text-cardinal underline">
            Refaire une demande
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}