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
import { Maquette } from '../../Projets/entities/Maquette';

@Entity('version_maquette')
@Unique('uq_version_maquette_numero', ['idMaquette', 'numero'])
@Check(`"type_mime" IN ('image/png', 'image/jpeg')`)
export class VersionMaquette {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'id_maquette', type: 'uuid' })
  idMaquette!: string;

  @ManyToOne(() => Maquette, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_maquette' })
  maquette!: Maquette;

  // V1, V2, V3
  @Column({ type: 'smallint' })
  numero!: number;

  @Column({ name: 'chemin_fichier', type: 'varchar', length: 500 })
  cheminFichier!: string;

  @Column({ name: 'type_mime', type: 'varchar', length: 20 })
  typeMime!: string;

  @Column({ name: 'taille_octets', type: 'int' })
  tailleOctets!: number;

  @CreateDateColumn({ name: 'publiee_le', type: 'timestamptz' })
  publieeLe!: Date;
}