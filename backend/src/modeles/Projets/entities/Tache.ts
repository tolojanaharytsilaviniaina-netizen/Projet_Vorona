import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  Unique,
} from 'typeorm';
import { Projet } from './Projet';
import { Etape } from '../../Admin/entities/Etape';
import { Affectation } from '../../Clients/entities/Affectation';
import { StatutTache } from '../../Projets/entities/StatusTache';

@Entity('tache')
@Unique('uq_tache_projet_identifiant', ['idProjet', 'identifiantImport'])
export class Tache {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'id_projet', type: 'uuid' })
  idProjet!: string;

  @ManyToOne(() => Projet, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  @Column({ name: 'identifiant_import', type: 'varchar', length: 30 })
  identifiantImport!: string;

  @Column({ name: 'id_etape', type: 'uuid' })
  idEtape!: string;

  // clé étrangère composite : (id_projet, id_etape) -> etape(id_projet, id)
  @ManyToOne(() => Etape, { nullable: false })
  @JoinColumn([
    { name: 'id_projet', referencedColumnName: 'idProjet' },
    { name: 'id_etape', referencedColumnName: 'id' },
  ])
  etape!: Etape;

  @Column({ type: 'varchar', length: 255 })
  libelle!: string;

  // équipe responsable (doit être affectée au projet)
  @Column({ name: 'id_responsable', type: 'uuid', nullable: true })
  idResponsable!: string | null;

  // clé étrangère composite : (id_projet, id_responsable) -> affectation(id_projet, id_equipe)
  @ManyToOne(() => Affectation, { nullable: true })
  @JoinColumn([
    { name: 'id_projet', referencedColumnName: 'idProjet' },
    { name: 'id_responsable', referencedColumnName: 'idEquipe' },
  ])
  responsable!: Affectation | null;

  @Column({
    type: 'enum',
    enum: StatutTache,
    enumName: 'statut_tache',
    default: StatutTache.A_FAIRE,
  })
  statut!: StatutTache;

  @Column({ name: 'visible_client', type: 'boolean', default: false })
  visibleClient!: boolean;

  @Column({ type: 'boolean', default: false })
  archivee!: boolean;

  @UpdateDateColumn({ name: 'maj_le', type: 'timestamptz' })
  majLe!: Date;
}