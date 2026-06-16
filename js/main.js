import { buildSprites } from './sprites/spriteFactory.js';
import { Input } from './input.js';
import { Game } from './game.js';
import { startLoop } from './loop.js';

const canvas = document.getElementById('game');
const sprites = buildSprites();
const input = new Input(canvas);
const game = new Game(canvas, sprites, input);

startLoop(game);
