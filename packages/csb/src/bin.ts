#!/usr/bin/env node
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import { nodeTableSnapshots } from '@statsmcp/core/node';

import { createCsbServer, csbPreset } from '@/index';

const server = createCsbServer({
  tableSnapshots: nodeTableSnapshots(
    new URL('../snapshots/', import.meta.url),
    {
      userAgent: `${csbPreset.name}-mcp/${csbPreset.version}`
    }
  )
});
await server.connect(new StdioServerTransport());
