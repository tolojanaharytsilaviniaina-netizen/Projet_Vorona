import 'reflect-metadata';
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { AppDataSource } from '../config/data-source';
import { Utilisateur } from '../modeles/Clients/entities/Utilisateur';

async function main() {
  const [email, motDePasse] = process.argv.slice(2);
  if (!email || !motDePasse) {
    console.error('Usage : npx tsx src/scripts/creer-admin.ts email motDePasse');
    process.exit(1);
  }
  await AppDataSource.initialize();
  const repo = AppDataSource.getRepository(Utilisateur);

  await repo.save(
    repo.create({
      numeroUtilisateur: 'UTL001',
      nom: 'Admin',
      prenom: 'Vorona',
      email,
      telephone: null,
      motDePasseHash: await bcrypt.hash(motDePasse, 12),
      idRole: 1,
      idGroupe: null,
      actif: true,
    }),
  );
  console.log('Administrateur créé :', email);
  await AppDataSource.destroy();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});