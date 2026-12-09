import 'reflect-metadata';
import 'dotenv/config';
import { AppDataSource } from './config/data-source';
import { app } from './app';

AppDataSource.initialize()
  .then(() => {
    console.log('Base de données connectée');
    const port = Number(process.env.PORT ?? 3000);
    app.listen(port, () => console.log(`Serveur sur http://localhost:${port}`));
  })
  .catch((err) => {
    console.error('Erreur de connexion :', err);
    process.exit(1);
  });