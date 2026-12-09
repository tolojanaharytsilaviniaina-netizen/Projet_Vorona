import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Projet } from '../../Projets/entities/Projet';
import { Utilisateur } from '../../Clients/entities/Utilisateur';
import { TypeAction } from '../../Projets/entities/Type_action';

@Entity('activite')
@Index('idx_activite_projet', ['idProjet', 'creeLe'])
export class Activite {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ name: 'id_projet', type: 'bigint' })
  idProjet!: string;

  @ManyToOne(() => Projet, { nullable: false })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  // vide = « Système »
  @Column({ name: 'id_auteur', type: 'bigint', nullable: true })
  idAuteur!: string | null;

  @ManyToOne(() => Utilisateur, { nullable: true })
  @JoinColumn({ name: 'id_auteur' })
  auteur!: Utilisateur | null;

  @Column({ name: 'id_type_action', type: 'bigint' })
  idTypeAction!: string;

  @ManyToOne(() => TypeAction, { nullable: false })
  @JoinColumn({ name: 'id_type_action' })
  typeAction!: TypeAction;

  // type + identifiant, sans clé étrangère : le journal survit à ce qu'il décrit
  @Column({ name: 'objet_type', type: 'varchar', length: 50 })
  objetType!: string;

  @Column({ name: 'objet_id', type: 'bigint', nullable: true })
  objetId!: string | null;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;
}