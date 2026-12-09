import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { GroupeEquipe } from './groupe_equipe';

@Entity('equipe')
export class Equipe {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'id_groupe', type: 'uuid' })
  idGroupe!: string;

  @ManyToOne(() => GroupeEquipe, (groupe) => groupe.equipes, {
    nullable: false,
  })
  @JoinColumn({ name: 'id_groupe' })
  groupe!: GroupeEquipe;

  @Column({ type: 'varchar', length: 80 })
  nom!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string;
}