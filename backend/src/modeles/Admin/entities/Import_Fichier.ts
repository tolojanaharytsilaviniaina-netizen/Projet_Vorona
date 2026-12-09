import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Projet } from '../../Projets/entities/Projet';
import { Utilisateur } from '../../Clients/entities/Utilisateur';
import { TypeImport } from './TypeImport';

@Entity('import_fichier')
export class ImportFichier {
  
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  // vide pour un devis qui crée le projet
  @Column({ name: 'id_projet', type: 'bigint', nullable: true })
  idProjet!: string | null;

  @ManyToOne(() => Projet, { nullable: true })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet | null;

  @Column({ type: 'enum', enum: TypeImport, enumName: 'type_import' })
  type!: TypeImport;

  @Column({ name: 'nom_fichier', type: 'varchar', length: 255 })
  nomFichier!: string;

  @Column({ name: 'id_auteur', type: 'bigint' })
  idAuteur!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'id_auteur' })
  auteur!: Utilisateur;

  @Column({ name: 'nb_creees', type: 'int', default: 0 })
  nbCreees!: number;

  @Column({ name: 'nb_mises_a_jour', type: 'int', default: 0 })
  nbMisesAJour!: number;

  @Column({ name: 'nb_archivees', type: 'int', default: 0 })
  nbArchivees!: number;

  @Column({ name: 'nb_erreurs', type: 'int', default: 0 })
  nbErreurs!: number;

  @CreateDateColumn({ name: 'importe_le', type: 'timestamptz' })
  importeLe!: Date;
}