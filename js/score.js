/*
** EPITECH PROJECT, 2026
** EpitechGameJam
** File description:
** score
*/

import { MEDALS, MEDAL_LIMITS } from './config.js';

export function medalFor(moves) {
    if (moves <= MEDAL_LIMITS.gold) {
        return MEDALS.gold;
    }
    if (moves <= MEDAL_LIMITS.silver) {
        return MEDALS.silver;
    }
    return MEDALS.bronze;
}
