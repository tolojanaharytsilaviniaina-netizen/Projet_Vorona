// import { useState, type FormEvent } from 'react';
// import { Button } from './Button';
// import { ChampTexte } from './ChampTexte';
// import { api } from '../../../api'; // adapte si ton api est ailleurs

// export function FormulaireOubli({ onRetour }: { onRetour: () => void }) {
//   const [email, setEmail] = useState('');
//   const [envoye, setEnvoye] = useState(false);
//   const [erreur, setErreur] = useState('');
//   const [chargement, setChargement] = useState(false);

//   async function soumettre(e: FormEvent) {
//     e.preventDefault();
//     setErreur('');
//     setChargement(true);
//     try {
//       await api('/auth/mot-de-passe-oublie', {
//         method: 'POST',
//         body: JSON.stringify({ email: email.trim() }),
//       });
//       setEnvoye(true);
//     } catch (err) {
//       setErreur(err instanceof Error ? err.message : 'Erreur inconnue');
//     } finally {
//       setChargement(false);
//     }
//   }

//   return (
//     <form
//       onSubmit={soumettre}
//       noValidate
//       className="grid w-full max-w-3xl gap-7 rounded-3xl bg-white p-8 shadow-xl md:p-12 lg:min-h-[70vh] lg:content-center lg:p-16"
//     >
//       <h2 className="text-3xl font-bold text-oxford lg:text-4xl">Mot de passe oublié ?</h2>

//       {envoye ? (
//         <div role="status" className="rounded-lg bg-xhantous/20 p-4 text-oxford">
//           Si cette adresse correspond à un compte, un e-mail avec un lien de
//           réinitialisation vient d'être envoyé. Pensez à vérifier vos courriers indésirables.
//         </div>
//       ) : (
//         <>
//           <p className="text-oxford/80">
//             Indiquez votre e-mail : nous vous enverrons un lien pour choisir un nouveau mot de passe.
//           </p>

//           {erreur && (
//             <div role="alert" className="rounded-lg bg-cardinal/10 p-3 text-sm text-cardinal">
//               {erreur}
//             </div>
//           )}

//           <ChampTexte
//             id="email-oubli"
//             label="E-mail"
//             type="email"
//             autoComplete="username"
//             placeholder="nom@exemple.com"
//             value={email}
//             onChange={setEmail}
//           />

//           <Button type="submit" disabled={chargement || !email.trim()}>
//             {chargement ? 'Envoi...' : 'Envoyer le lien'}
//           </Button>
//         </>
//       )}

//       <button
//         type="button"
//         onClick={onRetour}
//         className="text-center text-sm font-semibold text-cardinal underline"
//       >
//         Retour à la connexion
//       </button>
//     </form>
//   );
// }