/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

import html from '../index.html';
import css from '../style.css';

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname === '/style.css') {
			return new Response(css, {
				headers: { 'content-type': 'text/css' },
			});
		}

		return new Response(html, {
			headers: { 'content-type': 'text/html' },
		});
	},
} satisfies ExportedHandler<Env>;

