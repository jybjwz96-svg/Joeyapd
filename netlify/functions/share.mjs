import { getStore } from '@netlify/blobs';
import { createShareHandler } from './lib/shareHandler.mjs';

const handler = createShareHandler(() => getStore({ name: 'gedeelde-feesten', consistency: 'strong' }));

export default handler;

export const config = { path: '/api/share' };
