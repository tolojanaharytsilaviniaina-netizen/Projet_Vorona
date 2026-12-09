import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export const ROLE = { ADMIN: 1, CLIENT: 2, EQUIPE: 3 } as const;

declare global {
  namespace Express {
    interface Request {
      utilisateur?: { id: string; role: number };
    }
  }
}

export function authentifie(req: Request, res: Response, next: NextFunction) {
  const entete = req.headers.authorization;
  if (!entete?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Connexion requise' });
  }
  try {
    const p = jwt.verify(entete.slice(7), process.env.JWT_SECRET!) as {
      sub: string;
      role: number;
    };
    req.utilisateur = { id: p.sub, role: p.role };
    next();
  } catch {
    res.status(401).json({ message: 'Session expirée ou invalide' });
  }
}

export const exigeRole =
  (...roles: number[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.utilisateur || !roles.includes(req.utilisateur.role)) {
      return res.status(403).json({ message: 'Accès refusé' });
    }
    next();
  };