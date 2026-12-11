# flow-string-case

> Typed, zero-dependency TypeScript helper library for string case (522e15).

## Overview

A strongly-typed, tree-shakeable collection of `string-case` helpers (`v1.1.5`) targeting `ES2023` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@atlas-works-13/flow-string-case";

const batches = chunk(["cache", "alpha", "charlie"], 2);
const cleaned = compact(["cache", null, "alpha", undefined]);
const tags = unique(["cache", "cache", "charlie"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT © 2026 atlas-works-13
