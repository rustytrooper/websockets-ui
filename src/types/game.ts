export interface Position {
  x: number;
  y: number;
}

export interface Ship {
  position: Position;
  direction: boolean;
  length: number;
  type: 'small' | 'medium' | 'large' | 'huge';
  hits?: number;
}

export interface Player {
  name: string;
  password: string;
  wins: number;
  index: string;
}

export interface RoomUser {
  name: string;
  index: string;
}

export interface Room {
  roomId: string;
  roomUsers: RoomUser[];
}

export interface Game {
  gameId: string;
  players: {
    [playerId: string]: {
      ships: Ship[];
      board: ('empty' | 'ship' | 'miss' | 'shot' | 'killed')[][];
      playerIndex: string;
    };
  };
  currentPlayer: string;
  status: 'waiting' | 'playing' | 'finished';
}