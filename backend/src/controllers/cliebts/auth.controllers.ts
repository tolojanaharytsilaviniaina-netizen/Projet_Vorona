import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { authService } from '../../services/clients/auth.service';

// les données ont besoin de vérification avant d'être envoyées au service : zod
const schemaConnexion = z.object({
  email: z.string().email(),
  motDePasse: z.string().min(1),
});

const schemaOubli = z.object({
  email: z.string().email(),
});

const schemaReinit = z.object({
  token: z.string().min(1),
  motDePasse: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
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

  async motDePasseOublie(req: Request, res: Response, next: NextFunction) {
    try {
      const donnees = schemaOubli.safeParse(req.body);
       console.log('DEMANDE DE MOT DE PASSE OUBLIÉ REÇUE');

      if (!donnees.success) {
        return res.status(400).json({ message: 'Adresse e-mail invalide' });
      }
      await authService.demanderReinitialisation(donnees.data.email);

      // Même réponse que le compte existe ou non
      res.json({ message: "Si ce compte existe, un e-mail vient d'être envoyé." });
    } catch (e) {
      next(e);
    }
  },

  async reinitialiserMotDePasse(req: Request, res: Response, next: NextFunction) {
    try {
      const donnees = schemaReinit.safeParse(req.body);
      if (!donnees.success) {
        return res.status(400).json({ message: donnees.error.issues[0]?.message ?? 'Données invalides' });
      }
      await authService.reinitialiser(donnees.data.token, donnees.data.motDePasse);
      res.json({ message: 'Mot de passe modifié.' });
    } catch (e) {
      next(e);
    }
  },
};