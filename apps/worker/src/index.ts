import { createMcpHandler, type McpServer } from '@modelcontextprotocol/server';
import { absPreset } from '@statsmcp/abs';
import { asubPreset } from '@statsmcp/asub';
import { bdlPreset } from '@statsmcp/bdl';
import { bfsPreset } from '@statsmcp/bfs';
import { bnsPreset } from '@statsmcp/bns';
import { cbsPreset } from '@statsmcp/cbs';
import {
  bucketSnapshotReader,
  createMemoryCache,
  createMultiServer,
  createPresetClient,
  createPxwebServer,
  type Cache,
  type PxwebClient,
  type PxwebPreset,
  type SnapshotReader
} from '@statsmcp/core';
import { csbPreset } from '@statsmcp/csb';
import { csoPreset } from '@statsmcp/cso';
import { czsoPreset } from '@statsmcp/czso';
import { dstPreset } from '@statsmcp/dst';
import { dzsPreset } from '@statsmcp/dzs';
import { eurostatPreset } from '@statsmcp/eurostat';
import { hagstovaPreset } from '@statsmcp/hagstova';
import { ibgePreset } from '@statsmcp/ibge';
import { ineEsPreset } from '@statsmcp/ine-es';
import { inePtPreset } from '@statsmcp/ine-pt';
import { inseePreset } from '@statsmcp/insee';
import { kasPreset } from '@statsmcp/kas';
import { makstatPreset } from '@statsmcp/makstat';
import { onsPreset } from '@statsmcp/ons';
import { ospPreset } from '@statsmcp/osp';
import { scbPreset } from '@statsmcp/scb';
import { sistatPreset } from '@statsmcp/sistat';
import { ssbPreset } from '@statsmcp/ssb';
import { statEePreset } from '@statsmcp/stat-ee';
import { statbelPreset } from '@statsmcp/statbel';
import { statcanPreset } from '@statsmcp/statcan';
import { statecPreset } from '@statsmcp/statec';
import { statfinPreset } from '@statsmcp/statfin';
import { staticePreset } from '@statsmcp/statice';

import { createEdgeCache } from '@/edge-cache';
import { isIndexFile, serveIndexFile, type IndexBucket } from '@/index-files';

export interface Env {
  RATE_LIMITER: RateLimit;
  INDEX?: IndexBucket;
  /** Statistics Poland API key (a Worker secret); without it BDL allows 100 requests per 15 minutes. */
  BDL_CLIENT_ID?: string;
}

interface SharedState {
  bucket: IndexBucket | undefined;
  cache: Cache;
  reader: SnapshotReader | undefined;
  clients: Map<string, PxwebClient>;
}

interface HostedServer {
  create: (clientFor: (country: HostedCountry) => PxwebClient) => McpServer;
}

interface HostedCountry {
  /** Path segment on statsmcp.dev and the `country` code on /mcp. */
  code: string;
  preset: PxwebPreset;
  /** Package name sent in the User-Agent, kept from before the scope rename. */
  agent: string;
  /** Gets the crawled R2 snapshots, as search source or as fallback for a failing live list. */
  snapshots: boolean;
  clientId?: (env: Env) => string | undefined;
}

const COUNTRIES: readonly HostedCountry[] = [
  { code: 'si', preset: sistatPreset, agent: 'sistat-mcp', snapshots: false },
  { code: 'no', preset: ssbPreset, agent: 'ssb-mcp', snapshots: false },
  { code: 'ee', preset: statEePreset, agent: 'stat-ee-mcp', snapshots: false },
  {
    code: 'fo',
    preset: hagstovaPreset,
    agent: 'hagstova-mcp',
    snapshots: false
  },
  { code: 'fi', preset: statfinPreset, agent: 'statfin-mcp', snapshots: false },
  { code: 'se', preset: scbPreset, agent: 'scb-mcp', snapshots: true },
  { code: 'dk', preset: dstPreset, agent: 'dst-mcp', snapshots: true },
  { code: 'nl', preset: cbsPreset, agent: 'cbs-mcp', snapshots: true },
  {
    code: 'eu',
    preset: eurostatPreset,
    agent: 'statsmcp-eurostat',
    snapshots: true
  },
  {
    code: 'ca',
    preset: statcanPreset,
    agent: 'statsmcp-statcan',
    snapshots: true
  },
  { code: 'is', preset: staticePreset, agent: 'statice-mcp', snapshots: true },
  { code: 'hr', preset: dzsPreset, agent: 'dzs-mcp', snapshots: true },
  { code: 'ie', preset: csoPreset, agent: 'cso-mcp', snapshots: true },
  { code: 'au', preset: absPreset, agent: 'abs-mcp', snapshots: true },
  {
    code: 'ax',
    preset: asubPreset,
    agent: 'asub-mcp',
    snapshots: false
  },
  {
    code: 'mk',
    preset: makstatPreset,
    agent: 'makstat-mcp',
    snapshots: false
  },
  {
    code: 'xk',
    preset: kasPreset,
    agent: 'kas-mcp',
    snapshots: false
  },
  {
    code: 'md',
    preset: bnsPreset,
    agent: 'bns-mcp',
    snapshots: true
  },
  {
    code: 'lu',
    preset: statecPreset,
    agent: 'statec-mcp',
    snapshots: true
  },
  {
    code: 'es',
    preset: ineEsPreset,
    agent: 'ine-es-mcp',
    snapshots: true
  },
  {
    code: 'pt',
    preset: inePtPreset,
    agent: 'ine-pt-mcp',
    snapshots: true
  },
  {
    code: 'fr',
    preset: inseePreset,
    agent: 'insee-mcp',
    snapshots: true
  },
  {
    code: 'gb',
    preset: onsPreset,
    agent: 'ons-mcp',
    snapshots: false
  },
  {
    code: 'be',
    preset: statbelPreset,
    agent: 'statbel-mcp',
    snapshots: false
  },
  {
    code: 'cz',
    preset: czsoPreset,
    agent: 'czso-mcp',
    snapshots: false
  },
  {
    code: 'br',
    preset: ibgePreset,
    agent: 'ibge-mcp',
    snapshots: true
  },
  {
    code: 'lt',
    preset: ospPreset,
    agent: 'osp-mcp',
    snapshots: true
  },
  {
    code: 'pl',
    preset: bdlPreset,
    agent: 'bdl-mcp',
    snapshots: true,
    clientId: (env) => env.BDL_CLIENT_ID
  },
  { code: 'ch', preset: bfsPreset, agent: 'bfs-mcp', snapshots: true },
  { code: 'lv', preset: csbPreset, agent: 'csb-mcp', snapshots: true }
];

