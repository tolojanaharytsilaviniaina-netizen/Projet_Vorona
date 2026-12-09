import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { DemandeModification } from '../../Projets/entities/Demande_modification';
import { Equipe } from '../../Clients/entities/Equipe';

@Entity('chiffrage')
@Check(`"cout" >= 0`)
@Check(`"delai_jours" >= 0`)
@Check(`"decision" IN ('ACCEPTEE', 'REFUSEE')`)
export class Chiffrage {
    
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'id_demande', type: 'uuid', unique: true })
  idDemande!: string;

  @OneToOne(() => DemandeModification, { nullable: false })
  @JoinColumn({ name: 'id_demande' })
  demande!: DemandeModification;

  @Column({ type: 'numeric', precision: 14, scale: 0 })
  cout!: string;

  @Column({ name: 'delai_jours', type: 'smallint' })
  delaiJours!: number;

  @Column({ name: 'chiffre_par', type: 'uuid' })
  chiffrePar!: string;

  @ManyToOne(() => Equipe, { nullable: false })
  @JoinColumn({ name: 'chiffre_par' })
  chiffreur!: Equipe;

  @CreateDateColumn({ name: 'chiffre_le', type: 'timestamptz' })
  chiffreLe!: Date;

  // ACCEPTEE ou REFUSEE ; vide tant que le client n'a pas décidé
  @Column({ type: 'varchar', length: 10, nullable: true })
  decision!: 'ACCEPTEE' | 'REFUSEE' | null;

  @Column({ name: 'decide_le', type: 'timestamptz', nullable: true })
  decideLe!: Date | null;
}