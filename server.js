import { httpServerHandler } from 'cloudflare:node';
import app from './app.js';

// Start Express inside Cloudflare Workers
app.listen(6508);

export default httpServerHandler({ port: 6508 });
