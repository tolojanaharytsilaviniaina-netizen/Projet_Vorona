import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { authService } from '../../services/clients/auth.service';

// les donneé on beosin d everification avant les envoyer au service : zod
const schemaConnexion = z.object({
  email: z.string().email(),
  motDePasse: z.string().min(1),
});

export const authController = {

  async connexion(req: Request, res: Response, next: NextFunction) {
    try {

      const donnees = schemaConnexion.safeParse(req.body);
      if (!donnees.success) {
        return res.status(400).json({ message: 'Email ou mot de passe invalide' });
      }
      res.json(await authService.connexion(donnees.data.email, donnees.data.motDePasse));
    } catch (e) {
      next(e);
    }
  },

  async profil(req: Request, res: Response, next: NextFunction) {
    try {
      res.json(await authService.profil(req.utilisateur!.id));
    } catch (e) {
      next(e);
    }
  },
};