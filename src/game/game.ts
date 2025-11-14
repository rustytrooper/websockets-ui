import { Ship, Position } from '../types/game';

type cellState = 'empty' | 'ship' | 'miss' | 'shot' | 'killed';
const shipStr = 'ship'

export class GameLogic {
  static createBoard(): cellState[][] {
    const board:cellState[][] = [];
    for (let i = 0; i < 10; i++) {
      board[i] = Array(10).fill('empty');
    }
    return board;
  }

  static placeShipsOnBoard(ships: Ship[], board:cellState[][]) {
    ships.forEach(ship => {
      const { x, y } = ship.position;
      for (let i = 0; i < ship.length; i++) {
        if (ship.direction) {
          board[y][x + i] = shipStr;
        } else {
          board[y + i][x] = shipStr;
        }
      }
    });
  }
  static isValidShipPlacement(ships: Ship[]): boolean {
    const board = this.createBoard();
    
    for (const ship of ships) {
      const { x, y } = ship.position;
      
      if (ship.direction && x + ship.length > 10) return false;
      if (!ship.direction && y + ship.length > 10) return false;
      
      for (let i = 0; i < ship.length; i++) {
        const checkX = ship.direction ? x + i : x;
        const checkY = ship.direction ? y : y + i;
        
        if (board[checkY][checkX] === shipStr) return false;
        
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const adjX = checkX + dx;
            const adjY = checkY + dy;
            
            if (adjX >= 0 && adjX < 10 && adjY >= 0 && adjY < 10) {
              if (board[adjY][adjX] === shipStr) return false;
            }
          }
        }
      }
    
      for (let i = 0; i < ship.length; i++) {
        const placeX = ship.direction ? x + i : x;
        const placeY = ship.direction ? y : y + i;
        board[placeY][placeX] = shipStr;
      }
    }
    
    return true;
  }

 
}