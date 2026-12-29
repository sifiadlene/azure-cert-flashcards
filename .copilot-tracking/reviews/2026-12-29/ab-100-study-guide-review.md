# AB-100 study-guide review

Reviewed on **2026-12-29** against the official English AB-100 guide revision
dated **2026-12-11** and deck version **2026-12-29**
(`flashcards/ab100_flashcards_2026-12-29.csv`, 77 cards).

The 2026-12-29 deck only reorders answer options and edits distractor and option
wording (issue `#62`). Prompts, tags, Back explanations, and Extra are unchanged
from `flashcards/ab100_flashcards_2026-04-02.csv`. Card counts and row
references below were therefore computed from the 2026-04-02 CSV. The
2026-12-29 CSV was not present in the reviewed checkout, so it was not checked
that row order is unchanged.

The guide lists only **upcoming** objectives: “Skills measured as of January 11,
2027.” The objectives in force until then are not published on the page. **The
deck was not regenerated for the upcoming objectives.** It is not labeled
aligned.

## Revision evidence

- The live [English AB-100 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-100)
  displays `Last updated on 2026-12-11` (`2026-12-11T21:46:00Z`). The
  `updated_at` metadata is also `2026-12-11T21:46:00Z`. `ms.date` is
  `2026-11-04` and was not used. This matches `pageUpdatedOn` in
  `catalog/study-guide-dates.json`.
- The live page has one objectives section: “Skills measured as of January 11,
  2027.” There is no current or “prior to” objective section.
