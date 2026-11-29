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

function buildImage(source) {
    const image = document.createElement('img');
    image.src = source;
    image.alt = '';
    return image;
}

function buildSymbol(symbol) {
    const element = document.createElement('span');
    element.className = 'card-symbol';
    element.textContent = symbol;
    return element;
}

function buildFace(className, content) {
    const face = document.createElement('div');
    face.className = `card-face ${className}`;
    face.appendChild(content);
    return face;
}

function buildFront(card) {
    const content = card.symbol ? buildSymbol(card.symbol) : buildImage(fruitPath(card.fruit));
    return buildFace('card-front', content);
}

function buildCard(card, index, onCardClick) {
    const button = document.createElement('button');
    const inner = document.createElement('div');
    button.className = cardClassName(card);
    inner.className = 'card-inner';
    inner.appendChild(buildFront(card));
    inner.appendChild(buildFace('card-back', buildImage(LOGO_PATH)));
    button.appendChild(inner);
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

export function updateBoard(game) {
    const buttons = byId('board').children;
    game.cards.forEach((card, index) => {
        buttons[index].className = cardClassName(card);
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
