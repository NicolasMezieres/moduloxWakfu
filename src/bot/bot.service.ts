import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { Context, On, Once, type ContextOf } from 'necord';
import { getModuloxDuJour } from '../utils/function';
import { ChannelManager } from 'discord.js';

@Injectable()
export class BotService {
  public constructor(private readonly channels: ChannelManager) {}
  private readonly logger = new Logger(BotService.name);

  @Once('ready')
  public onReady(@Context() [client]: ContextOf<'ready'>) {
    this.logger.log(`Bot logged in as ${client.user.username}`);
  }

  @On('warn')
  public onWarn(@Context() [message]: ContextOf<'warn'>) {
    this.logger.warn(message);
  }
  @Cron('*/5 * * * *')
  async moduloxDaily() {
    const channel = await this.channels.client.channels.fetch(
      process.env.DISCORD_CHANEL_ID as string,
    );
    const modulox = getModuloxDuJour();
    if (!channel) {
      return;
    }
    if (channel.isSendable()) {
      return await channel.send(
        `## ⚔️ Donjons du jour\n
        - **Niv. 6 - 50** : ${modulox[0]}
        - **Niv. 51 - 95** : ${modulox[1]}
        - **Niv. 96 - 140** : ${modulox[2]}
        - **Niv. 141 - 185** : ${modulox[3]}
        - **Niv. 186 - 230** : ${modulox[4]}`,
      );
    }
  }
}
