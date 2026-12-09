import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('mode_paiement')
export class ModePaiement {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  nom!: string;
}