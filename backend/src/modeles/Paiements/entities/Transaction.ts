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
import { Paiement } from './Paiement';

@Entity('transaction')
@Check(`"montant" > 0`)


@Index('idx_transaction_paiement', ['idPaiement'])

export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'id_paiement', type: 'uuid' })
  idPaiement!: string;

  @ManyToOne(() => Paiement, { nullable: false })
  @JoinColumn({ name: 'id_paiement' })
  paiement!: Paiement;

  // référence du prestataire (MVola, banque...), unique si renseignée
  @Column({ type: 'varchar', length: 100, unique: true, nullable: true })
  reference!: string | null;

  @Column({ type: 'numeric', precision: 14, scale: 0 })
  montant!: string;

  @Column({ type: 'varchar', length: 30 })
  statut!: string;

  @Column({ type: 'text', nullable: true })
  message!: string | null;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;
}