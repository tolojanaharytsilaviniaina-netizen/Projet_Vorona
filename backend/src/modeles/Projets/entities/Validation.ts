import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { VersionMaquette } from './Version_maquette';
import { Projet } from './Projet';
import { Utilisateur } from '../../Clients/entities/Utilisateur';
import { DecisionValidation } from './DecisionValidation';

@Entity('validation')
@Check(
  `("id_version_maquette" IS NOT NULL)::int + ("id_projet" IS NOT NULL)::int = 1`,
)
export class Validation {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  // validation d'une maquette (F3.1)
  @Column({ name: 'id_version_maquette', type: 'bigint', nullable: true })
  idVersionMaquette!: string | null;

  @ManyToOne(() => VersionMaquette, { nullable: true })
  @JoinColumn({ name: 'id_version_maquette' })
  versionMaquette!: VersionMaquette | null;

  // ou validation du projet (F3.7)
  @Column({ name: 'id_projet', type: 'bigint', nullable: true })
  idProjet!: string | null;

  @ManyToOne(() => Projet, { nullable: true })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet | null;

  @Column({ name: 'id_auteur', type: 'bigint' })
  idAuteur!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'id_auteur' })
  auteur!: Utilisateur;

  @Column({
    type: 'enum',
    enum: DecisionValidation,
    enumName: 'decision_validation',
  })
  decision!: DecisionValidation;

  @CreateDateColumn({ name: 'valide_le', type: 'timestamptz' })
  valideLe!: Date;
}