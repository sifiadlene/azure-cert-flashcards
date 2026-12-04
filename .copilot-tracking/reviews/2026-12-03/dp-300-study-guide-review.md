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
| Choose an automated deployment method | `PlanImplement/AutomatedDeployment` — `dp300-d82ca078e8c8` |
| Identify use cases for Azure Arc-enabled SQL services; identify use cases for Azure SQL Database in Microsoft Fabric | `PlanImplement/ArcAndFabricUseCases` — `dp300-4ff567d35fd8` |
| Plan for table partitioning; recommend a database sharding solution; configure table partitioning | `PlanImplement/PartitioningAndSharding` — `dp300-34047f8340ed` |
| Deploy database offerings on selected platforms; deploy hybrid SQL Server solutions; apply patches and updates for hybrid and IaaS deployment | `PlanImplement/PlatformDeploymentAndPatching` — `dp300-fd604b6eaf06` |
| Configure Azure SQL Database, Azure SQL Managed Instance, and SQL Server on Azure VMs for scale and performance; configure data compression | `PlanImplement/ScaleAndCompression` — `dp300-e4a8aaf7e5ce` |
| Evaluate migration requirements and online/offline strategies; implement online/offline migration; implement a migration to Azure | `PlanImplement/MigrationStrategy` — `dp300-28d1563884f4` |
| Implement a migration between Azure SQL services; implement Managed Instance database copy and move; troubleshoot a migration | `PlanImplement/MigrationBetweenServices` — `dp300-4500df0fed3c` |

### Implement a secure environment

| Official objective(s) | Card evidence |
|---|---|
| Configure Microsoft Entra ID authentication for Azure SQL Database, Managed Instance, and SQL Server; configure authentication for SQL on Azure VMs and Managed Instance | `Secure/EntraAuthentication` — `dp300-39489bf4f49e` |
| Configure security principals; create users from Microsoft Entra identities; configure database/object permissions using graphical tools; apply least privilege | `Secure/PrincipalsAndPermissions` — `dp300-bd81140b8a70` |
| Troubleshoot authentication and authorization; manage authentication and authorization by using T-SQL | `Secure/TsqlAuthorizationTroubleshooting` — `dp300-eafbd53267d0` |
| Implement TDE and object-level encryption; protect data in transit | `Secure/TdeAndObjectEncryption` — `dp300-bb4376ac3689` |
| Implement Always Encrypted and Always Encrypted with secure enclaves | `Secure/AlwaysEncrypted` — `dp300-15912a5aab7b` |
| Configure private links and service endpoints | `Secure/PrivateConnectivity` — `dp300-5f0ec135e083` |
| Configure server- and database-level firewall rules | `Secure/FirewallRules` — `dp300-5864ae838dd2` |
| Apply data classification; configure server/database audits; implement change data tracking, dynamic data masking, Azure SQL ledger, and row-level security | `Secure/ClassificationAndAuditing` — `dp300-9a8494fbdbfd`; `Secure/ComplianceControls` — `dp300-87828cf20586` |

### Monitor, configure, and optimize database resources

| Official objective(s) | Card evidence |
|---|---|
| Prepare an operational performance baseline; determine sources for metrics; interpret metrics | `MonitorOptimize/BaselineAndMetrics` — `dp300-4bece3b5277a` |
| Configure and monitor activity/performance; monitor by using Database Watcher and Extended Events | `MonitorOptimize/WatcherAndEvents` — `dp300-da36992e2c3b` |
| Configure and monitor Query Store; monitor by using Intelligent Insights | `MonitorOptimize/QueryStoreAndInsights` — `dp300-d19bd7541210` |
| Identify and resolve session blocking; identify performance issues using DMVs | `MonitorOptimize/BlockingAndDmv` — `dp300-1449ef59f466` |
| Identify and implement index changes; recommend query-construct modifications; review execution plans | `MonitorOptimize/QueryPlanAndIndexes` — `dp300-670a68d770db` |
| Implement index maintenance, statistics maintenance, and database integrity checks | `MonitorOptimize/MaintenanceAndIntegrity` — `dp300-34e891093cfc` |
| Configure automatic tuning and server settings for performance | `MonitorOptimize/AutomaticTuningAndIqP` — `dp300-d660d555bb00` |
| Configure Resource Governor for performance | `MonitorOptimize/ResourceGovernor` — `dp300-eaf941837603` |
| Implement database-scoped configuration; configure compute/storage scaling; identify IQP use cases | `MonitorOptimize/ScalingAndConfiguration` — `dp300-3e594de5f30f` |

