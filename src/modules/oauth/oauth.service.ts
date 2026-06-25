import { Injectable } from '@nestjs/common';
import type { AmoResponse, AmoTokenResponse, OauthInstallRDO } from './RDO/oauth.rdo';
import { ConfigService } from '@nestjs/config';
import { Env } from '../../core/enums/env.enum';
import { OauthRepository } from './oauth.repository';

@Injectable()
export class OAuthService {
    constructor(
        private readonly configService: ConfigService,
        private readonly repository: OauthRepository
    ) {}

    public async install(query: OauthInstallRDO): Promise<AmoResponse> {
        const { code, referer, client_id } = query;
        const tokens = await this.getTokens(code, referer, client_id);
        await this.repository.saveTokens({
            clientId: client_id,
            domain: referer,
            accessToken: tokens.access_token,
            refreshToken: tokens.refresh_token,
            expiresAt: new Date(Date.now() + tokens.expires_in * 1000),
        });

        return {
            success: true,
            message: 'ok',
        };
    }

    private async getTokens(code: string, referer: string, client_id: string): Promise<AmoTokenResponse> {
        const url = `https://${referer}/oauth2/access_token`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                client_id: client_id,
                client_secret: this.configService.getOrThrow(Env.AmoClientSecret),
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: this.configService.getOrThrow(Env.AmoRedirectUri),
            }),
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(error);
        }
        return (await response.json()) as AmoTokenResponse;
    }

    public async uninstall(clientId: string): Promise<AmoResponse> {
        await this.repository.clearTokens(clientId);
        return {
            success: true,
            message: 'ok',
        };
    }
}
