import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { VersionMaquette } from './Version_maquette';
import { Utilisateur } from '../../Clients/entities/Utilisateur';
import { StatutCommentaire } from './StatutCommentaire';

@Entity('commentaire')
@Unique('uq_commentaire_version_numero', ['idVersion', 'numero'])
@Check('"pos_x_pct" BETWEEN 0 AND 100')
@Check('"pos_y_pct" BETWEEN 0 AND 100')
export class Commentaire {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ name: 'id_version', type: 'bigint' })
  idVersion!: string;

  @ManyToOne(() => VersionMaquette, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_version' })
  version!: VersionMaquette;

  // numéro de la pastille
  @Column({ type: 'smallint' })
  numero!: number;

  @Column({ name: 'id_auteur', type: 'bigint' })
  idAuteur!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'id_auteur' })
  auteur!: Utilisateur;

  // position en % de l'image
  @Column({ name: 'pos_x_pct', type: 'numeric', precision: 5, scale: 2 })
  posXPct!: string;

  @Column({ name: 'pos_y_pct', type: 'numeric', precision: 5, scale: 2 })
  posYPct!: string;

  @Column({ type: 'text' })
  texte!: string;

  @Column({
    type: 'enum',
    enum: StatutCommentaire,
    enumName: 'statut_commentaire',
    default: StatutCommentaire.A_TRAITER,
  })
  statut!: StatutCommentaire;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;

  @Column({ name: 'traite_le', type: 'timestamptz', nullable: true })
  traiteLe!: Date | null;

  @Column({ name: 'traite_par', type: 'bigint', nullable: true })
  idTraitePar!: string | null;

  @ManyToOne(() => Utilisateur, { nullable: true })
  @JoinColumn({ name: 'traite_par' })
  traitePar!: Utilisateur | null;
}