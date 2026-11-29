/*
** EPITECH PROJECT, 2026
** EpitechGameJam
** File description:
** game
*/

import { PAIR_COUNT } from './config.js';
import { buildDeck } from './deck.js';

function createCard(description) {
    return {
        pair: description.pair,
        fruit: description.fruit,
        symbol: description.symbol,
        flipped: false,
        matched: false,
    };
}

export function createGame(random = Math.random) {
    return {
        cards: buildDeck(random).map(createCard),
        selected: [],
        moves: 0,
        found: 0,
    };
}

export function canFlip(game, index) {
    const card = game.cards[index];
    return game.selected.length < 2 && !card.flipped && !card.matched;
}

export function flipCard(game, index) {
    game.cards[index].flipped = true;
    game.selected.push(index);
}

export function hasTwoSelected(game) {
    return game.selected.length === 2;
}

export function isMatch(game) {
    const first = game.cards[game.selected[0]];
    const second = game.cards[game.selected[1]];
    return first.pair === second.pair;
}

function markSelectedAsMatched(game) {
    game.selected.forEach((index) => {
        game.cards[index].matched = true;
    });
    game.found++;
}

function hideSelected(game) {
    game.selected.forEach((index) => {
        game.cards[index].flipped = false;
    });
}

export function resolveSelection(game) {
    if (isMatch(game)) {
        markSelectedAsMatched(game);
    } else {
        hideSelected(game);
    }
    game.selected = [];
    game.moves++;
}

export function isFinished(game) {
    return game.found === PAIR_COUNT;
}
