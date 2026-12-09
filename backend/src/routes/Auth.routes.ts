import { Router } from 'express';
import { authController } from '../controllers/cliebts/auth.controllers';
import { authentifie } from '../middlewares/auth';
const router = Router();

router.post('/connexion', authController.connexion);
router.post('/mot-de-passe-oublie', authController.motDePasseOublie);
router.post('/reinitialiser-mot-de-passe', authController.reinitialiserMotDePasse);


router.get('/profil', authentifie, authController.profil);
export default router; 