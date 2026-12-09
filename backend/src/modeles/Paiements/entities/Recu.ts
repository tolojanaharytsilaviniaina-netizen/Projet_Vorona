import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Paiement } from './Paiement';

@Entity('recu')
export class Recu {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 30, unique: true })
  numero!: string;

  // 1 paiement <-> 1 reçu
  @Column({ name: 'id_paiement', type: 'uuid', unique: true })
  idPaiement!: string;

  @OneToOne(() => Paiement, { nullable: false })
  @JoinColumn({ name: 'id_paiement' })
  paiement!: Paiement;

  @Column({ name: 'emis_le', type: 'timestamptz', default: () => 'now()' })
  emisLe!: Date;

  @Column({ name: 'chemin_pdf', type: 'varchar', length: 500, nullable: true })
  cheminPdf!: string | null;
}