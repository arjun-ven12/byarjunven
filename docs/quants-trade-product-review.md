# Quant’s Trade landing page review

Build the preview with `QUANTS_TRADE_REDESIGN=true npm run build`. The unflagged build preserves the released product page. The preview uses the existing Quant’s Trade route and existing access enquiry address. The website contains read-only examples and does not connect to a broker.

## Capability inventory

The application repository was reviewed separately. The preview uses the real Guided Trading Day frontend with its built-in demo payloads served locally. The product test results below describe local evidence and fixture behavior, rather than a broker or live-feed certification. Public registration in an owner-approved deployment was not verified.

| Capability | Classification and scope |
| --- | --- |
| Market Intelligence and scanning | **Implemented, interface and fixture verified.** An owned scanner provides ranked opportunities and can feed proposals under configured data and permission boundaries. The landing shows the actual built-in Scanner demo with simulated entries. No live market-feed result was verified. |
| Financial Research Lab | **Implemented, source and fixture verified.** Research workspaces persist projects and thesis updates. Provider coverage, current market evidence, and automatic monitoring depend on configuration. |
| Strategy Lab | **Implemented, source and fixture verified.** The product supports structured rules, experiments, strategy versions and an attribution surface. The product image shows the built-in version history and comparison. |
| AI-assisted strategy creation | **Implemented but experimental.** The drafting and review functions have source and fixture coverage. A new external-provider response was not generated for the landing. The two displayed prompt/rule pairs are labeled illustrative. |
| Deterministic strategy evaluation | **Implemented, tested locally.** Contract and interpreter tests exercise the mapping from structured strategy rules to deterministic evaluation, separately from AI drafting. The displayed percentages are sample risk settings, and do not guarantee bounded loss. |
| Historical backtests | **Implemented, tested locally.** Tests cover timing, execution assumptions, and data issues. Product capabilities include costs, path-derived drawdown and risk-adjusted metrics when measured. The website comparison uses a normalized synthetic path, without claiming a backtest for the examples. |
| Monte Carlo simulation | **Implemented, independently exercised here.** The actual stress service returned 500 fixture results. The website shows the maximum-drawdown histogram with the assumptions below. |
| Walk-forward testing | **Implemented, source reviewed.** Disjoint test windows compound out-of-sample results. Candidate selection, where offered, uses training data. The website shows only window structure. |
| Robustness and parameter sensitivity | **Implemented, source reviewed.** Parameter sweeps and execution-cost options exist. The sensitivity chart is a deterministic calculation on synthetic returns under four cost assumptions. |
| Strategy Matrix | **Implemented historical replay, tested locally.** Sector/regime eligibility, shared capital and attributable positions are represented. Dynamic live routing and allocation are unverified. The website matrix is a fictional example of eligibility only. |
| Portfolio intelligence | **Implemented, source and fixture verified.** Portfolio state, scenario comparisons, exposures and attributable activity are implemented. The genuine hero and mobile capture show a paper demo portfolio. |
| Risk Engine | **Implemented, tested locally.** Sizing, exposure and loss constraints inform whether a proposed trade can proceed. The risk example uses the built-in 22-to-18-share adjustment and its separate block explanation. Protections may fail in live market or broker conditions. |
| Moomoo integration | **Implemented with local adapter evidence.** Account and position sync depend on configured OpenD and account permissions. Real-account operation, live order acceptance and recovery were not performed. |
| Paper trading | **Implemented internally and covered with fixtures.** Broker-connected paper requires a supported account. Deployed real-feed automation acceptance and the required paper soak remain outstanding. |
| Supervised and automated live execution | **Implemented paths, activation blocked.** Source and local tests cover gated operation. Readiness documentation requires real-account acceptance, paper soak, and explicit activation. No live order or production token was used for this work. |
| Specialized copilots | **Implemented but provider-dependent.** Research, strategy, matrix and portfolio copilots expose structured assistance. Their precision and live provider output are outside this review. |
| Decision memory and playbooks | **Implemented, source and demo fixture verified.** The playbook records decisions and evidence. This does not train model weights or establish improvement over time. |
| Automation, monitoring and alerts | **Implemented, deployment conditional.** Background jobs, monitoring and alert retries are present. Deployed coverage and broker timing remain unverified. |
| Analytics and attribution | **Implemented, source and replay fixture verified.** Strategy attribution and portfolio replay exist. No observed performance or return guarantee is claimed. |
| Security and governance | **Implemented, source and focused fixture evidence.** The product scopes data by owner, uses reviewed encrypted broker credential storage, and applies approval and live-activation gates. No certification, generalized hosting guarantee, or financial-loss guarantee is implied. |

