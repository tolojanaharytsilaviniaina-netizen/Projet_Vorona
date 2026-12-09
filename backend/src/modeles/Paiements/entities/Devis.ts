import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Projet } from '../../Projets/entities/Projet';
import { ImportFichier } from '../../Admin/entities/Import_Fichier';
import { Utilisateur } from '../../Clients/entities/Utilisateur';

@Entity('devis')
@Check('"montant_total" > 0')
@Check('"taux_acompte" BETWEEN 30 AND 50')
export class Devis {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ type: 'varchar', length: 30, unique: true })
  numero!: string;

  // 1 devis <-> 1 projet
  @Column({ name: 'id_projet', type: 'bigint', unique: true })
  idProjet!: string;

  @OneToOne(() => Projet, { nullable: false })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  // en ariary
  @Column({ name: 'montant_total', type: 'numeric', precision: 14, scale: 0 })
  montantTotal!: string;

  @Column({ name: 'taux_acompte', type: 'numeric', precision: 5, scale: 2 })
  tauxAcompte!: string;

  // colonnes calculées par la base : lecture seule
   // colonnes calculées par la base : lecture seule
  @Column({
    name: 'montant_acompte',
    type: 'numeric',
    precision: 14,
    scale: 0,
    asExpression: 'round("montant_total" * "taux_acompte" / 100)',
    generatedType: 'STORED',
  })
  montantAcompte!: string;

  @Column({
    name: 'montant_solde',
    type: 'numeric',
    precision: 14,
    scale: 0,
    asExpression: '"montant_total" - round("montant_total" * "taux_acompte" / 100)',
    generatedType: 'STORED',
  })
  montantSolde!: string;



  @Column({ type: 'date' })
  echeance!: string;

  @Column({ name: 'id_import', type: 'bigint', nullable: true })
  idImport!: string | null;

  @ManyToOne(() => ImportFichier, { nullable: true })
  @JoinColumn({ name: 'id_import' })
  import!: ImportFichier | null;

  @Column({ name: 'cree_par', type: 'bigint' })
  creePar!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'cree_par' })
  createur!: Utilisateur;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;
}