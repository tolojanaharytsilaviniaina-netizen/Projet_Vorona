import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('mode_rendez_vous')
export class ModeRendezVous {
  @PrimaryColumn({ type: 'smallint' })
  id!: number;

  @Column({ type: 'varchar', length: 20, unique: true })
  code!: string; 

  @Column({ type: 'varchar', length: 50 })
  nom!: string;
}