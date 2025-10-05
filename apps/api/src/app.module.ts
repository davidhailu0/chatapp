import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { MessageController } from './message/message.controller';
import { ChatGateway } from './chat.gateway';

@Module({
  imports: [],
  controllers: [AppController, MessageController],
  providers: [AppService, PrismaService, ChatGateway],
})
export class AppModule {}