Audited sources include the product README and live readiness status, the Strategy Lab, Research, Matrix, Portfolio, Demo and execution code, the quantitative engines, and the focused product tests. The website omits the prior landing page’s broad “autonomous live execution” wording in favor of the verified disabled state.

## Validation methodology

The illustrative return series is `[2.4, -1.7, -2.8, 1.3, 3.8, -1.1, 0.6, -2.3, 1.2, 2.1, -1.9, 0.7]` in percent per trade. The site compounds the series from an index of 100. The separate reference series is synthetic. Sensitivity subtracts fixed 0, 10, 25, or 50 basis points per trade before compounding. The walk-forward graphic illustrates windows and does not draw from these returns.

The actual product Monte Carlo service was invoked with an in-memory experiment and result fixture, seed 42, 500 paths, maximum slippage of 15 basis points and partial-fill probability of 10%. Partial fills use the service’s 50–90% fill fraction. Counts by absolute maximum drawdown band of 0–2%, 2–4%, 4–6%, 6–8%, 8–10%, and 10%+ were respectively 0, 66, 260, 145, 29 and 0. This is a stress-method exhibit, not recorded or predicted investment performance.

## Media provenance and next captures

| Slot | Evidence used and desired replacement |
| --- | --- |
| Hero `hero` and `scan` | Actual local Guided Trading Day demo captures. Later, supply a 2.4:1 release-approved analytical workspace and focused 2:1 alternative crop for phones. Keep sample figures labeled. |
| Strategy `strategy` | Actual demo attribution/version history. Later, capture the authenticated Strategy Builder with a sanitized prompt, draft rules and a versioned review. |
| Validation | Current SVGs are mathematical illustrations. Supply authenticated Backtest, Monte Carlo, Walk-Forward and Parameter Sweep captures with reproducible data rights, configuration, cost assumptions, and verified sample outputs. |
| Matrix | Current table is illustrative. Supply a sanitized sector × regime matrix with eligible rules, shared capital, risk constraints and historical replay provenance. |
| Risk `risk` | Actual Guided Trading Day approval capture. Supply a sanitized risk review and both reduced and blocked proposal explanations from an authorized paper run. |
| Broker execution | Supply account-mode, order proposal, approval, and paper history captures. Hide names, account IDs, balances, secrets and private records. Do not market live execution until sign-off. |
| Memory `playbook` | Actual built-in Playbook demo. Supply a sanitized chain linking a research hypothesis, strategy version, test, approval and later review. |
| Founder | Add an approved real portrait through the existing portrait configuration. Historical DisplayZen metrics refer to prior products. [DisplayZen case study](https://arjunven.com/work/displayzen/) |

Open commercial items are a public access destination, release scope, and final Free and Pro inclusions. A complete authorized end-to-end recording would let the website show one consistent example across all stages. The current landing makes the source and status of each exhibit explicit.

## Verification

- Both Astro builds passed. Astro and TypeScript checks reported no diagnostics. All four website tests, 53 focused backend tests, and 25 focused Python engine tests passed.
- Hosted Chromium exercised strategy selection, all four validation views, navigation, FAQ keyboard interaction, links, access enquiries, the no-JavaScript fallback, and layout from 320px to 1920px. Axe found no WCAG A/AA violations in the tested 390px and 1440px states.
- Lighthouse mobile staging scored 99 for performance and 100 for accessibility, with 2.0 seconds LCP and 0.006 CLS.
- The staging route returned noindex. Production continued serving the previous Quant’s Trade page. Staging uses a temporary Cloudflare account with no Analytics Engine binding. The production analytics wiring and Athena routes remain unchanged.
