import { readFileSync } from 'node:fs';

import { createMcpHandler } from '@modelcontextprotocol/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { createCsbServer } from '@/index';
import { csbPreset } from '@/preset';

// Table VAS100 as the portal served it on 2027-01-02, cut to one value.
const METADATA = {
  title: 'Hospital beds by speciality by Specialty, Indicator and Time period',
  variables: [
    {
      code: 'SPECIALTY',
      text: 'Specialty',
      values: ['T'],
      valueTexts: ['Total']
    },
    {
      code: 'ContentsCode',
      text: 'Indicator',
      values: ['VAS100'],
      valueTexts: ['Average number of hospital beds']
    },
    {
      code: 'TIME',
      text: 'Time period',
      values: ['2025'],
      valueTexts: ['2025'],
      time: true
    }
  ]
};
const DATA = {
  class: 'dataset',
  label: METADATA.title,
  source: 'Centre for Disease Prevention and Control',
  id: ['SPECIALTY', 'ContentsCode', 'TIME'],
  size: [1, 1, 1],
  dimension: {
    SPECIALTY: {
      label: 'Specialty',
      category: { index: { T: 0 }, label: { T: 'Total' } }
    },
    ContentsCode: {
      label: 'Indicator',
      category: {
        index: { VAS100: 0 },
        label: { VAS100: 'Average number of hospital beds' }
      }
    },
    TIME: {
      label: 'Time period',
      category: { index: { '2025': 0 }, label: { '2025': '2025' } }
    }
  },
  value: [9709]
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('csbPreset', () => {
  it.each([
    [
      'lv',
      'Slimību profilakses un kontroles centrs',
      'Avots: Slimību profilakses un kontroles centrs, Oficiālās statistikas portāls, CC BY 4.0'
    ],
    [
      'lv',
      undefined,
      'Avots: tabulas lapā norādītā atbildīgā iestāde, Oficiālās statistikas portāls, CC BY 4.0'
    ],
    [
      'en',
      undefined,
      'Source: the responsible authority on the table page, Official Statistics Portal of Latvia, CC BY 4.0'
    ]
  ])(
    'names the authority and the portal in %s (%s)',
    (lang, authority, expected) => {
      expect(csbPreset.attribution(lang, authority)).toBe(
        `${expected} (https://stat.gov.lv/en/about-osp)`
      );
    }
  );

  it('cites the responsible authority of a queried table', async () => {
    vi.stubGlobal('fetch', async (_url: string, init?: RequestInit) =>
      Response.json(init?.method === 'POST' ? DATA : METADATA)
    );
    const handler = createMcpHandler(() => createCsbServer());

    const response = await handler.fetch(
      new Request('https://mcp.example/mcp', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          accept: 'application/json, text/event-stream',
          'mcp-protocol-version': '2025-06-18'
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/call',
          params: {
            name: 'query_table',
            arguments: {
              tableId: 'OSP_PUB/VES/VA/VAG/VAS100',
              lang: 'en',
              selections: []
            }
          }
        })
      })
    );

    expect(await response.text()).toContain(
      'Source: Centre for Disease Prevention and Control, Official Statistics Portal of Latvia, CC BY 4.0 (https://stat.gov.lv/en/about-osp), table OSP_PUB/VES/VA/VAG/VAS100: https://data.stat.gov.lv/pxweb/en/OSP_PUB/START__VES__VA__VAG/VAS100/'
    );
  });

  it.each(['lv', 'en'])('links the %s table page', (lang) => {
    expect(csbPreset.tableUrl(lang, 'OSP_PUB/POP/IR/IRS/IRS010')).toBe(
      `https://data.stat.gov.lv/pxweb/${lang}/OSP_PUB/START__POP__IR__IRS/IRS010/`
    );
  });

  it('matches the package version', () => {
    const packageJson: unknown = JSON.parse(
      readFileSync(new URL('../package.json', import.meta.url), 'utf8')
    );

    expect(packageJson).toMatchObject({ version: csbPreset.version });
  });
});
