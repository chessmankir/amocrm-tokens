import { Module } from '@nestjs/common';
import { OAuthController } from './oauth.controller';
import { OAuthService } from './oauth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AmoTokenEntity } from './oauth.model';
import { OauthRepository } from './oauth.repository';

@Module({
    imports: [TypeOrmModule.forFeature([AmoTokenEntity])],
    controllers: [OAuthController],
    providers: [OAuthService, OauthRepository],
})
export class OAuthModule {}
