import { FakeEvent } from './FakeEvent.js';

export type FakeEventListenerOrEventListenerObject =
	FakeEventListener | FakeEventListenerObject;

/**
 * @knipignore
 */
export type FakeEventListener = (evt: FakeEvent) => void;

/**
 * @knipignore
 */
export interface FakeEventListenerObject {
	handleEvent(object: FakeEvent): void;
}

export interface FakeAddEventListenerOptions {
	capture?: boolean;
	once?: boolean;
	passive?: boolean;
	signal?: AbortSignal;
}

export interface FakeEventListenerOptions {
	capture?: boolean;
}
