import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../Auth/AuthContext';
import { AuthLayout } from '../../assets/components/Utilisateur/AuthLayout';
import { BadgeEtape } from '../../assets/components/Utilisateur/BadgeEtape';
import { Button } from '../../assets/components/Utilisateur/Button';
import { ChampTexte } from '../../assets/components/Utilisateur/ChampTexte';
import { IconeOeil } from '../../assets/components/Utilisateur/IconeOeil';
import { ListeEtapes } from '../../assets/components/Utilisateur/ListeEtapes';

const ETAPES = [
  'Renseignez vos informations',
  'Confirmez votre e-mail avec le code reçu',
  'Connectez-vous à votre tableau de bord',
];

export default function Connexion() {
  const { utilisateur, connexion } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [visible, setVisible] = useState(false);
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  if (utilisateur) return <Navigate to="/" replace />;

  async function soumettre(e: FormEvent) {
    e.preventDefault();
    setErreur('');

    if (!email.trim() || !motDePasse) {
      setErreur('Veuillez saisir votre e-mail et votre mot de passe.');
      return;
    }

    setChargement(true);
    try {
      await connexion(email.trim(), motDePasse);
      navigate('/', { replace: true });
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
            Connectez-vous
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-seashell/90 lg:text-2xl">
            Importez les devis et les tâches, suivez l'avancement des projets et enregistrez
            les paiements de vos clients.
          </p>
          <ListeEtapes etapes={ETAPES} actuelle={3} />
        </div>
      }
    >
      <form
        onSubmit={soumettre}
        noValidate
        className="grid w-full max-w-3xl gap-7 rounded-3xl bg-white p-8 shadow-xl md:p-12 lg:min-h-[70vh] lg:content-center lg:p-16"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-3xl font-bold text-oxford lg:text-4xl">Accédez à votre espace</h2>
          <BadgeEtape actuelle={3} total={3} />
        </div>

        {erreur && (
          <div role="alert" className="rounded-lg bg-cardinal/10 p-3 text-sm text-cardinal">
            {erreur}
          </div>
        )}

        <ChampTexte
          id="email"
          label="E-mail"
          type="email"
          autoComplete="username"
          placeholder="nom@exemple.com"
          value={email}
          onChange={setEmail}
        />

        <div>
          <ChampTexte
            id="mdp"
            label="Mot de passe"
            type={visible ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Votre mot de passe"
            value={motDePasse}
            onChange={setMotDePasse}
            droite={
              <button
                type="button"
                onClick={() => setVisible(!visible)}
                aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                className="text-oxford/60 hover:text-cardinal"
              >
                <IconeOeil barre={visible} />
              </button>
            }
          />

          <div className="mt-2 text-right">
            <Link
              to="/mot-de-passe-oublie"
              className="text-sm font-semibold text-oxford underline hover:text-cardinal"
            >
              Mot de passe oublié ?
            </Link>
          </div>
        </div>

        <Button type="submit" disabled={chargement}>
          {chargement ? 'Connexion...' : 'Se connecter'}
        </Button>

        <p className="text-center text-sm text-oxford/70">
          Pour votre sécurité, ne partagez jamais votre mot de passe. Vorona ne vous le
          demandera pas.
        </p>

        <p className="text-center text-base text-oxford">
          Pas encore de compte ?{' '}
          <Link to="/inscription" className="font-semibold text-cardinal underline">
            Créer un compte
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}