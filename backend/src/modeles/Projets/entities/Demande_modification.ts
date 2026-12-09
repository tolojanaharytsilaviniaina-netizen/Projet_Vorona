import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Projet } from './Projet';
import { Utilisateur } from '../../Clients/entities/Utilisateur';
import { StatutDemande } from './StatutDemande';

@Entity('demande_modification')
export class DemandeModification {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ name: 'id_projet', type: 'bigint' })
  idProjet!: string;

  @ManyToOne(() => Projet, { nullable: false })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  @Column({ name: 'id_auteur', type: 'bigint' })
  idAuteur!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'id_auteur' })
  auteur!: Utilisateur;

  @Column({ type: 'text' })
  description!: string;

  @Column({
    type: 'enum',
    enum: StatutDemande,
    enumName: 'statut_demande',
    default: StatutDemande.SOUMISE,
  })
  statut!: StatutDemande;

  @CreateDateColumn({ name: 'soumise_le', type: 'timestamptz' })
  soumiseLe!: Date;
}