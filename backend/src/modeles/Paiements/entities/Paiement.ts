import {
  Check,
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
import { Facture } from './Facture';
import { ModePaiement } from './Mode_paiements';
import { TypePaiement } from './TypePaiement';
import { StatutPaiement } from '../../Paiements/entities/StatutPaiement ';
@Entity('paiement')
@Check('"montant" > 0')
@Check('"id_type_paiement" <> 1 OR "id_facture" IS NULL') // 1 = ACOMPTE : pas de facture
@Check(`"statut" <> 'ANNULE' OR "annule_motif" IS NOT NULL`)
@Index('idx_paiement_projet', ['idProjet'])
// Un seul acompte payé par projet
@Index('un_acompte_paye', ['idProjet'], {
  unique: true,
  where: `"id_type_paiement" = 1 AND "statut" = 'PAYE'`,
})
export class Paiement {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ name: 'id_projet', type: 'bigint' })
  idProjet!: string;

  @ManyToOne(() => Projet, { nullable: false })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  // vide pour l'acompte (reçu seulement)
  @Column({ name: 'id_facture', type: 'bigint', nullable: true })
  idFacture!: string | null;

  @ManyToOne(() => Facture, { nullable: true })
  @JoinColumn({ name: 'id_facture' })
  facture!: Facture | null;

  @Column({ name: 'id_mode_paiement', type: 'smallint' })
  idModePaiement!: number;

  @ManyToOne(() => ModePaiement, { nullable: false })
  @JoinColumn({ name: 'id_mode_paiement' })
  modePaiement!: ModePaiement;

  @Column({ name: 'id_type_paiement', type: 'smallint' })
  idTypePaiement!: number;

  @ManyToOne(() => TypePaiement, { nullable: false })
  @JoinColumn({ name: 'id_type_paiement' })
  typePaiement!: TypePaiement;

  // en ariary
  @Column({ type: 'numeric', precision: 14, scale: 0 })
  montant!: string;

  @Column({
    type: 'enum',
    enum: StatutPaiement,
    enumName: 'statut_paiement',
    default: StatutPaiement.EN_ATTENTE,
  })
  statut!: StatutPaiement;

  // acompte hors plateforme (F6.1)
  @Column({ name: 'encaisse_par', type: 'bigint', nullable: true })
  encaissePar!: string | null;

  @ManyToOne(() => Utilisateur, { nullable: true })
  @JoinColumn({ name: 'encaisse_par' })
  encaisseur!: Utilisateur | null;

  @Column({ name: 'paye_le', type: 'timestamptz', nullable: true })
  payeLe!: Date | null;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;

  @Column({ name: 'annule_motif', type: 'text', nullable: true })
  annuleMotif!: string | null;

  @Column({ name: 'annule_le', type: 'timestamptz', nullable: true })
  annuleLe!: Date | null;

  @Column({ name: 'annule_par', type: 'bigint', nullable: true })
  annulePar!: string | null;

  @ManyToOne(() => Utilisateur, { nullable: true })
  @JoinColumn({ name: 'annule_par' })
  annuleur!: Utilisateur | null;
}