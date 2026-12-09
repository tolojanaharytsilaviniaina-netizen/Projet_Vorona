import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Projet } from '../Projets/entities/Projet';
import { Utilisateur } from '../Clients/entities/Utilisateur';
import { ModeRendezVous } from './Mode_Rendez_vous';

@Entity('rendez_vous')
@Index('idx_rendez_vous_projet', ['idProjet', 'debut'])
@Index('un_rdv_actif', ['idProjet'], { unique: true, where: '"annule" = FALSE' })
export class RendezVous {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ name: 'id_projet', type: 'bigint' })
  idProjet!: string;

  @ManyToOne(() => Projet, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  @Column({ name: 'id_mode', type: 'smallint' })
  idMode!: number;

  @ManyToOne(() => ModeRendezVous, { nullable: false })
  @JoinColumn({ name: 'id_mode' })
  mode!: ModeRendezVous;

  // lien de visio, vide à l'agence
  @Column({ type: 'varchar', length: 500, nullable: true })
  lien!: string | null;

  @Column({ type: 'timestamptz' })
  debut!: Date;

  @Column({ type: 'boolean', default: false })
  annule!: boolean;

  @Column({ name: 'cree_par', type: 'bigint' })
  creePar!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'cree_par' })
  createur!: Utilisateur;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;
}