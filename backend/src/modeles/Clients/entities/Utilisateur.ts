import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Role } from './Role';
import { GroupeEquipe } from './groupe_equipe'; 

@Entity('utilisateur')
export class Utilisateur {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ name: 'numero_utilisateur', type: 'varchar', length: 20, unique: true })
  numeroUtilisateur!: string; // UTL001

  @Column({ type: 'varchar', length: 80 })
  nom!: string;

  @Column({ type: 'varchar', length: 80 })
  prenom!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  telephone!: string | null;

  // haché ; vide avant activation (F1.16)
  @Column({ name: 'mot_de_passe_hash', type: 'varchar', length: 255, nullable: true, select: false })
  motDePasseHash!: string | null;

  @Column({ name: 'id_role', type: 'smallint' })
  idRole!: number;

  @ManyToOne(() => Role, { nullable: false })
  @JoinColumn({ name: 'id_role' })
  role!: Role;

  // seulement pour l'équipe
  @Column({ name: 'id_groupe', type: 'bigint', nullable: true })
  idGroupe!: string | null;

  @ManyToOne(() => GroupeEquipe, { nullable: true })
  @JoinColumn({ name: 'id_groupe' })
  groupe!: GroupeEquipe | null;

  @Column({ type: 'boolean', default: false })
  actif!: boolean;

  @CreateDateColumn({ name: 'cree_le', type: 'timestamptz' })
  creeLe!: Date;
}