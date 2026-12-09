import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Service } from './service';
import { Utilisateur } from '../../Clients/entities/Utilisateur';

export enum EtatProjet {
  PAS_COMMENCE = 'PAS_COMMENCE',
  En_COURS = 'En_COURS',
   PRET_A_TESTER = 'PRET_A_TESTER',
   TERMINE = 'TERMINE',
}

@Entity('projet')
@Check('"date_debut" IS NULL OR "date_fin" >= "date_debut"')
export class Projet {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ name: 'numero_projet', type: 'varchar', length: 20, unique: true })
  numeroProjet!: string;

  @Column({ name: 'nom_projet', type: 'varchar', length: 150 })
  nomProjet!: string;

  @Column({ name: 'id_service', type: 'smallint' })
  idService!: number;

  @ManyToOne(() => Service, { nullable: false })
  @JoinColumn({ name: 'id_service' })
  service!: Service;

  @Column({ name: 'id_client', type: 'bigint' })
  idClient!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'id_client' })
  client!: Utilisateur;

  // vide tant que l'acompte n'est pas reçu
  @Column({ name: 'date_debut', type: 'date', nullable: true })
  dateDebut!: string | null;

  // l'échéance
  @Column({ name: 'date_fin', type: 'date' })
  dateFin!: string;

  @Column({ name: 'lien_preprod', type: 'varchar', length: 500, nullable: true })
  lienPreprod!: string | null;

  @Column({ name: 'preprod_maj_le', type: 'timestamptz', nullable: true })
  preprodMajLe!: Date | null;

  @Column({
    type: 'enum',
    enum: EtatProjet,
    enumName: 'etat_projet',
    default: EtatProjet.PAS_COMMENCE,
  })
  etat!: EtatProjet;

  @Column({ name: 'marque_pret_le', type: 'timestamptz', nullable: true })
  marquePretLe!: Date | null;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;
}