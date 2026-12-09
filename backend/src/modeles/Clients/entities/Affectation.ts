import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { Projet } from '../../Projets/entities/Projet';
import { Equipe } from './Equipe';

export enum RoleProjet {
  MAQUETTES = 'MAQUETTES',
  FRONTEND = 'FRONTEND',
  BACKEND = 'BACKEND',
  RESPONSABLE = 'RESPONSABLE',
}

@Entity('affectation')
export class Affectation {
  @PrimaryColumn({ name: 'id_projet', type: 'uuid' })
  idProjet!: string;

  @PrimaryColumn({ name: 'id_equipe', type: 'uuid' })
  idEquipe!: string;

  @ManyToOne(() => Projet, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  @ManyToOne(() => Equipe, { nullable: false })
  @JoinColumn({ name: 'id_equipe' })
  equipe!: Equipe;

  @Column({ name: 'role_projet', type: 'enum', enum: RoleProjet })
  roleProjet!: RoleProjet;
}