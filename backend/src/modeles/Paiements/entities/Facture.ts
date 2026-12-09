import {
  Check,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Projet } from '../../Projets/entities/Projet';
import { DemandeModification } from '../../Projets/entities/Demande_modification';
import { TypeFacture } from './TypeFacture';

@Entity('facture')

//le montant ne peut pas etre 0
@Check(`"montant" > 0`)

//si type = complementaire , alors id_demande_modification ne doit pas etre null
@Check(`"type" <> 'COMPLEMENTAIRE' OR "id_demande_modification" IS NOT NULL`)

@Index('idx_facture_projet', ['idProjet'])

export class Facture {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 30, unique: true })
  numero!: string;

  @Column({ name: 'id_projet', type: 'uuid' })
  idProjet!: string;

  @ManyToOne(() => Projet, { nullable: false })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  @Column({ type: 'enum', enum: TypeFacture, enumName: 'type_facture' })
  type!: TypeFacture;

  // obligatoire si type = COMPLEMENTAIRE
  @Column({ name: 'id_demande_modification', type: 'uuid', nullable: true })
  idDemandeModification!: string | null;

  @ManyToOne(() => DemandeModification, { nullable: true })
  @JoinColumn({ name: 'id_demande_modification' })
  demandeModification!: DemandeModification | null;

  // en ariary
  @Column({ type: 'numeric', precision: 14, scale: 0 })
  montant!: string;

  @Column({ name: 'emise_le', type: 'timestamptz', default: () => 'now()' })
  emiseLe!: Date;

  @Column({ name: 'chemin_pdf', type: 'varchar', length: 500, nullable: true })
  cheminPdf!: string | null;
}