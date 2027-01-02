import type { PxwebPreset } from '@statsmcp/core';

// The portal publishes under CC BY 4.0. A reference must name the responsible authority,
// which differs per table, and the portal: https://stat.gov.lv/en/about-osp
const TERMS = 'https://stat.gov.lv/en/about-osp';

export const csbPreset: PxwebPreset = {
  name: 'csb',
  title: 'Official Statistics Portal of Latvia (official statistics)',
  version: '0.8.0',
  apiBaseUrl: 'https://data.stat.gov.lv/api/v1',
  database: ['OSP_PUB'],
  // The portal's own search index is months behind its tables.
  search: 'index',
  languages: ['lv', 'en'],
  attribution: (lang, authority) => {
    if (lang === 'lv') {
      return `Avots: ${authority ?? 'tabulas lapā norādītā atbildīgā iestāde'}, Oficiālās statistikas portāls, CC BY 4.0 (${TERMS})`;
    }
    return `Source: ${authority ?? 'the responsible authority on the table page'}, Official Statistics Portal of Latvia, CC BY 4.0 (${TERMS})`;
  },
  tableUrl: (lang, tableId) => {
    const pageLang = lang === 'lv' ? 'lv' : 'en';
    const [database = '', ...rest] = tableId.split('/').map(encodeURIComponent);
    const table = rest.pop() ?? '';
    const folder = ['START', ...rest].join('__');
    return `https://data.stat.gov.lv/pxweb/${pageLang}/${database}/${folder}/${table}/`;
  },
  instructions: `Official statistics for Latvia from the Official Statistics Portal, run by the Central Statistical Bureau (CSB). Other authorities also publish there. This server is not affiliated with or endorsed by the CSB.

To answer a question with data:
1. Call \`search_tables\` with short topic keywords in English ("en") or Latvian ("lv"). Table ids are the same in both languages. A table id often ends with its frequency: "m" is monthly, "c" is quarterly, and no letter is annual. The period in the title shows how current a table is.
2. Call \`get_table_metadata\` on the best table to see its variables and value codes. Use \`valueFilter\` to find a region or municipality by name.
3. Call \`query_table\` with only the values you need. Use \`latest\` for recent periods.

Always cite the source line that each result ends with. In a \`query_table\` result it names the authority that is responsible for the table; give that authority and the portal. If you change the data or calculate new figures, say so, for example "own calculations based on data of" that authority.`,
  maxCells: 5000,
  searchLimit: 10,
  searchAliases: {
    en: [
      {
        terms: ['inflation', 'consumer prices'],
        query: 'consumer price indices and changes'
      },
      {
        terms: ['salary', 'salaries', 'earnings'],
        query: 'average monthly wages and salaries'
      },
      {
        terms: ['house price', 'housing price', 'home price', 'property price'],
        query: 'house price index'
      }
    ],
    lv: [
      {
        terms: ['inflācija', 'inflacija'],
        query: 'patēriņa cenu indeksi un pārmaiņas'
      },
      {
        terms: ['alga', 'algas'],
        query: 'mēneša vidējā darba samaksa'
      },
      {
        terms: ['mājokļu cen', 'majoklu cen', 'dzīvokļu cen', 'dzivoklu cen'],
        query: 'mājokļa cenu indekss'
      }
    ]
  }
};
