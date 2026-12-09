import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { Utilisateur } from '../../modeles/Clients/entities/Utilisateur';
import { AppDataSource } from '../../config/data-source';


const repo = () => AppDataSource.getRepository(Utilisateur);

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
};