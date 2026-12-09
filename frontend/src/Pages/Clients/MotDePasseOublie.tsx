import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../../assets/components/Utilisateur/AuthLayout';
import { Button } from '../../assets/components/Utilisateur/Button';
import { ChampTexte } from '../../assets/components/Utilisateur/ChampTexte';
import { api } from '../../api/Clients';

export default function MotDePasseOublie() {
  const [email, setEmail] = useState('');
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);


async function soumettre(e: FormEvent) {
  e.preventDefault();

  setErreur('');
  setChargement(true);

  console.log('1. Formulaire soumis');
  console.log('2. Email saisi :', email.trim());

  try {
    console.log('3. Envoi de la requête API...');

    const resultat = await api('/auth/mot-de-passe-oublie', {
      method: 'POST',
      body: JSON.stringify({ email: email.trim() }),
    });

    console.log('4. Réponse API reçue :', resultat);

    setEnvoye(true);
    console.log('5. Demande réussie !');

  } catch (err) {
    console.error('ERREUR API :', err);

    setErreur(
      err instanceof Error ? err.message : 'Erreur inconnue'
    );

  } finally {
    setChargement(false);
    console.log('6. Fin de la requête');
  }
}


  return (
    <AuthLayout
      gauche={
        <div className="w-full">
          <h1 className="text-5xl font-extrabold leading-tight lg:text-6xl xl:text-7xl">
            Mot de passe oublié ?
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-seashell/90 lg:text-2xl">
            Pas de panique : indiquez votre e-mail et nous vous enverrons un lien pour
            choisir un nouveau mot de passe.
          </p>
        </div>
      }
    >
      <form
        onSubmit={soumettre}
        noValidate
        className="grid w-full max-w-3xl gap-7 rounded-3xl bg-white p-8 shadow-xl md:p-12 lg:min-h-[70vh] lg:content-center lg:p-16"
      >
        <h2 className="text-3xl font-bold text-oxford lg:text-4xl">Réinitialiser le mot de passe</h2>

        {envoye ? (
          <div role="status" className="rounded-lg bg-xhantous/20 p-4 text-oxford">
            Si cette adresse correspond à un compte, un e-mail avec un lien de
            réinitialisation vient d'être envoyé. Pensez à vérifier vos courriers indésirables.
          </div>
        ) : (
          <>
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

            <Button type="submit" disabled={chargement || !email.trim()}>
              {chargement ? 'Envoi...' : 'Envoyer le lien'}
            </Button>
          </>
        )}

        <p className="text-center text-base text-oxford">
          <Link to="/connexion" className="font-semibold text-cardinal underline">
            Retour à la connexion
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}