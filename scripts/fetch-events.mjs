#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://chicago.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/chicago-events/archive/events-archive.json',
});
