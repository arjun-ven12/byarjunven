---
layout: ../../layouts/CaseStudy.astro
slug: blacksealed
---

## Executive Summary

This case study examines how trading decisions—specifically order execution choices and derivative usage—systematically influence portfolio outcomes independent of market direction. Rather than optimizing for returns or predictive accuracy, the analysis focuses on how decision-level mechanics propagate through a trading system to create hidden risk, slippage, and exposure mismatches.

Using a simulated trading environment with live market prices, the study demonstrates that:

- Execution structure (market vs. limit vs. conditional orders) materially affects realized outcomes through slippage and non-execution risk.
- Options introduce non-linear exposure that causes users to significantly misjudge risk when relying on capital deployed alone.
- System design choices, such as settlement architecture, introduce measurable trade-offs between transparency and responsiveness.

From a business analytics perspective, the key contribution is translating low-level trading mechanics into actionable insights that improve decision quality, risk communication, and system design for active investment platforms.

## Problem Definition

### 1.1 Portfolio Decision-Making Under Structural Uncertainty

Individual investors managing multi-asset portfolios face three persistent challenges that are insufficiently addressed by conventional trading platforms.

Execution Uncertainty. Order placement does not guarantee execution at the intended price. During short-term volatility, market orders incur slippage, while limit and conditional orders introduce execution risk. These effects can generate immediate unrealized losses even when the trader’s directional view is correct.

Hidden Risk from Derivatives. When portfolios include options, traditional metrics such as position size or capital deployed become poor proxies for risk. A portfolio that appears small in nominal value may represent substantially larger directional exposure due to leverage and convex payoff structures.

Limited Settlement Transparency. Centralized trading systems store records in proprietary databases, making post-trade reconciliation opaque and limiting users’ ability to verify execution integrity.

These challenges are amplified when investors use conditional strategies (e.g. stop-loss or stop-limit orders) or short-dated options, where timing, volatility, and execution mechanics dominate outcomes.

### 1.2 Research Objectives

This study investigates how analytics-driven system design can improve portfolio decision-making across three dimensions:

1. Execution Analytics – How different order types trade off execution certainty, price efficiency, and opportunity cost under realistic market conditions.
2. Derivative Risk Quantification – How options Greeks (delta, gamma, theta, vega) reveal exposure and decay effects that are invisible in standard P&L views.
3. Settlement Design Trade-offs – Whether integrating blockchain-based settlement meaningfully improves auditability, and at what performance cost.

The goal is not to predict prices, but to surface structural risks that influence outcomes regardless of market direction.

## Data, Assumptions, and Scope

### 2.1 Data Sources

- Equity Prices: Real-time market prices via REST APIs for NASDAQ-listed securities
- Options Data: OPRA feed providing strikes, expirations, implied volatility, and pre-calculated Greeks

All trades are executed in a simulated environment using live market prices, enabling realistic execution behavior without financial risk.

### 2.2 Analytical Scope and Design Choices

To isolate decision-level effects, the analysis adopts a position-centric rather than return-centric scope.

Key Assumptions

- Prices are sourced from a 15-minute delayed feed, simulating a semi-strong efficiency environment where execution logic interacts with established price trends.
- The system operates on a non-margin, wallet-based model. Risk amplification arises solely from instrument leverage (options), not account leverage.

Implementation Trade-offs

- Snapshot Greeks: Option Greeks are captured at order entry to establish a decision-point risk baseline, allowing comparison between expected and realized outcomes.
- Auditability vs. Latency: Blockchain settlement prioritizes tamper-evident recordkeeping over response speed, enabling post-trade verification at the cost of additional confirmation delay.

## System Implementation Overview

### 3.1 Architecture

The system employs a three-tier architecture:

- Application Layer: Node.js
- Persistence Layer: PostgreSQL for trades, holdings, and wallets
- Settlement Layer: Hardhat-based EVM for immutable trade recording

This design separates high-frequency execution from settlement verification, allowing analytics to operate without being tightly coupled to blockchain latency.

### 3.2 Portfolio Accounting

Stock positions use FIFO inventory accounting to track cost basis and realized P&L.

Unrealized P&L is computed via mark-to-market valuation, while realized P&L is derived from matched buy–sell pairs. Portfolio-level exposure is aggregated across instruments to highlight discrepancies between capital deployed and effective risk.

Unrealized P&L calculation:

