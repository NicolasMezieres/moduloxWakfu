import { Controller, Get } from '@nestjs/common';
import { BotService } from './bot.service';
import { Message } from 'discord.js';

@Controller('bot')
export class BotController {
  constructor(public botService: BotService) {}
  @Get('modulox')
  modulox(): Promise<Message<false> | Message<true> | undefined> {
    return this.botService.moduloxDaily();
  }
}
