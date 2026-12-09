import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Utilisateur } from '../../Clients/entities/Utilisateur';
import { Projet } from './Projet';

@Entity('notification')
@Index('idx_notification_destinataire', ['idDestinataire', 'lue', 'creeLe'])
export class Notification {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ name: 'id_destinataire', type: 'bigint' })
  idDestinataire!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'id_destinataire' })
  destinataire!: Utilisateur;

  @Column({ name: 'id_projet', type: 'bigint', nullable: true })
  idProjet!: string | null;

  @ManyToOne(() => Projet, { nullable: true })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet | null;

  @Column({ type: 'varchar', length: 50 })
  type!: string;

  @Column({ type: 'text' })
  message!: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  lien!: string | null;

  @Column({ type: 'boolean', default: false })
  lue!: boolean;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;
}