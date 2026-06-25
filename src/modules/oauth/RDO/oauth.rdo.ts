export type OauthInstallRDO = {
    code: string;
    referer: string;
    platform: string;
    client_id: string;
    from_widget: string;
};

export type OauthUninstallRDO = {
    client_uuid: string;
    account_id: string;
    signature: string;
    hook_reason: string;
};

export type AmoTokenResponse = {
    token_type: string;
    expires_in: number;
    server_time: number;
    access_token: string;
    refresh_token: string;
};

export type AmoResponse = {
    success: boolean;
    message: string;
}