```text
-- Weighted average cost basis
Avg_Buy_Price = SUM(Trade.price × Trade.quantity) / SUM(Trade.quantity)
                WHERE Trade.tradeType = 'BUY'

-- Mark-to-market unrealized gain/loss
Unrealized_PnL = (Current_Price - Avg_Buy_Price) × Current_Quantity

-- Portfolio-level aggregation
Total_Unrealized = SUM(Unrealized_PnL) ACROSS all
```

Realized P&L calculation:

```text
-- Match FIFO (First In, First Out) for closed positions
Realized_PnL = SUM((Sell_Price - Matched_Buy_Price) × Quantity)
               WHERE StockHolding.currentQuantity = 0
```

### 3.3 Options Analytics

Options contracts store Greeks sourced from the OPRA feed:

### Greeks Calculation Framework

Options contracts store pre-calculated Greeks from OPRA data feed:

- Delta (Δ): ∂Option_Price / ∂Underlying_Price ∈ [0, 1] for calls, [-1, 0] for puts<br />Interpretation: 0.70 delta → $1 move in underlying ≈ $0.70 move in option
- Gamma (Γ): ∂Delta / ∂Underlying_Price<br />Measures delta convexity; high gamma → delta changes rapidly
- Theta (Θ): ∂Option_Price / ∂Time<br />Time decay; typically negative for long positions (premium erosion)
- Vega (ν): ∂Option_Price / ∂Implied_Volatility<br />Volatility sensitivity; long options benefit from IV expansion
- Implied Volatility (IV): Volatility parameter that equates Black-Scholes theoretical price to market price

These metrics enable decomposition of option performance into directional, temporal, and volatility-driven components.

## Logic Flow (Visual + Explanation)

### 4. 1 Stock Order Execution Decision Tree

<img src="/images/stock-execution-1200.webp" class="flow-stock" width="1200" height="1831" alt="Stock order execution decision tree" loading="lazy" decoding="async" />

### 4.2 Options Trade Logic Flow

<img src="/images/options-execution-1200.webp" class="flow-options" width="702" height="3200" alt="Options trade logic flow" loading="lazy" decoding="async" />

## Results and Observations

### 5.1 Execution Structure and Equity Outcomes

Analysis of executed equity trades reveals consistent trade-offs between execution certainty and price efficiency.

- Market Orders execute immediately but frequently incur negative slippage during volatile periods, leading to immediate unrealized losses.
- Limit Orders achieve superior entry prices and reduced slippage but exhibit higher non-execution rates when prices move rapidly.
- Stop-Market and Stop-Limit Orders often trigger during sharp price movements, converting intended risk controls into loss-amplifying mechanisms.

Business Insight: Directional accuracy alone is insufficient. Traders using disciplined execution structures systematically outperform those prioritizing immediacy without regard to slippage.

### 5.2 Leverage and Outcome Dispersion in Options Trading

Options positions exhibit significantly higher dispersion of outcomes relative to capital deployed.

Even when traders correctly anticipated price direction, positions frequently resulted in losses due to:

- Underestimation of theta, particularly in short-dated contracts
- Failure to account for implied volatility contraction following events

Business Insight: Users consistently misprice time and volatility risk, suggesting the need for analytics that surface decay-adjusted break-even thresholds at the point of trade.

### 5.3 Exposure Perception vs. Actual Risk

Aggregating option deltas across contracts reveals that portfolios with modest wallet balances often represent substantially larger synthetic exposure.

Business Insight: Presenting exposure-normalized metrics (e.g. delta-adjusted notional exposure) materially improves risk comprehension compared to nominal portfolio value alone.

### 5.4 Settlement Architecture Trade-offs

Blockchain-based settlement introduces confirmation latency relative to database-only execution but provides a tamper-evident audit trail for trade reconciliation.

Business Insight: For retail analytics platforms, blockchain adds value primarily as a post-trade verification layer rather than a real-time execution mechanism.

## Conclusion

This case demonstrates that portfolio outcomes are shaped as much by decision structure and system design as by market movement.

From a business analytics standpoint:

- Execution analytics can reduce slippage-related losses without altering asset selection.
- Derivative risk metrics must be reframed in user-centric terms to correct systematic misperception.
- Architectural transparency introduces measurable trade-offs that should be aligned with user trust and regulatory needs.

By focusing on how decisions propagate through financial systems, analytics can shift user behavior toward more disciplined execution, better risk awareness, and more informed trade-offs between speed, leverage, and transparency.
