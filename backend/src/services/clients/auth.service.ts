import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { IsNull, MoreThan } from 'typeorm';
import { Utilisateur } from '../../modeles/Clients/entities/Utilisateur';
import { ReinitialisationMotDePasse } from '../../modeles/Admin/entities/Reinitialisation';
import { AppDataSource } from '../../config/data-source';
import { envoyerLienReinitialisation } from '../emailService';

const repo = () => AppDataSource.getRepository(Utilisateur);
const reinitRepo = () => AppDataSource.getRepository(ReinitialisationMotDePasse);

// On ne stocke jamais le token tel quel, seulement son empreinte
const sha256 = (v: string) => crypto.createHash('sha256').update(v).digest('hex');

export class ErreurHttp extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export const authService = {
  async connexion(email: string, motDePasse: string) {
    // le hash est en select:false, on le demande explicitement
    const u = await repo()
      // alias u pour utilisateur
      .createQueryBuilder('u')
      .addSelect('u.motDePasseHash')
      .where('LOWER(u.email) = LOWER(:email)', { email })
      .getOne();

    // même message dans tous les cas : on ne révèle pas si l'email existe
    const invalide = new ErreurHttp(401, 'Email ou mot de passe incorrect');
    if (!u || !u.actif || !u.motDePasseHash) throw invalide;

    const ok = await bcrypt.compare(motDePasse, u.motDePasseHash);
    if (!ok) throw invalide;

    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error('JWT_SECRET manquant dans le .env');

    const token = jwt.sign({ sub: u.id, role: u.idRole }, secret, {
      expiresIn: (process.env.JWT_EXPIRES_IN ?? '1d') as SignOptions['expiresIn'],
    });

    return {
      token,
      utilisateur: {
        id: u.id,
        numero: u.numeroUtilisateur,
        nom: u.nom,
        prenom: u.prenom,
        email: u.email,
        idRole: u.idRole,
      },
    };
  },

  async profil(id: string) {
    const u = await repo().findOneBy({ id });
    if (!u) throw new ErreurHttp(404, 'Utilisateur introuvable');
    return u;
  },

  // ---------- Mot de passe oublié ----------

  async demanderReinitialisation(email: string) {
    const u = await repo()
      .createQueryBuilder('u')
      .where('LOWER(u.email) = LOWER(:email)', { email })
      .getOne();

      console.log('UTILISATEUR TROUVÉ :', !!u);
      console.log('UTILISATEUR ACTIF :', !!u?.actif);

    // Compte inconnu ou désactivé : on ne fait rien, et la réponse reste la même
    if (!u || !u.actif) return;

    // Anti-spam : pas plus d'une demande par minute et par utilisateur
    // 60s  de demande d'eamail
    const recente = await reinitRepo().findOne({
      where: { idUtilisateur: u.id, creeLe: MoreThan(new Date(Date.now() - 60_000)) },
    });
    if (recente) return;

    // Les anciens liens non utilisés deviennent invalides
    await reinitRepo().update(
      { idUtilisateur: u.id, utiliseLe: IsNull() },
      { utiliseLe: new Date() },
    );

    // creer une nouvelle demande de reinitialisation (avec le roken)
    const token = crypto.randomBytes(32).toString('hex');
    await reinitRepo().save(
      reinitRepo().create({
        idUtilisateur: u.id,
        codeHash: sha256(token),
        expireLe: new Date(Date.now() + 60 * 60 * 1000), // 1 heure
      }),
    );

console.log('FRONT_URL =', process.env.FRONT_URL);
const lien = `${process.env.FRONT_URL}/reinitialiser-mot-de-passe?token=${token}`;
    // En développement : le lien s'affiche dans le terminal (utile sans Gmail)
    if (process.env.NODE_ENV !== 'production') {
      console.log('Lien de réinitialisation (test) :', lien);
    }

  
console.log('TENTATIVE ENVOI EMAIL À :', u.email);

try {
  const resultat = await envoyerLienReinitialisation(u.email, lien);
  console.log('EMAIL ENVOYÉ :', resultat.messageId);
} catch (err) {
  console.error("ÉCHEC ENVOI EMAIL :", err);
  throw err;
}
  },

  async reinitialiser(token: string, motDePasse: string) {
    const hash = await bcrypt.hash(motDePasse, 12);

    await AppDataSource.transaction(async (em) => {
      const demande = await em.findOne(ReinitialisationMotDePasse, {
        where: {
          codeHash: sha256(token),
          utiliseLe: IsNull(),
          expireLe: MoreThan(new Date()),
        },
      });
      if (!demande) throw new ErreurHttp(400, 'Lien invalide ou expiré');

      await em.update(Utilisateur, { id: demande.idUtilisateur }, { motDePasseHash: hash });
      await em.update(ReinitialisationMotDePasse, { id: demande.id }, { utiliseLe: new Date() });
    });
  },
};