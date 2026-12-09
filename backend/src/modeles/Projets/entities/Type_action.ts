import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('type_action')
export class TypeAction {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  nom!: string;
}