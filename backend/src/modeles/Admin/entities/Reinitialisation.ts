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
import { Utilisateur } from '../../Clients/entities/Utilisateur';

@Entity('reinitialisation_mot_de_passe')
@Check('"expire_le" > "cree_le"')
@Index('idx_reinit_utilisateur', ['idUtilisateur', 'creeLe'])
@Index('idx_reinit_expiration', ['expireLe'])
export class ReinitialisationMotDePasse {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  // BIGINT : TypeORM renvoie les bigint sous forme de string
  @Column({ name: 'id_utilisateur', type: 'bigint' })
  idUtilisateur!: string;

  @ManyToOne(() => Utilisateur, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_utilisateur' })
  utilisateur!: Utilisateur;

  @Column({ name: 'code_hash', type: 'char', length: 64, unique: true })
  codeHash!: string;

  @Column({ name: 'expire_le', type: 'timestamptz' })
  expireLe!: Date;

  @Column({ name: 'utilise_le', type: 'timestamptz', nullable: true })
  utiliseLe!: Date | null;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;
}