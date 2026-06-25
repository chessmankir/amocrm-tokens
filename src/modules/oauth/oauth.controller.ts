import { Controller, Get, Query } from '@nestjs/common';
import { OAuthService } from './oauth.service';
import type { AmoResponse, OauthInstallRDO, OauthUninstallRDO } from './RDO/oauth.rdo';

@Controller('oauth')
export class OAuthController {
    constructor(private readonly oauthService: OAuthService) {}

    @Get('install')
    public async install(@Query() query: OauthInstallRDO): Promise<AmoResponse> {
        return this.oauthService.install(query);
    }

    @Get('uninstall')
    public async uninstall(@Query() query: OauthUninstallRDO): Promise<AmoResponse> {
        if (!query.client_uuid) {
            return {
                success: false,
                message: 'Client id not found',
            };
        }
        return this.oauthService.uninstall(query.client_uuid);
    }
}