function serverOptions(
  country: HostedCountry,
  cache: Cache,
  tableSnapshots: SnapshotReader | undefined,
  env: Env
) {
  const clientId = country.clientId?.(env);
  return {
    cache,
    userAgent: `${country.agent}-worker/${country.preset.version}`,
    ...(country.snapshots && tableSnapshots ? { tableSnapshots } : {}),
    ...(clientId && { clientId })
  };
}

// All packages share one release version (changesets fixed group), so any preset gives it.
const MULTI_SERVER_VERSION = sistatPreset.version;

const SERVERS = new Map<string, HostedServer>([
  ...COUNTRIES.map((country): [string, HostedServer] => [
    `/${country.code}/mcp`,
    {
      create: (clientFor) =>
        createPxwebServer(country.preset, clientFor(country))
    }
  ]),
  [
    '/mcp',
    {
      create: (clientFor) =>
        createMultiServer(
          COUNTRIES.map((country) => ({
            code: country.code,
            preset: country.preset,
            client: () => clientFor(country)
          })),
          {
            name: 'statsmcp',
            title: 'StatsMCP (official statistics from many offices)',
            version: MULTI_SERVER_VERSION
          }
        )
    }
  ]
]);

export const HOSTED_PATHS: readonly string[] = [...SERVERS.keys()];

const CORS_HEADERS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, DELETE, OPTIONS',
  'access-control-allow-headers':
    'content-type, accept, mcp-protocol-version, mcp-session-id, last-event-id',
  'access-control-expose-headers': 'mcp-session-id, mcp-protocol-version'
};

let sharedState: SharedState | undefined;

function stateFor(bucket: IndexBucket | undefined): SharedState {
  if (sharedState && sharedState.bucket === bucket) return sharedState;
  sharedState = {
    bucket,
    cache: createEdgeCache(caches.default, createMemoryCache()),
    reader: bucket ? bucketSnapshotReader(bucket) : undefined,
    clients: new Map()
  };
  return sharedState;
}

function sharedClient(
  state: SharedState,
  country: HostedCountry,
  env: Env
): PxwebClient {
  const existing = state.clients.get(country.code);
  if (existing) return existing;
  const client = createPresetClient(
    country.preset,
    serverOptions(country, state.cache, state.reader, env)
  );
  state.clients.set(country.code, client);
  return client;
}

function withCors(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(CORS_HEADERS)) {
    headers.set(name, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

async function isRateLimited(env: Env, request: Request): Promise<boolean> {
  if (request.method !== 'POST') return false;
  const clientIp = request.headers.get('cf-connecting-ip') ?? 'unknown';
  try {
    const { success } = await env.RATE_LIMITER.limit({ key: clientIp });
    return !success;
  } catch {
    return false;
  }
}

export async function handleRequest(
  request: Request,
  env: Env,
  _waitUntil?: (promise: Promise<unknown>) => void
): Promise<Response> {
  const { pathname } = new URL(request.url);
  if (isIndexFile(pathname)) return serveIndexFile(request, env.INDEX);

  const server = SERVERS.get(pathname.replace(/\/$/, ''));
  if (!server) {
    return withCors(new Response('Not found', { status: 404 }));
  }
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (await isRateLimited(env, request)) {
    return withCors(
      new Response('Too many requests. Try again in a minute.', {
        status: 429,
        headers: { 'retry-after': '60' }
      })
    );
  }

  const state = stateFor(env.INDEX);
  const handler = createMcpHandler(() =>
    server.create((country) => sharedClient(state, country, env))
  );
  return withCors(await handler.fetch(request));
}

export const worker = {
  fetch: (request, env) => handleRequest(request, env)
} satisfies ExportedHandler<Env>;

export default worker;
