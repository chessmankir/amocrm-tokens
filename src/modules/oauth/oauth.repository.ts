import { InjectRepository } from '@nestjs/typeorm';
import { AmoTokenEntity } from './oauth.model';
import { Repository } from 'typeorm';
import { SaveTokenDTO } from './DTO/save-token.dto';

export class OauthRepository {
    constructor(
        @InjectRepository(AmoTokenEntity)
        private readonly repository: Repository<AmoTokenEntity>
    ) {}

    public async saveTokens(dto: SaveTokenDTO): Promise<AmoTokenEntity> {
        await this.repository.upsert(dto, {
            conflictPaths: ['clientId'],
        });

        return this.repository.findOneOrFail({
            where: {
                clientId: dto.clientId,
            },
        });
    }

    public async clearTokens(clientId: string): Promise<void> {
        await this.repository.update(
            { clientId },
            {
                accessToken: null,
                refreshToken: null,
                expiresAt: null,
            }
        );
    }
}
