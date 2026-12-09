// import { useState, type FormEvent } from 'react';
// import { Button } from './Button';
// import { ChampTexte } from './ChampTexte';
// import { api } from '../../../api'; // adapte si ton api est ailleurs

// interface Props {
//   token: string;
//   onTermine: () => void;
// }

// export function FormulaireReinitialisation({ token, onTermine }: Props) {
//   const [motDePasse, setMotDePasse] = useState('');
//   const [confirmation, setConfirmation] = useState('');
//   const [erreur, setErreur] = useState('');
//   const [chargement, setChargement] = useState(false);

//   async function soumettre(e: FormEvent) {
//     e.preventDefault();
//     setErreur('');

//     if (motDePasse.length < 8) {
//       setErreur('Le mot de passe doit contenir au moins 8 caractères.');
//       return;
//     }
//     if (motDePasse !== confirmation) {
//       setErreur('Les deux mots de passe ne sont pas identiques.');
//       return;
//     }

//     setChargement(true);
//     try {
//       await api('/auth/reinitialiser-mot-de-passe', {
//         method: 'POST',
//         body: JSON.stringify({ token, motDePasse }),
//       });
//       onTermine();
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
//       <h2 className="text-3xl font-bold text-oxford lg:text-4xl">Nouveau mot de passe</h2>

//       {erreur && (
//         <div role="alert" className="rounded-lg bg-cardinal/10 p-3 text-sm text-cardinal">
//           {erreur}
//         </div>
//       )}

//       <ChampTexte
//         id="nouveau-mdp"
//         label="Nouveau mot de passe"
//         type="password"
//         autoComplete="new-password"
//         value={motDePasse}
//         onChange={setMotDePasse}
//       />
//       <ChampTexte
//         id="confirmation-mdp"
//         label="Confirmation"
//         type="password"
//         autoComplete="new-password"
//         value={confirmation}
//         onChange={setConfirmation}
//       />

//       <Button type="submit" disabled={chargement}>
//         {chargement ? 'Enregistrement...' : 'Enregistrer'}
//       </Button>
//     </form>
//   );
// }