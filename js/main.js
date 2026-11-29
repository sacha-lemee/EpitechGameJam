/*
** EPITECH PROJECT, 2026
** EpitechGameJam
** File description:
** main
*/

import { TURN_DELAY_MS } from './config.js';
import { canFlip, createGame, flipCard, hasTwoSelected, isFinished, resolveSelection } from './game.js';
import { hideEnd, renderBoard, renderStatus, showEnd, updateBoard } from './ui.js';

let game = createGame();

function refresh() {
    updateBoard(game);
    renderStatus(game);
}

function finishTurn() {
    resolveSelection(game);
    refresh();
    if (isFinished(game)) {
        showEnd(game);
    }
}

function handleCardClick(index) {
    if (!canFlip(game, index)) {
        return;
    }
    flipCard(game, index);
    refresh();
    if (hasTwoSelected(game)) {
        setTimeout(finishTurn, TURN_DELAY_MS);
    }
}

function startGame() {
    game = createGame();
    hideEnd();
    renderBoard(game, handleCardClick);
    renderStatus(game);
}

document.getElementById('replay').addEventListener('click', startGame);
startGame();
