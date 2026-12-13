export type Bezier = [number, number, number, number];

/** Soft editorial ease used for most reveals. */
export const EASE: Bezier = [0.16, 1, 0.3, 1];

/** Sharper in-out curve used for curtain and layout moves. */
export const EASE_IN_OUT: Bezier = [0.76, 0, 0.24, 1];
