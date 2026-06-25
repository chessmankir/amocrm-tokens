import { IsNotEmpty, IsString } from 'class-validator';

export class SaveTokenDTO {
    @IsString()
    @IsNotEmpty()
    public clientId: string;

    @IsString()
    @IsNotEmpty()
    public domain: string;

    @IsString()
    @IsNotEmpty()
    public accessToken: string;

    @IsString()
    @IsNotEmpty()
    public refreshToken: string;

    @IsString()
    @IsNotEmpty()
    public expiresAt: Date;
}
