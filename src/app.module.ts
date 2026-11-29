import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ConfigModule } from '@nestjs/config';
import { NecordModule } from 'necord';
import { IntentsBitField } from 'discord.js';
import { BotModule } from './bot/bot.module';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    BotModule,
    ConfigModule.forRoot(),
    ThrottlerModule.forRoot({ throttlers: [{ ttl: 600000, limit: 10 }] }),
    NecordModule.forRoot({
      token: process.env.DISCORD_TOKEN as string,
      intents: [IntentsBitField.Flags.Guilds],
      development: [process.env.DISCORD_DEVELOPMENT_GUILD_ID as string],
    }),
    ScheduleModule.forRoot(),
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
