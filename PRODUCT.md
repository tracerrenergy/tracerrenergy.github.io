# Tracerr website product context

<!-- impeccable:product-schema 1 -->

## Platform

web

## Mission

Make settlement in flexible energy markets effortless, verifiable, and
dispute-free—from daily `D+1` revenue estimates to monthly settlements,
revisions, and annual true-ups.

## Users

Primary buyer and daily operator: flexibility operators and optimisers
(settlement managers as daily operators; commercial, trading, finance, and
engineering leadership as economic stakeholders). Downstream counterparties—most
importantly asset owners, alongside suppliers and BRPs—consume managed,
scoped views of their expected and settled payouts and interact with the same
evidence record.

## Why Settlement Breaks in Flexible Energy

Traditional wholesale generation (wind, gas, solar) moves large volumes through
relatively simple settlement rules where spreadsheet overhead is tolerable.
Flexible assets (batteries, multi-market portfolios) sell smaller volumes
stacked across interconnected, fast-evolving markets and fees, settled across
mismatched aggregation levels (portfolio, pool, subpool, asset) and multiple
parties (TSOs, market operators, exchanges, BRPs, suppliers, asset owners).
When one link breaks or a rule/licence assumption is missed, teams suffer:
- Heavy operational overhead juggling disconnected Excel sheets and debugging
  opaque TSO aggregates whose intermediate calculations are hidden.
- Blocked or delayed cash flow and large unexpected financial claims from
  settlement oversights, wrong trading assumptions, or missing licences/exemptions.
- Reputational damage and distrust when asset-owner settlements are opaque,
  challenged, or repeatedly corrected without clear lineage.

## Product Purpose and Core Workflow

Companies view settlement as operational overhead—they want it to run
reliably without burying engineers or settlement managers. Tracerr runs one
causally connected **Market-In → Asset → Client-Out** calculation chain across
five operational stages:

1. **Daily `D+1` Expected Views (Internal & Client):** Run automated data
   checks, out-of-the-box market & fee engines (across portfolio, pool, and
   asset levels), and custom client contract allocation rules every day so
   neither internal teams nor asset owners fly blind.
2. **Market Invoice Reconciliation (`M+1` — UI Entry Point 1):** Match incoming
   TSO and market operator invoices (one-off monthly statements or multi-run
   schedules like Elexon `II` → `RF`) against internal `D+1` estimates. Auto-approve
   within tolerance, debug large differences through intermediate calculations,
   fix internal inputs, trigger agent-assisted TSO disputes, or allocate
   accepted market deltas across assets as governed corrections that propagate
   automatically into client candidates.
3. **Monthly Client Settlement Review & Managed Q&A (`M+1` — UI Entry Point 2):**
   Review monthly client settlement candidates across portfolio and asset
   levels, apply adjustments if needed, and accept/publish. Asset owners get
   managed transparency (sharing verifiable proof up to a governed boundary
   without exposing pool trading IP), query drivers via Ask Tracerr AI, and
   accept or log structured disputes pinned to the exact period and data series.
4. **Same-Period Re-runs & Multi-Run Revisions (`v1` → `v2`):** When fresh data,
   a resolved TSO/client dispute, or a later market run (`SF`, `R1`, `R3`, `RF`)
   arrives for an already-settled month, Tracerr calculates the new version
   (`v2`) for that period. Users inspect `v1` vs. `v2` differences across
   portfolio and asset levels and verify that linked disputes are resolved,
   while downstream accounting/payment systems compute net payment deltas and
   execute cash movements.
5. **Quarterly & Annual Contract True-ups:** Evaluate multi-period contract
   clauses (annual availability guarantees, cycle caps, tiered revenue shares,
   yearly network/capacity tariff reconciliations) across accepted monthly
   settlements.

## Positioning

Lead with the operational reality and settlement workflow for UK and European
flexible energy teams—eliminating Excel overhead, unexpected claims, and client
distrust—supported by two core pillars:
1. **The Settlement Engine & Workflow Platform** (connected `D+1` to `M+X`
   workflow, governed managed transparency, data-pinned disputes, and
   evidence-backed AI).
2. **Out-of-the-Box Market & Fee Calculations** (UK Elexon BSC, NESO balancing
   services, grid costs & licence exposure, and EU TSO / Belgian portfolio
   settlement models, extensible with custom client contract allocations in Python).

## Capabilities and Constraints

- The current product repo provides a Python library, API, MCP agent tools, UI,
  and UK and Belgian calculations for labelled time series, calculation
  lineage, settlement streams, checks, closure review, version comparison,
  reconciliation, and P&L.
- **Boundary on deltas and payments:** On a re-run of an already-settled period,
  Tracerr computes the full new settlement candidate (`v2`) and makes the
  difference between `v1` and `v2` observable across portfolio and asset views;
  Tracerr does **not** emit payment-delta invoices or execute payments, which
  belong to downstream invoicing/ERP systems.
- Cross-organisation client portals, structured dispute workflows, automated
  TSO ticket/email dispute agents, and broader EU rule sets combine active
  capabilities with progressive roadmap milestones—distinguish current capabilities
  honestly from planned extensions.
- Finance P&L, trading expectations, market invoices, and bilateral client
  settlements are distinct perspectives reconcilable to the same underlying evidence.

## Product Principles

1. Lead with operational clarity, risk reduction, and the two concrete
   settlement manager workflows (Incoming Market Invoices and Monthly Client
   Settlements) rather than abstract DAG jargon.
2. Keep every figure tied to its period, aggregation scope, version, and source evidence.
3. Show how upstream market updates causally propagate to downstream client
   settlements while preserving managed transparency boundaries.
4. Distinguish current capabilities and Tracerr's calculation boundary (`v1`/`v2`
   candidates vs. downstream payment tracking) honestly.
