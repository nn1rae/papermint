/** Made from the cases by the plugin in vite.config.ts. */
declare module 'virtual:case-summaries' {
  const summaries: readonly import('./engine/caseSummary').CaseSummary[];
  export default summaries;
}
