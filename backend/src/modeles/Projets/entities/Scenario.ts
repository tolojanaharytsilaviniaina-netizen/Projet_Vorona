import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Projet } from './Projet';
import { ResultatScenario } from './Resultat_scenario';

@Entity('scenario')
@Index('idx_scenario_projet', ['idProjet', 'ordre'])
export class Scenario {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'id_projet', type: 'uuid' })
  idProjet!: string;

  @ManyToOne(() => Projet, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  @Column({ type: 'varchar', length: 150 })
  titre!: string;

  @Column({ name: 'action_a_faire', type: 'text' })
  actionAFaire!: string;

  @Column({ name: 'resultat_attendu', type: 'text' })
  resultatAttendu!: string;

  @Column({ type: 'smallint', default: 0 })
  ordre!: number;

  @OneToMany(() => ResultatScenario, (resultat) => resultat.scenario)
  resultats!: ResultatScenario[];
}