/*
** EPITECH PROJECT, 2026
** EpitechGameJam
** File description:
** deck
*/

import { BRACE_PAIR_ID, FRUIT_NAMES, PAIR_COUNT } from './config.js';

export function shuffle(items, random = Math.random) {
    const copy = items.slice();
    for (let index = copy.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(random() * (index + 1));
        const temp = copy[index];
        copy[index] = copy[swapIndex];
        copy[swapIndex] = temp;
    }
    return copy;
}

export function pickFruits(random = Math.random) {
    return shuffle(FRUIT_NAMES, random).slice(0, PAIR_COUNT - 1);
}

function fruitCards(fruit) {
    return [
        { pair: fruit, fruit, symbol: null },
        { pair: fruit, fruit, symbol: null },
    ];
}

function braceCards() {
    return [
        { pair: BRACE_PAIR_ID, fruit: null, symbol: '{' },
        { pair: BRACE_PAIR_ID, fruit: null, symbol: '}' },
    ];
}

export function buildDeck(random = Math.random) {
    const fruits = pickFruits(random);
    const cards = fruits.flatMap(fruitCards).concat(braceCards());
    return shuffle(cards, random);
}
