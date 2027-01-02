import { createPresetServer, type PresetServerOptions } from '@statsmcp/core';

import { csbPreset } from '@/preset';

import type { McpServer } from '@modelcontextprotocol/server';

export { csbPreset } from '@/preset';

export type CsbServerOptions = Pick<
  PresetServerOptions,
  'cache' | 'userAgent' | 'tableSnapshots'
>;

export function createCsbServer(options: CsbServerOptions = {}): McpServer {
  return createPresetServer(csbPreset, options);
}
