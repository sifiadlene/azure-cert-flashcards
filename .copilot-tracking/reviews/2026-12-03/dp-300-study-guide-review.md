# DP-300 study guide and deck review

- **Review date:** 2026-12-03
- **Guide:** [Study guide for Exam DP-300: Administering Microsoft Azure SQL Solutions](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300)
- **Visible page update date:** 2026-10-30 (`Last updated on 10/30/2026`)
- **Current objectives effective:** 2026-10-27 (`Skills measured as of October 27, 2026`)
- **Revision:** Microsoft does not display a numeric revision identifier. The effective date above identifies the current skills version reviewed here. The page HTML also had an `updated_at` metadata value of 2026-11-30T22:40:00Z; it is not substituted for the page's visible update date.
- **Upcoming objectives:** No upcoming skills set or future effective date was displayed on the guide page during this review.
- **Retirement or replacement:** No DP-300 retirement or exam-replacement notice was found on the certification page or in Microsoft's retired-certification page search on 2026-12-03. This records the result of that check, not a prediction about future status. The certification page does say that the legacy Learn practice assessment is no longer updated and recommends its newer assessment experience; that is an assessment notice, not an exam retirement.
- **Practice assessment:** The existing catalog entry points to Microsoft's DP-300 assessment (`assessmentId=58`): <https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/practice/assessment?assessment-type=practice&assessmentId=58&practice-assessment-type=certification>.
- **Deck reviewed:** `flashcards/dp300_flashcards_2026-12-03.csv`, version `2026-12-03`, 42 cards.

## Current domains and weighting

| Official domain | Published weight | Cards | Deck share |
|---|---:|---:|---:|
| Plan and implement data platform resources | 15–20% | 8 | 19.0% |
| Implement a secure environment | 20–25% | 9 | 21.4% |
| Monitor, configure, and optimize database resources | 20–25% | 9 | 21.4% |
| Configure and manage automation of tasks | 15–20% | 7 | 16.7% |
| Plan and configure a high availability and disaster recovery (HA/DR) environment | 20–25% | 9 | 21.4% |

The primary domain counts are within the published ranges. The generated deck uses abbreviated domain tags; the table below maps the official objectives to those tags and question IDs.

## Objective-to-card evidence

### Plan and implement data platform resources

| Official objective(s) | Card evidence |
|---|---|
| Recommend a database offering based on specific requirements | `PlanImplement/OfferingSelection` — `dp300-9f9d6c50b246` |
| Choose an automated deployment method | `PlanImplement/AutomatedDeployment` — `dp300-429300cb2eac` |
| Identify use cases for Azure Arc-enabled SQL services; identify use cases for Azure SQL Database in Microsoft Fabric | `PlanImplement/ArcAndFabricUseCases` — `dp300-281aad61d7a2` |
| Plan for table partitioning; recommend a database sharding solution; configure table partitioning | `PlanImplement/PartitioningAndSharding` — `dp300-6ed313a016b1` |
| Deploy database offerings on selected platforms; deploy hybrid SQL Server solutions; apply patches and updates for hybrid and IaaS deployment | `PlanImplement/PlatformDeploymentAndPatching` — `dp300-a22a835c121f` |
| Configure Azure SQL Database, Azure SQL Managed Instance, and SQL Server on Azure VMs for scale and performance; configure data compression | `PlanImplement/ScaleAndCompression` — `dp300-82175769b528` |
| Evaluate migration requirements and online/offline strategies; implement online/offline migration; implement a migration to Azure | `PlanImplement/MigrationStrategy` — `dp300-cc0b23c952d2` |
| Implement a migration between Azure SQL services; implement Managed Instance database copy and move; troubleshoot a migration | `PlanImplement/MigrationBetweenServices` — `dp300-103f2b011315` |

### Implement a secure environment

| Official objective(s) | Card evidence |
|---|---|
| Configure Microsoft Entra ID authentication for Azure SQL Database, Managed Instance, and SQL Server; configure authentication for SQL on Azure VMs and Managed Instance | `Secure/EntraAuthentication` — `dp300-f93ccb9d4375` |
| Configure security principals; create users from Microsoft Entra identities; configure database/object permissions using graphical tools; apply least privilege | `Secure/PrincipalsAndPermissions` — `dp300-646caa37ba00` |
| Troubleshoot authentication and authorization; manage authentication and authorization by using T-SQL | `Secure/TsqlAuthorizationTroubleshooting` — `dp300-bdfa3014d550` |
| Implement TDE and object-level encryption; protect data in transit | `Secure/TdeAndObjectEncryption` — `dp300-e758ca0711c4` |
| Implement Always Encrypted and Always Encrypted with secure enclaves | `Secure/AlwaysEncrypted` — `dp300-cb161c6e19dd` |
| Configure private links and service endpoints | `Secure/PrivateConnectivity` — `dp300-3e43d7d4b232` |
| Configure server- and database-level firewall rules | `Secure/FirewallRules` — `dp300-3d32190006df` |
| Apply data classification; configure server/database audits; implement change data tracking, dynamic data masking, Azure SQL ledger, and row-level security | `Secure/ClassificationAndAuditing` — `dp300-4294522e016d`; `Secure/ComplianceControls` — `dp300-a38dc4b35c9a` |

### Monitor, configure, and optimize database resources

