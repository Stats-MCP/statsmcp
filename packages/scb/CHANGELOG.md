# @statsmcp/scb

## 0.8.0

### Patch Changes

- Updated dependencies [[`b8bfe47`](https://github.com/Stats-MCP/statsmcp/commit/b8bfe475d636a9888b010e485cdb1a273b97eecf)]:
  - @statsmcp/core@0.8.0

## 0.7.2

### Patch Changes

- [`5d3d075`](https://github.com/Stats-MCP/statsmcp/commit/5d3d07502562beeb00e5e105bf04c384dca13998) Thanks [@TadejPolajnar](https://github.com/TadejPolajnar)! - Refresh the bundled table lists from the statistics offices (December 2026).
- Updated dependencies []:
  - @statsmcp/core@0.7.2

## 0.7.1

### Patch Changes

- Updated dependencies [[`e67b490`](https://github.com/Stats-MCP/statsmcp/commit/e67b490f555fbb48807c0710d995d95c9395991c)]:
  - @statsmcp/core@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [[`af924ff`](https://github.com/Stats-MCP/statsmcp/commit/af924ffa6009fdb9aa5bfcb5a0b9f47c6d816c60)]:
  - @statsmcp/core@0.7.0

## 0.6.0

### Patch Changes

- Updated dependencies [[`d557477`](https://github.com/Stats-MCP/statsmcp/commit/d557477ae2de26e1764389434e625b8a40204080)]:
  - @statsmcp/core@0.6.0

## 0.5.0

### Patch Changes

- [`1beff78`](https://github.com/Stats-MCP/statsmcp/commit/1beff78f22a75f4a762252db7326ec625525bf73) Thanks [@TadejPolajnar](https://github.com/TadejPolajnar)! - Link results to the table page in the new Statistical Database.
- Updated dependencies [[`203c0b4`](https://github.com/Stats-MCP/statsmcp/commit/203c0b43ce1a5fb2f2ca0e7923a62f4ecd319078), [`b08c503`](https://github.com/Stats-MCP/statsmcp/commit/b08c503cb4511b6f45405e2ca90402b63f5dc4e4), [`4084aec`](https://github.com/Stats-MCP/statsmcp/commit/4084aec5edf7fcbc0a0dc0fc8cb510519573f471), [`fe90f8f`](https://github.com/Stats-MCP/statsmcp/commit/fe90f8f05321c79b00a761e50c32167fa1fc8fe6), [`e4312cf`](https://github.com/Stats-MCP/statsmcp/commit/e4312cff1301d8c12e3454fd21102abb5d884771), [`0a31c89`](https://github.com/Stats-MCP/statsmcp/commit/0a31c89598b183f40c1529d1918bf759cd107a46), [`c5f4f97`](https://github.com/Stats-MCP/statsmcp/commit/c5f4f97dcca8ed0e3c1901bb095628c92aed7931), [`21c7635`](https://github.com/Stats-MCP/statsmcp/commit/21c7635441b11a15e7854fac716212ff4117b1a4)]:
  - @statsmcp/core@0.5.0

## 0.4.1

### Patch Changes

- Updated dependencies [[`d4c87e0`](https://github.com/Stats-MCP/statsmcp/commit/d4c87e067a46557722f1028cb888d6c954929a18), [`26eaec3`](https://github.com/Stats-MCP/statsmcp/commit/26eaec3392c6cb6910a287b3f6a8cdbfa4fc795d)]:
  - @statsmcp/core@0.4.1

## 0.4.0

### Patch Changes

- Updated dependencies [[`540f1e6`](https://github.com/Stats-MCP/statsmcp/commit/540f1e6c862948c2166b1d5f5a0100ca6dc4a84e), [`f353e63`](https://github.com/Stats-MCP/statsmcp/commit/f353e63c0f8bf9ab920739f4c6b900b96c406150), [`5fb591e`](https://github.com/Stats-MCP/statsmcp/commit/5fb591e9d6e0b58a93bb8a2bf14f20f5539c5803)]:
  - @statsmcp/core@0.4.0

## 0.3.0

### Minor Changes

- Packages now publish under the `@statsmcp` scope. This package was `scb-mcp`; the command name does not change.

### Patch Changes

- Updated dependencies [[`61cb1cc`](https://github.com/Stats-MCP/statsmcp/commit/61cb1ccc3dda0ee86068d05dbcfe42b9b2fe27dd), [`735cc71`](https://github.com/Stats-MCP/statsmcp/commit/735cc71cec49dad952cea5c296bfa984ea489c0a)]:
  - @statsmcp/core@0.3.0

## 0.2.0

### Minor Changes

- [`6ae56ab`](https://github.com/Stats-MCP/statsmcp/commit/6ae56ab9254039829885160ac3f358cabfe1b4c7) Thanks [@TadejPolajnar](https://github.com/TadejPolajnar)! - Add scb-mcp, an MCP server for the Statistical Database of Statistics Sweden (PxWeb API v2).

- [`b6471ce`](https://github.com/Stats-MCP/statsmcp/commit/b6471ced4f0682a6980260433bb0d5c263fe87cf) Thanks [@TadejPolajnar](https://github.com/TadejPolajnar)! - If the live table list of a source fails, search uses a crawled snapshot: first from statsmcp.dev, then the copy in the package. Set `STATSMCP_INDEX=off` to stop the requests to statsmcp.dev. New exports: `createPresetClient`, the `tableSnapshots` server option and `pxweb-mcp/node` (`nodeTableSnapshots`).

- [`ab6f7ee`](https://github.com/Stats-MCP/statsmcp/commit/ab6f7eede6ee01adf65d3c98f1a77e27ed9044bf) Thanks [@TadejPolajnar](https://github.com/TadejPolajnar)! - PxWeb v2 presets can search a local index of all tables (`search: 'index'`); scb-mcp uses it.

### Patch Changes

- Updated dependencies [[`fc5246e`](https://github.com/Stats-MCP/statsmcp/commit/fc5246eac3c0fce4abeec012b14dd876db769577), [`99c538c`](https://github.com/Stats-MCP/statsmcp/commit/99c538c08980acfa5b9b56b37d966b266fb97259), [`dcf68e3`](https://github.com/Stats-MCP/statsmcp/commit/dcf68e3241a3d9342f76b6ef679879c35b67ae2e), [`8c75c5d`](https://github.com/Stats-MCP/statsmcp/commit/8c75c5dabdd75d55f23e0aef5972c44b6f8a976d), [`3e6fc93`](https://github.com/Stats-MCP/statsmcp/commit/3e6fc93fca12e5cac35070b6746b9d48b0d635dc), [`9ba6878`](https://github.com/Stats-MCP/statsmcp/commit/9ba6878788d74262ca8b77b6843fce20c3bcd7f4), [`31d2026`](https://github.com/Stats-MCP/statsmcp/commit/31d2026b3d6130bac2ea93deee4fcb83c3624afc), [`95b8bee`](https://github.com/Stats-MCP/statsmcp/commit/95b8bee420e14df50790a2a286f2618fbfbd8f54), [`75c34d9`](https://github.com/Stats-MCP/statsmcp/commit/75c34d9290582025b463177cacc97199dfda193d), [`a4bf6fe`](https://github.com/Stats-MCP/statsmcp/commit/a4bf6fedd96141f2fb2e57ee3e8ec734334ef6c1), [`29ad2dc`](https://github.com/Stats-MCP/statsmcp/commit/29ad2dcd966398fc1f2b0e0577c40c355631b2e0), [`072ed69`](https://github.com/Stats-MCP/statsmcp/commit/072ed69228e4ceb2b6d095d200bb464d318939ee), [`7b4d755`](https://github.com/Stats-MCP/statsmcp/commit/7b4d75564a2d9f1e692f40844684adc20e7b99df), [`b6471ce`](https://github.com/Stats-MCP/statsmcp/commit/b6471ced4f0682a6980260433bb0d5c263fe87cf), [`421f4e8`](https://github.com/Stats-MCP/statsmcp/commit/421f4e83ab4a8f8b38fa4fef9b370766a1f23353), [`356ac0a`](https://github.com/Stats-MCP/statsmcp/commit/356ac0ab85002d1f069dc4d43e25901d59f134c8), [`ab6f7ee`](https://github.com/Stats-MCP/statsmcp/commit/ab6f7eede6ee01adf65d3c98f1a77e27ed9044bf)]:
  - pxweb-mcp@0.2.0
