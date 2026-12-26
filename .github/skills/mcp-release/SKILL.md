---
name: mcp-release
description: Prepare or verify an npm release of @euinvoiceapi/mcp-server, including version bumps, release PRs, Git tags, GitHub Releases, and Trusted Publishing.
---

# Release the MCP adapter

Use the [release instructions](../../../README.md#release-to-npm) as the
source of truth. This skill prepares and checks releases; leave commits,
pushes, tags, GitHub Releases, and npm publication to the maintainer.

1. Check the MCP worktree, remote, npm versions, and GitHub tags before
   proposing a version. Review changes since the last release. A public
   OpenAPI schema diff is a signal to review compatibility, not a reason to
   bump the version automatically.
2. Prepare a release PR with the agreed version in both npm manifests and in the
   README setup example. Run `npm test` and `npm run test:consumer`; the latter
   checks the packed README and the version advertised by the installed MCP server.
   For contract changes, run
   `npm run contract:check` and review any affected tool behavior separately.
3. After the PR passes `Verify MCP package` and is merged, confirm that
   the merge commit is on `origin/main`, that its package version matches
   the intended tag, and that the version is not already published.
4. For a new npm version, give the maintainer the command to publish a stable
   GitHub Release targeting that exact commit. Include user-facing changes and
   a comparison link to the previous tag, then give commands to check the
   publish workflow and npm. A push or merge alone does not publish.
5. To document an already-published version, verify its npm `gitHead` and tag
   that commit rather than current `main`. A stable GitHub Release would
   trigger npm publishing again; suggest a tag and draft release unless the
   publish workflow is guarded against that duplicate.
