/*
** EPITECH PROJECT, 2026
** EpitechGameJam
** File description:
** ui
*/

import { FRUIT_FOLDER, LOGO_PATH, PAIR_COUNT } from './config.js';
import { medalFor } from './score.js';

function byId(id) {
    return document.getElementById(id);
}

function fruitPath(fruit) {
    return `${FRUIT_FOLDER}${fruit}.png`;
}

function cardClassName(card) {
    if (card.matched) {
        return 'card matched';
    }
    return card.flipped ? 'card flipped' : 'card';
}

function buildFace(className, source) {
    const image = document.createElement('img');
    image.className = className;
    image.src = source;
    image.alt = '';
    return image;
}

function buildSymbol(symbol) {
    const element = document.createElement('span');
    element.className = 'card-front card-symbol';
    element.textContent = symbol;
    return element;
}

function buildFront(card) {
    if (card.symbol) {
        return buildSymbol(card.symbol);
    }
    return buildFace('card-front', fruitPath(card.fruit));
}

function buildCard(card, index, onCardClick) {
    const button = document.createElement('button');
    button.className = cardClassName(card);
    button.appendChild(buildFront(card));
    button.appendChild(buildFace('card-back', LOGO_PATH));
    button.addEventListener('click', () => onCardClick(index));
    return button;
}

export function renderBoard(game, onCardClick) {
    const board = byId('board');
    board.innerHTML = '';
    game.cards.forEach((card, index) => {
        board.appendChild(buildCard(card, index, onCardClick));
    });
}

export function renderStatus(game) {
    byId('pairs').textContent = `{ ${game.found} / ${PAIR_COUNT} }`;
    byId('moves').textContent = `Moves: ${game.moves}`;
}

export function showEnd(game) {
    const medal = medalFor(game.moves);
    byId('end-medal').src = medal.image;
    byId('end-medal').alt = `Olympic ${medal.label.toLowerCase()} medal`;
    byId('end-detail').textContent = `Olympic ${medal.label.toLowerCase()} medal. ${game.moves} moves.`;
    byId('end').hidden = false;
}

export function hideEnd() {
    byId('end').hidden = true;
}
