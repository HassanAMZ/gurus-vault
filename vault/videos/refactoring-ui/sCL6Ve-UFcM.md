---
guru: refactoring-ui
id: sCL6Ve-UFcM
title: "Working on Tailwind CSS: Watching additional files for changes"
date: 20190301
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 47:20
url: https://www.youtube.com/watch?v=sCL6Ve-UFcM
transcript: youtube-captions
tags: [webpack, configuration, dependencies, postcss, file-watching, development, testing, scope, architecture, nodejs, file-paths, caching, debugging, glob-patterns, tailwind, execution-order]
---

# Working on Tailwind CSS: Watching additional files for changes

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190301 · 47:20 · [watch](https://www.youtube.com/watch?v=sCL6Ve-UFcM)

This live coding session builds a PostCSS plugin that makes webpack rebuild CSS when additional Tailwind configuration files change. It explains dependency registration, Node’s module cache, and watching files with glob patterns, then explores an automatic dependency-loading approach that remains unresolved.

## Lessons

- [2:40](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=160s) Explicitly register configuration files as build dependencies; using a file inside a plugin does not automatically make webpack watch it. Why: Webpack follows dependencies from application entry points and otherwise has no indication that a plugin’s configuration file should trigger rebuilding. #webpack #configuration #dependencies
- [5:45](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=345s) Register an extra watched file by pushing a dependency message containing its path into the PostCSS result’s messages array. Why: The PostCSS loader passes dependency information to webpack, which uses it to trigger rebuilds when registered files change. #postcss #webpack #file-watching
- [11:59](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=719s) Get explicit file-path watching working before adding directory-wide patterns or automatic dependency discovery. Why: Starting with one known file lets him verify the basic rebuild mechanism before expanding the plugin’s scope. #development #testing #scope
- [16:13](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=973s) Reuse webpack’s existing watcher rather than introducing a separate file-watching library. Why: Webpack already handles file watching; this plugin only needs to tell it which additional files matter. #webpack #architecture #dependencies
- [17:46](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=1066s) Resolve user-supplied file paths to absolute paths before registering them as dependencies. Why: The initial implementation uses Node’s path resolution relative to the process’s working directory, then checks the resulting path before adding dependency messages. #nodejs #file-paths #postcss
- [20:28](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=1228s) Clear each watched JavaScript file from Node’s require cache as well as triggering a rebuild. Why: His color change triggers compilation but still produces stale output until the cached module is removed and loaded again. #nodejs #caching #debugging
- [22:42](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=1362s) Expand glob patterns into concrete file paths, then apply the same dependency-registration and cache-clearing logic to each match. Why: The glob-all package accepts an array of patterns and synchronously returns matching files, extending the working explicit-path implementation. #glob-patterns #file-watching #postcss
- [24:55](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=1495s) When testing generated utility classes, update the HTML class name as well as the configuration value. Why: An apparent failure after renaming a color was caused by the demo markup still referencing the old utility, not by the watcher. #testing #debugging #tailwind
- [36:34](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=2194s) A helper that registers PostCSS dependencies needs access to the current plugin execution’s result object. Why: The attempted standalone require helper cannot push dependency messages without that context; a later shared-state workaround also fails because of execution order. #postcss #architecture #execution-order
- [46:22](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=2782s) Keep the working explicit-watch plugin when automatic dependency discovery remains unresolved. Why: The extra plugin successfully watches configuration fragments, while the more automatic alternatives introduce unresolved path and runtime-context problems. #scope #development #configuration

## Quotes

- [4:13](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=253s) "if the file changes and it's still cached then of course you're not going to get the changed version"
- [46:22](https://www.youtube.com/watch?v=sCL6Ve-UFcM&t=2782s) "it's better than what we currently have"
