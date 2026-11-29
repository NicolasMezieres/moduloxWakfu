import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from '../app.module';
import { BotModule } from './bot.module';
import { BotService } from './bot.service';

describe('BotService ', () => {
  let service: BotService;
  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    service = moduleFixture.get<BotService>(BotService);
  });
  it('Should be defined', () => {
    expect(service).toBeDefined();
  });
});
