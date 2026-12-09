import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Equipe } from './Equipe';

@Entity('groupe_equipe')
export class GroupeEquipe {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'numero_groupe', type: 'varchar', length: 20, unique: true })
  numeroGroupe!: string;

  @Column({ type: 'varchar', length: 100 })
  nom!: string;

  @OneToMany(() => Equipe, (equipe: Equipe) => equipe.groupe)
  equipes!: Equipe[];
}