import { Router } from 'express';
import { authController } from '../controllers/cliebts/auth.controllers';
import { authentifie } from '../middlewares/auth';
const router = Router();

router.post('/connexion', authController.connexion);
router.get('/profil', authentifie, authController.profil);

export default router; 