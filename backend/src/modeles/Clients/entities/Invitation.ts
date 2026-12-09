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
import { Role } from './Role';
import { Utilisateur } from './Utilisateur';

@Entity('invitation')
@Check('"id_role" <> 1') // pas d'invitation pour l'administrateur
@Index('idx_invitation_email', ['email']) // recherches rapides par email
@Index('idx_invitation_utilisateur', ['idUtilisateur'], {
  where: '"id_utilisateur" IS NOT NULL',
})
export class Invitation {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  email!: string;

  // fixé par l'administrateur, jamais par la personne invitée
  @Column({ name: 'id_role', type: 'smallint' })
  idRole!: number;

  @ManyToOne(() => Role, { nullable: false })
  @JoinColumn({ name: 'id_role' })
  role!: Role;

  // compte équipe déjà créé ; vide pour un client
  @Column({ name: 'id_utilisateur', type: 'bigint', nullable: true })
  idUtilisateur!: string | null;

  @ManyToOne(() => Utilisateur, { nullable: true })
  @JoinColumn({ name: 'id_utilisateur' })
  utilisateur!: Utilisateur | null;

  @Column({ name: 'jeton_hash', type: 'varchar', length: 255, unique: true })
  jetonHash!: string;

  @Column({ name: 'expire_le', type: 'timestamptz' })
  expireLe!: Date;

  // usage unique
  @Column({ name: 'utilisee_le', type: 'timestamptz', nullable: true })
  utiliseeLe!: Date | null;

  @Column({ name: 'cree_par', type: 'bigint' })
  creePar!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'cree_par' })
  createur!: Utilisateur;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;
}