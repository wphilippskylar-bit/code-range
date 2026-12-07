# Code Range build (RangeKit)

The page is still one `index.html`; RangeKit content is injected into it.

```
cd code-range
sh source/build.sh        # fills SEC() placeholders, injects every RangeKit file, runs the checker — must print "✓ all checks passed"
```
`build.sh` injects `rk-labkinds.js` (match/order/calc/ACL lab renderers, ported from the A+ console — Code Range had none, so
M/O/C labs crashed before Dec 2026), `rk-base.js`, the Windows/AD/Linux/Remote files, then every `rk-<track>.js` built from
`rk-<track>.src.js` (py, git, sql, js, zero, fix, ai, cpp), then `rk-build-code.js`.
All 12 tracks are RangeKit now. Each converted track maps one old stage → one objective with `oldByObj`, so its hand-written
questions, cards and labs stay with that objective; lesson text comes from `code-sections.json` via `SEC()`.

Re-running rk-inject replaces the previous injected block. Add new content files before `rk-build-code.js`,
and add their track/domains to `rk-build-code.js`. Bump the CACHE name in `sw.js` on each deploy.

Any `*.src.js` track: edit the `.src.js` file, never the generated `.js`; `build.sh` regenerates it.
