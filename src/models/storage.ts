import { Player, Room, Game } from '../types/game';

export class Storage {
  private players: Map<string, Player> = new Map();
  private rooms: Map<string, Room> = new Map();
  private games: Map<string, Game> = new Map();
  private playerConnections: Map<string, WebSocket> = new Map();

  addPlayer(player: Player) {
    this.players.set(player.index, player);
  }
  getPlayer(index: string): Player | undefined {
    return this.players.get(index);
  }

  getPlayerByName(name: string): Player | undefined {
    return Array.from(this.players.values()).find(p => p.name === name);
  }
  addRoom(room: Room) {
    this.rooms.set(room.roomId, room);
  }
  getRoom(roomId: string): Room | undefined {
    return this.rooms.get(roomId);
  }
  deleteRoom(roomId: string) {
    this.rooms.delete(roomId);
  }
  getAllRooms(): Room[] {
    return Array.from(this.rooms.values());
  }
  addGame(game: Game) {
    this.games.set(game.gameId, game);
  }

  getGame(gameId: string): Game | undefined {
    return this.games.get(gameId);
  }
  addConnection(playerIndex: string, ws: WebSocket) {
    this.playerConnections.set(playerIndex, ws);
  }
  getConnection(playerIndex: string): WebSocket | undefined {
    return this.playerConnections.get(playerIndex);
  }
  getWinners(): { name: string; wins: number }[] {
    return Array.from(this.players.values())
      .filter(player => player.wins > 0)
      .sort((a, b) => b.wins - a.wins)
      .map(player => ({ name: player.name, wins: player.wins }));
  }
}