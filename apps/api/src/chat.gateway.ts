import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PrismaService } from './prisma/prisma.service';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly prisma: PrismaService) {}

  @SubscribeMessage('send_message')
  async handleMessage(
    @MessageBody() data: { message: string; userId: number },
    @ConnectedSocket() client: Socket,
  ) {
    const message = await this.prisma.message.create({
      data: { text: data.message, userId: data.userId },
    });
    this.server.emit('new_message', {
      id: message.id,
      text: data.message,
      userId: data.userId,
      createdAt: Date.now(),
    });
  }

  @SubscribeMessage('join_room')
  async handleJoinRoom(
    @MessageBody() name: string,
    @ConnectedSocket() client: Socket,
  ) {
    let user = await this.prisma.user.findFirst({
      where: {
        name,
      },
    });
    if (!user) {
      user = await this.prisma.user.create({
        data: {
          name,
        },
      });
    }
    client.emit('joined_user', user.id);
  }
}
