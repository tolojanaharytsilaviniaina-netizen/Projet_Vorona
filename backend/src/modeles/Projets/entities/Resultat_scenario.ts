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
import { Scenario } from './Scenario';
import { Utilisateur } from '../../Clients/entities/Utilisateur';
import { ResultatTest } from './ResultatTest';

@Entity('resultat_scenario')
@Check(`"resultat" = 'OK' OR "commentaire" IS NOT NULL`)
@Index('idx_resultat_scenario', ['idScenario', 'reponduLe'])
export class ResultatScenario {
  // BIGSERIAL : TypeORM renvoie les bigint sous forme de string
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: string;

  @Column({ name: 'id_scenario', type: 'bigint' })
  idScenario!: string;

  @ManyToOne(() => Scenario, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_scenario' })
  scenario!: Scenario;

  @Column({ type: 'enum', enum: ResultatTest, enumName: 'resultat_test' })
  resultat!: ResultatTest;

  // obligatoire si PROBLEME (F4.4)
  @Column({ type: 'text', nullable: true })
  commentaire!: string | null;

  @Column({ name: 'id_auteur', type: 'bigint' })
  idAuteur!: string;

  @ManyToOne(() => Utilisateur, { nullable: false })
  @JoinColumn({ name: 'id_auteur' })
  auteur!: Utilisateur;

  @CreateDateColumn({ name: 'repondu_le', type: 'timestamptz' })
  reponduLe!: Date;

  // marqué corrigé par l'équipe (F4.5)
  @Column({ name: 'corrige_le', type: 'timestamptz', nullable: true })
  corrigeLe!: Date | null;

  @Column({ name: 'corrige_par', type: 'bigint', nullable: true })
  corrigePar!: string | null;

  @ManyToOne(() => Utilisateur, { nullable: true })
  @JoinColumn({ name: 'corrige_par' })
  correcteur!: Utilisateur | null;
}