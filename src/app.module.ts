import { Module } from '@nestjs/common';
import { OAuthModule } from './modules/oauth/oauth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import Joi from 'joi';
import { Env } from './core/enums/env.enum';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            validationSchema: Joi.object({
                [Env.AmoClientId]: Joi.string().required(),
                [Env.AmoClientSecret]: Joi.string().required(),
                [Env.AmoRedirectUri]: Joi.string().required(),

                [Env.PostgresHost]: Joi.string().required(),
                [Env.PostgresPort]: Joi.number().required(),
                [Env.PostgresUser]: Joi.string().required(),
                [Env.PostgresPassword]: Joi.string().required(),
                [Env.PostgresDb]: Joi.string().required(),
            }),
        }),
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: 'postgres',
                host: configService.get<string>(Env.PostgresHost),
                port: configService.get<number>(Env.PostgresPort),
                username: configService.get<string>(Env.PostgresUser),
                password: configService.get<string>(Env.PostgresPassword),
                database: configService.get<string>(Env.PostgresDb),
                autoLoadEntities: true,
                synchronize: true,
            }),
        }),
        OAuthModule,
    ],
})
export class AppModule {}
