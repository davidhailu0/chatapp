import { Controller, Get } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Controller('message')
export class MessageController {
  constructor(private prismaService: PrismaService) {}
  @Get()
  async getMessages() {
    return this.prismaService.message.findMany();
  }
}