### Configure and manage automation of tasks

| Official objective(s) | Card evidence |
|---|---|
| Create/manage SQL Server Agent jobs; manage schedules for maintenance jobs | `Automation/AgentJobsAndSchedules` — `dp300-bcf06ed548a6` |
| Configure job alerts and notifications; troubleshoot SQL Server Agent jobs | `Automation/JobAlertsTroubleshooting` — `dp300-6951cfd1e685` |
| Automate deployments with ARM and Bicep | `Automation/ArmBicepDeployment` — `dp300-05590b727178` |
| Automate deployments with Azure PowerShell and Azure CLI | `Automation/PowerShellAndCli` — `dp300-883a1e9ce85f` |
| Monitor and troubleshoot deployments | `Automation/DeploymentTroubleshooting` — `dp300-c1ad42396d6d` |
| Create and configure elastic jobs | `Automation/ElasticJobsAndTasks` — `dp300-aa7c78738cd0` |
| Create/configure automated database tasks; configure task alerts/notifications; troubleshoot automated tasks | `Automation/ElasticJobsAndTasks` — `dp300-aa7c78738cd0`; `Automation/DatabaseTaskMonitoring` — `dp300-66eae3553673` |

### Plan and configure a high availability and disaster recovery environment

| Official objective(s) | Card evidence |
|---|---|
| Recommend an HA/DR strategy based on RPO/RTO; evaluate hybrid and Azure-specific HA/DR; plan an HA/DR test | `HADR/StrategyAndTesting` — `dp300-df2a708a6764` |
| Recommend a backup/restore strategy; perform native database backups and restores | `HADR/BackupRestoreStrategy` — `dp300-99b30d2a190d`; `HADR/NativeBackupRestoreTsql` — `dp300-c554999a44e7` |
| Restore to a point in time; configure long-term retention | `HADR/PointInTimeAndRetention` — `dp300-6f1e1361c7e7` |
| Back up/restore by using T-SQL; back up to and restore from cloud storage | `HADR/TsqlAndCloudBackup` — `dp300-8e20ace89bbc`; `HADR/NativeBackupRestoreTsql` — `dp300-c554999a44e7` |
| Configure active geo-replication and failover groups | `HADR/GeoReplicationAndFailoverGroups` — `dp300-ead89de17ef2` |
| Configure Always On availability groups on Managed Instance and Azure VMs | `HADR/AvailabilityGroups` — `dp300-8261293cc24e` |
| Configure Always On Failover Cluster Instances on Azure VMs and configure log shipping | `HADR/FciAndLogShipping` — `dp300-3df896a224bf` |
| Monitor and troubleshoot an HA/DR solution | `HADR/MonitoringAndTroubleshooting` — `dp300-990a92b9bc66` |

## Revision and change-log evidence

The guide page says the current skills are measured as of October 27, 2026. Its visible change log contains these rows:

- “Implement a secure environment” → “Implement a secure environment”: **No change**.
- “Implement security for data at rest and data in transit” → the same functional group: **Minor**.

No numbered revision, full predecessor objective text, or future effective date is published on the page as reviewed. The Microsoft page's visible update date (October 30) is retained separately from the objective-effective date (October 27) and this review date (December 3).

## Unresolved gaps and review status

This review is recorded as **gaps**, not aligned. The 42 cards provide scenario-level coverage mapped to every listed objective, but they do not exercise every platform-specific prerequisite, T-SQL syntax path, deployment configuration, or operational runbook; the mapping is evidence of topic coverage, not proof of exhaustive task proficiency. The guide does not publish a numeric revision or upcoming objective set, and only the two change-log rows above were visible during review. DP-300 French text was translated manually because `tools/translate-decks.mjs` could not run without Azure Translator credentials; English/French structural parity was validated, but the translation itself still merits a human language review.
