import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('type_paiement')
export class TypePaiement {
  @PrimaryColumn({ type: 'smallint' })
  id!: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  nom!: string;   // ACOMPTE, SOLDE, COMPLEMENTAIRE...
}