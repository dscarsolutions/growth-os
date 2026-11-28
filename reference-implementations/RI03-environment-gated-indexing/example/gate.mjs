// RI03: one function decides the environment; everything else reads it. Fails closed.

/**
 * @param {{deployEnv?: string, host?: string, productionHosts: string[]}} input
 * @returns {'production'|'preview'}
 * Production only when the deploy flag says production AND the host is on the allow list.
 */
export function resolveEnvironment({ deployEnv, host, productionHosts }) {
  if (deployEnv !== 'production') return 'preview';
  if (!host || !productionHosts?.includes(host.toLowerCase())) return 'preview';
  return 'production';
}

export function gate(input) {
  const env = resolveEnvironment(input);
  const live = env === 'production';
  return {
    env,
    indexable: live,
    robotsMeta: live ? 'index, follow' : 'noindex, nofollow',
    robotsTxt: live
      ? `User-agent: *\nAllow: /\nSitemap: https://${input.host.toLowerCase()}/sitemap.xml\n`
      : 'User-agent: *\nDisallow: /\n',
    emitSitemap: live,
    // Tags (analytics, ads pixels) only on the live site.
    tagsEnabled: live,
    // Previews send forms to a sandbox sink, never to the real inbox/CRM.
    formMode: live ? 'real' : 'sandbox',
    canonicalHost: live ? input.host.toLowerCase() : null,
  };
}

export function renderTags(g, tagSnippets) {
  return g.tagsEnabled ? tagSnippets.join('\n') : '';
}

export function formTarget(g, { realUrl, sandboxUrl }) {
  return g.formMode === 'real' ? realUrl : sandboxUrl;
}
