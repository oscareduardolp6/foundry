import type { Clock, IdGenerator } from '../domain/ports';

export const systemClock: Clock = () => Date.now();
export const randomId: IdGenerator = () => crypto.randomUUID();
