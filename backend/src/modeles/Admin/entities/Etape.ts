//CASCADE veut dire « en cascade » : quand tu supprimes (ou modifies) une ligne parente, la base applique automatiquement la même opération aux lignes enfants qui la référencent.
//Unique : c'est eviter le double dans base de donnée 
import {Column,Entity, JoinColumn, ManyToOne,PrimaryGeneratedColumn,Unique,
} from 'typeorm';
import { Projet } from '../../Projets/entities/Projet';

@Entity('etape')
@Unique('uq_etape_projet_ordre', ['idProjet', 'ordre'])
@Unique('uq_etape_projet_id', ['idProjet', 'id'])

export class Etape {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'id_projet', type: 'uuid' })
  idProjet!: string;

  @ManyToOne(() => Projet, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_projet' })
  projet!: Projet;

  @Column({ type: 'varchar', length: 50 })
  nom!: string;

  @Column({ type: 'smallint' })
  ordre!: number;

}