- The available Internet Archive captures for 2026 are
  [2026-05-17](http://web.archive.org/web/20260517042834/https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-100),
  [2026-10-04](http://web.archive.org/web/20261004121755/https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-100),
  and [2026-12-13](http://web.archive.org/web/20261213043302/https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-100).
  - The 2026-12-13 capture matches the live page (January 11, 2027 objectives;
    page date 2026-12-11).
  - The 2026-10-04 capture (page date 2026-08-16) shows “Skills measured as of
    October 14, 2026.”
  - No capture covers the 2026-10-21 revision. Its objective text, and the
    2026-11-16 effective date in the previous review record, could not be
    re-verified.

### Official change log (as published)

| Skill area prior to January 11, 2027 | Skill area as of January 11, 2027 | Change |
| --- | --- | --- |
| Audience profile | | No change |
| **Plan AI-powered business solutions** | **Plan AI-powered business solutions** | No change |
| Design overall AI strategy for business solutions | Design overall AI strategy for business solutions | Minor |
| **Design AI-powered business solutions** | **Design AI-powered business solutions** | No change |
| Design AI and agents for business solutions | Design AI and agents for business solutions | Minor |
| Design extensibility of AI solutions | Design extensibility of AI solutions | Minor |
| Orchestrate configuration for prebuilt agents and apps | Orchestrate configuration for prebuilt agents and apps | Minor |

The change log has no Deploy rows. It does not give the exact edits or any
weight change.

### Comparison with the October 14, 2026 objectives (context only)

The 2026-10-04 capture and the live page each list 74 objective bullets.
Comparing them as text shows these differences:

| October 14, 2026 (archived) | January 11, 2027 (live) |
| --- | --- |
| Plan 25–30%, Design 25–30%, Deploy 40–45% | Plan 35–40%, Design 30–35%, Deploy 20–25% |
| … platforms such as Microsoft 365 Copilot, Copilot Studio, and Microsoft Foundry | … platforms such as Microsoft Copilot, Copilot Studio, and Microsoft Foundry |
| Determine when to build custom agents or extend Microsoft 365 Copilot | Determine when to build custom agents or extend Microsoft Copilot |
| Design agents and agent flows with Copilot Studio | Design agents and workflows with Copilot Studio |
| Design agents in Microsoft 365 Copilot | Design agents in Microsoft Copilot |
| Orchestrate the configuration of Microsoft 365 Copilot for Sales and Microsoft 365 Copilot for Service | Orchestrate the configuration of Sales agent in Microsoft Copilot and Service agent in Microsoft Copilot |

These five bullets fall in the four skill groups the change log marks Minor.
The comparison spans an uncaptured intermediate revision, so it does not verify
which edits belong to the January 11, 2027 transition.

## Published weights and deck coverage

| Domain (tag) | Published range (January 11, 2027) | Cards | Share | Topic tags |
| --- | --- | --- | --- | --- |
| Plan AI-powered business solutions (`Planning`) | 35–40% | 22 (rows 1–22) | 28.6% | AgentStrategy, DataPreparation, ROIAnalysis, BuildVsBuy, CloudAdoptionFramework, ModelRouter, DataIntegration, PromptLibrary, SmallLanguageModels, AICoE, DataResidency, MultiDynamics365, PromptEngineering, AIHumanCollaboration, DataAccessibility, CopilotStudioVsExtension, TransferLearning, ScalableDeployment, MultiSourceGrounding, ModelIsolation, PrebuiltVsCustom, FoundryTools |
| Design AI-powered business solutions (`Design`) | 30–35% | 21 (rows 23–43) | 27.3% | NLU, HybridNLU, CopilotCustomization, OmnichannelAgents, TaskAgents, AutonomousAgents, EmbeddedAgents, KnowledgeGrounding, DataProcessing, FallbackTopics, WellArchitected, Connectors, CustomModelIntegration, M365CopilotExtension, MCP, VoiceMode, ComputerUse, AgentReasoning, CrossPlatform, FinanceAIOrchestration, CopilotForService |
| Deploy AI-powered business solutions (`Deploy`) | 20–25% | 34 (rows 44–77) | 44.2% | Monitoring, FeedbackAnalysis, ModelMonitoring, TelemetryAnalysis, PerformanceMetrics, ModelValidation, PromptValidation, EndToEndTesting, CopilotTesting, CopilotALM, ModelALM, DataModelALM, Dynamics365ALM, ResponsibleAI, AgentSecurity, AgentGovernance, PromptSecurity, DataResidency, ModelSecurity, AuditTrails, AccuracyValidation, FairnessValidation, PrivacyCompliance, AdvancedAnalysis, UnifiedGovernance, RootCauseAnalysis, ChangeManagement, A2ATesting, UXAnalysis, ValueRealization, GlobalScale, ThirdPartyALM, SecurityTesting, OptimizationStrategy |

Each card has exactly one tag of the form `AB-100 <Domain> <Topic>`, and the
three counts total all 77 cards. Against the January 11, 2027 ranges, Planning
and Design are under-covered and Deploy is over-represented. The deck's split
falls within the archived October 14, 2026 ranges.

## Upcoming objective-to-card assessment

The objectives are from the live guide under “Skills measured as of January 11,
2027.” Card references are one-based CSV data rows (the header is not counted).
“Partial” means the card is relevant but does not show that every task nuance in
the objective is tested. “Gap” means no card directly addresses the objective.
All 74 bullets were checked: 66 are Partial and 8 are Gap. The objectives in
force before January 11, 2027 could not be assessed because their text is not
available.

| Official objective | Card rows | Assessment |
| --- | --- | --- |
| **Plan AI-powered business solutions (35–40%)** | | |
| *Analyze requirements for AI-powered business solutions* | | |
| Assess the use of agents in task automation, data analytics, and decision-making | 1, 14, 22 | Partial: automation and decision support are represented; the data-analytics use is only implicit. |
| Review data for grounding, including accuracy, relevance, timeliness, cleanliness, and availability | 2, 7, 19 | Partial: cleaning, real-time availability, and multi-source grounding are represented; relevance and timeliness criteria are not explicit. |
| Organize business solution data to be available for other AI systems | 15, 7 | Partial: open-standard data layers and virtual integration are represented. |
| *Design overall AI strategy for business solutions (change log: Minor)* | | |
| Implement the AI adoption process from the Cloud Adoption Framework for Azure | 5 | Partial: a single card. |
| Design the strategy for building AI and agents in business solutions | 1, 16, 18 | Partial. |
| Design a multi-agent solution by using platforms such as Microsoft Copilot, Copilot Studio, and Microsoft Foundry | 1, 12, 68 | Partial: multi-agent orchestration is represented; choosing among the three platforms is not explicit. |
| Develop the use cases for prebuilt agents in the solution | 4, 21 | Partial: prebuilt-versus-custom decisions only. |
| Define the solution rules and constraints when building AI components with Copilot Studio, Microsoft Foundry and Microsoft Foundry Tools | — | Gap: no card directly tests solution rules or constraints. |
| Determine the use of generative AI and knowledge sources in agents built with Copilot Studio | 24, 30, 32 | Partial. |
| Determine when to build custom agents or extend Microsoft Copilot | 4, 16 | Partial: the cards use the earlier name “Microsoft 365 Copilot.” |
| Determine when custom AI models should be created | 9, 20, 35 | Partial: no card directly tests the decision to create a custom model. |
| Provide guidelines for creating a prompt library | 8 | Partial: a single card. |
| Develop the use cases for customized small language models for the solution | 9, 17 | Partial. |
| Provide prompt engineering guidelines and techniques for AI-powered business solutions | 13 | Partial: only multilingual and cultural guidance. |
| Include the elements of the Microsoft AI Center of Excellence | 10 | Partial: a single card. |
| Design AI solutions that use multiple Dynamics 365 apps | 12 | Partial: a single card. |
| *Evaluate the costs and benefits of an AI-powered business solution* | | |
| Select ROI criteria for AI-powered business solutions, including the total cost of ownership | 3, 4, 21 | Partial. |
| Create an ROI analysis for the proposed AI solution for a business process | 3, 73 | Partial. |
| Analyze whether to build, buy, or extend AI components for business solutions | 4, 16, 21 | Partial. |
| Implement a model router to intelligently route requests to the most suitable model | 6 | Partial: a single card about the routing strategy. |
| **Design AI-powered business solutions (30–35%)** | | |
| *Design AI and agents for business solutions (change log: Minor)* | | |
| Design business terms for Copilot in Dynamics 365 apps for customer experience and service | 25 | Partial: business terms appear in a Dynamics 365 Sales scenario. |
| Design customizations of Copilot in Dynamics 365 apps for customer experience and service | 25, 43 | Partial. |
| Design connectors for Copilot in Dynamics 365 Sales | 34 | Partial: covers Copilot Studio connectors for a sales agent, not Copilot in Dynamics 365 Sales specifically. |
| Design agents for integration with Dynamics 365 Contact Center channels | 26 | Partial: a single card. |
| Design task agents | 27 | Partial. |
| Design autonomous agents | 28 | Partial. |
| Design prompt and response agents | — | Gap. |
| Propose Microsoft Foundry Tools for a given requirement | 22 | Partial: the answer uses the earlier name “Azure AI Foundry.” |
| Propose code-first generative pages and the use of an agent feed for apps | 29 | Partial. |
| Design topics for Copilot Studio, including fallback | 24, 32 | Partial. |
| Design data processing for AI models and grounding | 31, 2 | Partial. |
| Design a business process to include AI components in a Power Apps canvas app | 29 | Partial: embeds an agent in a canvas app; business-process design is not explicit. |
| Apply the Microsoft Power Platform Well-Architected Framework to intelligent application workloads | 33 | Partial: performance efficiency pillar only. |
| Determine when to use standard natural language processing, conversational language understanding, or generative AI orchestration in Copilot Studio | 23, 24, 32 | Partial. |
| Design agents and workflows with Copilot Studio | 16, 27 | Partial: workflow orchestration is represented; Copilot Studio workflows are not tested directly. |
| Design prompt actions in Copilot Studio | — | Gap. |
| *Design extensibility of AI solutions (change log: Minor)* | | |
| Design AI solutions by using custom models in Microsoft Foundry | 35 | Partial: uses the earlier name “Azure AI Foundry.” |
| Design agents in Microsoft Copilot | 36 | Partial: uses the earlier name “Microsoft 365 Copilot.” |
| Design agent extensibility in Copilot Studio | 34 | Partial. |
| Design agent extensibility with Model Context Protocol in Copilot Studio | 37 | Partial: framed as context sharing between agents. The framing was not checked against current Copilot Studio MCP documentation. |
| Design agents to automate tasks in apps and websites by using Computer Use in Copilot Studio | 39 | Partial: a single card. |
| Design agent behaviors in Copilot Studio, including reasoning and voice mode | 38, 40 | Partial. |
| Optimize solution design by using agents in Microsoft 365, including Teams and SharePoint | 41, 30 | Partial. |
| *Orchestrate configuration for prebuilt agents and apps (change log: Minor)* | | |
| Orchestrate AI features in Dynamics 365 apps for finance and supply chain | 42 | Partial: a single generic card. |
| Orchestrate AI features in Dynamics 365 apps for customer experience and service | 43, 25 | Partial. |
| Propose Microsoft 365 agents for business scenarios | — | Gap: card 36 covers extensibility, not choosing Microsoft 365 agents. |
| Orchestrate the configuration of Sales agent in Microsoft Copilot and Service agent in Microsoft Copilot | 43 | Partial: Service only, with the earlier name “Microsoft 365 Copilot for Service”; the Sales agent is not covered. |
| Propose Microsoft Power Platform AI features, including AI hub | — | Gap. |
| Design interoperability of the finance and operations agent chats to use additional knowledge sources | — | Gap. |
| Recommend the process of adding knowledge sources to in-app help and guidance for Dynamics 365 Finance or Dynamics 365 Supply Chain Management apps | — | Gap. |
| **Deploy AI-powered business solutions (20–25%)** | | |
| *Analyze, monitor, and tune AI-powered business solutions* | | |
| Recommend the process and tools required for monitoring agents | 44, 68 | Partial: no specific monitoring tool is named. |
| Analyze backlog and user feedback of AI and agent usage | 45, 72 | Partial: backlog analysis is not explicit. |
| Apply AI-based tools to analyze and identify issues and perform tuning | 67 | Partial. |
| Monitor agent performance and metrics | 44, 48, 77 | Partial. |
| Interpret telemetry data for performance and model tuning | 46, 47, 69 | Partial. |
| *Manage the testing of AI-powered business solutions* | | |
| Recommend the process and metrics to test agents | 64, 71 | Partial. |
| Create validation criteria of custom AI models | 49 | Partial: a single card. |
| Validate effective Copilot prompt best practices | 50 | Partial: a single card. |
| Design end-to-end test scenarios of AI solutions that use multiple Dynamics 365 apps | 51 | Partial: a single card. |
| Build the strategy for creating test cases by using Copilot | 52 | Partial: a single card. |
| *Design the ALM process for AI-powered business solutions* | | |
| Design the ALM process for data used in AI models and agents | 55 | Partial. |
| Design the ALM process for Copilot Studio agents, connectors, and actions | 53 | Partial: a single card. |
| Design the ALM process for Microsoft Foundry Agents Service | — | Gap: card 54 covers custom-model MLOps, not Foundry Agent Service. |
| Design the ALM process for custom AI models | 54 | Partial. |
| Design the ALM process for AI in Dynamics 365 apps for finance and supply chain | 56 | Partial: generic Dynamics 365 ALM, not specific to these apps. |
| Design the ALM process for AI in Dynamics 365 apps for customer experience and service | 56 | Partial: generic Dynamics 365 ALM, not specific to these apps. |
| *Design responsible AI, security, governance, risk management, and compliance* | | |
| Design security for agents | 58, 76 | Partial. |
| Design governance for agents | 59, 68 | Partial. |
| Design model security | 62, 20 | Partial. |
| Analyze solution and AI vulnerabilities and mitigations, including prompt manipulation | 60, 76 | Partial. |
| Review solution for adherence to responsible AI principles | 57, 65 | Partial. |
| Validate data residency and movement compliance | 61, 11, 66 | Partial. |
| Design access controls on grounding data and model tuning | 62, 58 | Partial. |
| Design audit trails for changes to models and data | 63 | Partial: a single card. |

Cards 18 (ScalableDeployment), 70 (ChangeManagement), 74 (GlobalScale), and 75
(ThirdPartyALM) support audience-profile responsibilities, such as adoption and
third-party environment strategy, rather than a specific skill bullet.

## Unresolved gaps

- **Current objectives unavailable.** The live guide shows only the January 11,
  2027 objectives, and no archive capture covers the objectives in force now.
  No current-objective crosswalk was possible. The previous record's 2026-11-16
  effective date and change-log notes were not re-verified.
- **Change-log detail unverified.** Four skill groups are marked Minor, without
  exact edits. The archived October 14, 2026 comparison spans an uncaptured
  revision, so it cannot attribute edits to January 11, 2027.
- **Eight objectives have no direct card:**
  - solution rules and constraints
  - prompt and response agents
  - prompt actions in Copilot Studio
  - proposing Microsoft 365 agents
  - Power Platform AI features and AI hub
  - finance and operations agent chats with additional knowledge
  - knowledge sources for Dynamics 365 Finance or Supply Chain Management in-app
    help
  - ALM for Microsoft Foundry Agents Service
- **Partial coverage.** The other 66 objectives are partially covered. Many rely
  on a single card.
- **Domain imbalance.** Planning is 28.6% (range 35–40%), Design is 27.3%
  (30–35%), and Deploy is 44.2% (20–25%).
- **Outdated product names in prompts:**
  - Microsoft 365 Copilot in cards 4, 16, 36, and 43 (card 43 says Microsoft
    365 Copilot for Service)
  - Azure AI Foundry in cards 22, 35, and 54

  No card covers configuring the Sales agent in Microsoft Copilot.
- **No regeneration.** The 2026-12-29 deck rebalances answer options only
  (issue `#62`). Card content was not updated for the January 11, 2027
  objectives.
- **Deck file not inspected.** Counts and rows come from the 2026-04-02 CSV
  because the 2026-12-29 file was not in the reviewed checkout.

The app therefore reports this as a completed review with coverage gaps, not
verified deck alignment.

## Sources

- Official guide (retrieved 2026-12-29):
  https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-100
- Internet Archive captures: the 2026-10-04 and 2026-12-13 links above.
- Date snapshot: `catalog/study-guide-dates.json`, AB-100 entry
  (`pageUpdatedOn` 2026-12-11; objectives 2027-01-11).
- Deck evidence: `flashcards/ab100_flashcards_2026-04-02.csv`, with the
  unchanged prompts and tags of deck version 2026-12-29.
- Previous record: `catalog/study-guide-reviews.json`, AB-100 entry (guide
  2026-10-21, deck 2026-04-02, reviewed 2026-11-16), now stale.