| Official objective(s) | Card evidence |
|---|---|
| Prepare an operational performance baseline; determine sources for metrics; interpret metrics | `MonitorOptimize/BaselineAndMetrics` — `dp300-d1a38571de62` |
| Configure and monitor activity/performance; monitor by using Database Watcher and Extended Events | `MonitorOptimize/WatcherAndEvents` — `dp300-98777a37b92a` |
| Configure and monitor Query Store; monitor by using Intelligent Insights | `MonitorOptimize/QueryStoreAndInsights` — `dp300-aafea80a6f16` |
| Identify and resolve session blocking; identify performance issues using DMVs | `MonitorOptimize/BlockingAndDmv` — `dp300-e2479c86e24a` |
| Identify and implement index changes; recommend query-construct modifications; review execution plans | `MonitorOptimize/QueryPlanAndIndexes` — `dp300-628c845ed1d5` |
| Implement index maintenance, statistics maintenance, and database integrity checks | `MonitorOptimize/MaintenanceAndIntegrity` — `dp300-3d5e459d5367` |
| Configure automatic tuning and server settings for performance | `MonitorOptimize/AutomaticTuningAndIqP` — `dp300-b9c225a1448d` |
| Configure Resource Governor for performance | `MonitorOptimize/ResourceGovernor` — `dp300-fb31185c982e` |
| Implement database-scoped configuration; configure compute/storage scaling; identify IQP use cases | `MonitorOptimize/ScalingAndConfiguration` — `dp300-f5309d3ba60e` |

### Configure and manage automation of tasks

| Official objective(s) | Card evidence |
|---|---|
| Create/manage SQL Server Agent jobs; manage schedules for maintenance jobs | `Automation/AgentJobsAndSchedules` — `dp300-8dd473faea2b` |
| Configure job alerts and notifications; troubleshoot SQL Server Agent jobs | `Automation/JobAlertsTroubleshooting` — `dp300-e10db8041159` |
| Automate deployments with ARM and Bicep | `Automation/ArmBicepDeployment` — `dp300-0c2e36ae0683` |
| Automate deployments with Azure PowerShell and Azure CLI | `Automation/PowerShellAndCli` — `dp300-afcce814c041` |
| Monitor and troubleshoot deployments | `Automation/DeploymentTroubleshooting` — `dp300-af2047524f45` |
| Create and configure elastic jobs | `Automation/ElasticJobsAndTasks` — `dp300-af52a62a02bb` |
| Create/configure automated database tasks; configure task alerts/notifications; troubleshoot automated tasks | `Automation/ElasticJobsAndTasks` — `dp300-af52a62a02bb`; `Automation/DatabaseTaskMonitoring` — `dp300-3c262a0576a3` |

### Plan and configure a high availability and disaster recovery environment

| Official objective(s) | Card evidence |
|---|---|
| Recommend an HA/DR strategy based on RPO/RTO; evaluate hybrid and Azure-specific HA/DR; plan an HA/DR test | `HADR/StrategyAndTesting` — `dp300-b111b480964a` |
| Recommend a backup/restore strategy; perform native database backups and restores | `HADR/BackupRestoreStrategy` — `dp300-209495f269f0`; `HADR/NativeBackupRestoreTsql` — `dp300-7cdeab9a76e3` |
| Restore to a point in time; configure long-term retention | `HADR/PointInTimeAndRetention` — `dp300-55c3faaf49de` |
| Back up/restore by using T-SQL; back up to and restore from cloud storage | `HADR/TsqlAndCloudBackup` — `dp300-d04ce0d334e6`; `HADR/NativeBackupRestoreTsql` — `dp300-7cdeab9a76e3` |
| Configure active geo-replication and failover groups | `HADR/GeoReplicationAndFailoverGroups` — `dp300-a604a9a2a831` |
| Configure Always On availability groups on Managed Instance and Azure VMs | `HADR/AvailabilityGroups` — `dp300-c1cd9a1cc788` |
| Configure Always On Failover Cluster Instances on Azure VMs and configure log shipping | `HADR/FciAndLogShipping` — `dp300-ee9a740bca5a` |
| Monitor and troubleshoot an HA/DR solution | `HADR/MonitoringAndTroubleshooting` — `dp300-80870a1cbdcc` |

## Revision and change-log evidence

The guide page says the current skills are measured as of October 27, 2026. Its visible change log contains these rows:

- “Implement a secure environment” → “Implement a secure environment”: **No change**.
- “Implement security for data at rest and data in transit” → the same functional group: **Minor**.

No numbered revision, full predecessor objective text, or future effective date is published on the page as reviewed. The Microsoft page's visible update date (October 30) is retained separately from the objective-effective date (October 27) and this review date (December 3).

## Unresolved gaps and review status

This review is recorded as **gaps**, not aligned. The 42 cards provide scenario-level coverage mapped to every listed objective, but they do not exercise every platform-specific prerequisite, T-SQL syntax path, deployment configuration, or operational runbook; the mapping is evidence of topic coverage, not proof of exhaustive task proficiency. The guide does not publish a numeric revision or upcoming objective set, and only the two change-log rows above were visible during review. DP-300 French text was translated manually because `tools/translate-decks.mjs` could not run without Azure Translator credentials; English/French structural parity was validated, but the translation itself still merits a human language review.
