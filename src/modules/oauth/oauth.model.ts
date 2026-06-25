import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('amo_tokens')
export class AmoTokenEntity {
    @PrimaryGeneratedColumn()
    public id: number;

    @Column({ name: 'client_id', unique: true })
    public clientId: string;

    @Column()
    public domain: string;

    @Column({ name: 'access_token', type: 'text', nullable: true })
    public accessToken: string | null;

    @Column({ name: 'refresh_token', type: 'text', nullable: true })
    public refreshToken: string | null;

    @Column({ name: 'expires_at', type: 'timestamp', nullable: true })
    public expiresAt: Date | null;

    @CreateDateColumn({ name: 'created_at' })
    public createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    public updatedAt: Date;
}
