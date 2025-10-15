import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: { origin: '*' }, // allow all origins for dev
})
export class NotificationsGateway {
  @WebSocketServer()
  server: Server;

  // push new notification to all clients
  sendNotification(event: string, payload: any) {
    this.server.emit(event, payload);
  }

  // example listener from client side
  @SubscribeMessage('ping')
  handlePing(@MessageBody() data: string) {
    console.log(' Ping received:', data);
    this.server.emit('pong', { message: 'Pong from server!' });
  }
}
