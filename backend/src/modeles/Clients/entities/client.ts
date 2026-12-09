
// import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// @Entity('client')
// export class Client {
//   @PrimaryGeneratedColumn('uuid')
//   id!: string;

//   @Column({ type: 'varchar', length: 80 })
//   nom!: string;

//   @Column({ type: 'varchar', length: 80 })
//   prenom!: string;

//   @Column({ name: 'numero_client', type: 'varchar', length: 20, unique: true })
//   numeroClient!: string;

//   @Column({ type: 'varchar', length: 255, unique: true })
//   email!: string;

//   @Column({
//     name: 'mot_de_passe_hash',
//     type: 'varchar',
//     length: 255,
//     nullable: true,
//     select: false,
//   })
//   motDePasseHash!: string | null;

//   @Column({ type: 'varchar', length: 30, nullable: true })
//   telephone!: string | null;

//   @Column({ type: 'boolean', default: false })
//   actif!: boolean;
// }