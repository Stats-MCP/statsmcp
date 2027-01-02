# @statsmcp/csb

An MCP server for the [Official Statistics Portal](https://data.stat.gov.lv/pxweb/en/OSP_PUB/) of Latvia, run by the Central Statistical Bureau (CSB). It gives AI assistants access to its tables in Latvian and English.

> This project is not affiliated with or endorsed by the Central Statistical Bureau of Latvia.

## Use the server

### Hosted

Add `https://statsmcp.dev/lv/mcp` as a remote MCP server. It uses Streamable HTTP and needs no authentication. For the steps for each client, refer to [statsmcp.dev/latvia](https://statsmcp.dev/latvia/).

### Local

You need Node.js 20 or later.

```json
{
  "mcpServers": {
    "csb": { "command": "npx", "args": ["-y", "@statsmcp/csb"] }
  }
}
```

For Claude Code:

```sh
claude mcp add csb -- npx -y @statsmcp/csb
```

The search of the portal's API is months behind its tables. The server searches a copy of the table list from https://statsmcp.dev, or the copy in the package. To stop all requests to statsmcp.dev, set the environment variable `STATSMCP_INDEX=off`.

## Tools

| Tool                 | What it does                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| `search_tables`      | Finds tables by keywords in English or Latvian.                                                  |
| `get_table_metadata` | Lists the variables of a table and their value codes. Use `valueFilter` to find a value by name. |
| `query_table`        | Returns data as CSV with readable labels. Use `latest` for recent periods.                       |

All tools are read-only. The server does not search the `OSP_OD` database, which holds old censuses and one-off surveys.

## Use it in your own server

```sh
npm install @statsmcp/csb
```

```ts
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import { nodeTableSnapshots } from '@statsmcp/core/node';
import { createCsbServer } from '@statsmcp/csb';

const server = createCsbServer({
  userAgent: 'my-app/1.0',
  tableSnapshots: nodeTableSnapshots(new URL('./snapshots/', import.meta.url))
});
await server.connect(new StdioServerTransport());
```

`createCsbServer` returns an `McpServer`. Search needs `tableSnapshots`. It also accepts a `cache`.

## Data licence and attribution

The portal publishes its statistics under the [Creative Commons Attribution 4.0 licence (CC BY 4.0)](https://stat.gov.lv/en/about-osp). You can use them for commercial and non-commercial purposes if you name the responsible authority and the portal, and say when you changed the data.

Each query result contains the source line with the authority of the table, and a link to the table.

## Licence

The code is under the MIT licence. The data belongs to the responsible authorities of the portal.
