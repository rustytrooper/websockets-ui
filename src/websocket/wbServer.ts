// import { WebSocketServer as WSWebSocketServer,  WebSocket } from 'ws';
import * as WebSocket from 'ws';
import { WebSocketServer as WSWebSocketServer } from 'ws';
import { Storage } from '../models/storage';
import { GameLogic } from '../game/game';
import { v4 as uuidv4 } from 'uuid';
import { Ship, Game } from '../types/game';

export class WebSocketServer {
  private wss: WSWebSocketServer;
  private storage: Storage;

  constructor(port: number) {
    this.wss = new WSWebSocketServer({ port });
    this.storage = new Storage();
    this.setupWebSocket();
    
    console.log(`WebSocket server started on port ${port}`);
  }

  private setupWebSocket() {
    this.wss.on('connection', (ws: WebSocket) => {
      console.log('New client connected');

      ws.on('message', (message: string) => {
        try {
          const data = JSON.parse(message);
          this.handleMessage(ws, data);
        } catch (error) {
          console.error('Error parsing message:', error);
        }
      });

      ws.on('close', () => {
        console.log('Client disconnected');
      });

    });
  }

  private handleMessage(ws: WebSocket, data: any) {
    console.log('Received:', data);

    switch (data.type) {
      case 'reg':
        this.handleRegistration(ws, data.data);
        break;
    }
  }

  private handleRegistration(ws: WebSocket, data: { name: string; password: string }) {
    let player = this.storage.getPlayerByName(data.name);
    
    if (!player) {
      player = {
        name: data.name,
        password: data.password,
        wins: 0,
        index: uuidv4()
      };
      this.storage.addPlayer(player);
    } else if (player.password !== data.password) {

      return;
    }

    this.storage.addConnection(player.index, ws);
    
  }

 

}