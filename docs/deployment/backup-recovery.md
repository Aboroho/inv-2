# Backup and recovery strategy — to operationalize

No production DB exists yet. Before launch: determine RPO/RTO, retention and privacy requirements with the owner; enable provider backup plus independent encrypted off-site database backups; protect backup credentials separately; include uploaded files if later introduced; record schema/app versions; and define restore ownership.

Rehearse full MySQL restore to an isolated environment, migration forward recovery, integrity checks (balanced journals, stock-ledger reconciliation, FK/unique consistency) and DNS/app rollback. Record timestamps, duration and outcome. Backups are not verified until restore test succeeds. Restrict backup access and retention; never commit dumps or use production customer data in development. Review Hostinger restore granularity/export limits before relying on provider-only recovery.
