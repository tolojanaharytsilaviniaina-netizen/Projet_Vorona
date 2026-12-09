import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Projet } from '../../Projets/entities/Projet';
import { Utilisateur } from '../../Clients/entities/Utilisateur';
import { VersionMaquette } from '../../Projets/entities/Version_maquette';

@Entity('maquette')
export class Maquette {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ name: 'id_projet', type: 'bigint' })
  idProjet!: string;

  @ManyToOne(() => Projet, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  @Column({ type: 'varchar', length: 150 })
  titre!: string;

  @Column({ name: 'cree_par', type: 'bigint' })
  creePar!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'cree_par' })
  createur!: Utilisateur;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;

  @OneToMany(() => VersionMaquette, (version) => version.maquette)
  versions!: VersionMaquette[];
}