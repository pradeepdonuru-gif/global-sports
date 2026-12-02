import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: { origin: '*', methods: ['GET', 'POST'] },
  transports: ['websocket'],
})
export class LiveGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(LiveGateway.name);
  private activeUsers = new Map<string, string>(); // socketId -> room

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id} | Total: ${this.server.engine.clientsCount}`);
    client.emit('connected', { id: client.id, message: 'Welcome to Global Sports Live' });
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    this.activeUsers.delete(client.id);
  }

  @SubscribeMessage('join_room')
  handleJoinRoom(client: Socket, room: string) {
    client.join(room);
    this.activeUsers.set(client.id, room);
    this.logger.log(`${client.id} joined ${room}`);
    client.emit('joined_room', room);
  }

  @SubscribeMessage('leave_room')
  handleLeaveRoom(client: Socket, room: string) {
    client.leave(room);
    this.activeUsers.delete(client.id);
    client.emit('left_room', room);
  }

  // Called by MatchesService every 5-10 sec
  emitLiveScore(data: {
    matchId: string;
    match: string;
    score: string;
    minute: string;
    league: 'UCL' | 'IPL' | 'NBA' | 'NFL' | 'F1' | 'Cricket' | 'Football';
    events?: any[];
  }) {
    this.server.to('global_live').emit('live_score', {
      ...data,
      timestamp: new Date().toISOString(),
    });
    this.server.to(data.matchId).emit('live_score', data);
    this.logger.debug(`Emitted live_score to ${data.matchId}: ${data.score}`);
  }

  emitPollUpdate(pollId: string, results: any) {
    this.server.emit('poll_update', { pollId, results });
  }

  emitSocialPost(post: any) {
    this.server.to('global_live').emit('new_social_post', post);
  }

  getActiveConnections(): number {
    return this.server?.engine?.clientsCount ?? 0;
  }
}
