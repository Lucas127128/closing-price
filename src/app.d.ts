import type { D1Database } from '@cloudflare/workers-types';
import '@sveltejs/adapter-cloudflare';
import type { RequestLogger } from 'evlog';

declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    // interface PageData {}
    // interface PageState {}
  }
  interface Locals {
    log: RequestLogger;
  }
}

export {};
