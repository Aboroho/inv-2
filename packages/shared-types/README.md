# Shared types package — intentionally not initialized

No cross-application type package is needed for the foundation. Keep backend domain types private; introduce generated or shared API contracts only when an actual stable consumer need exists. OpenAPI is the source for documented HTTP contracts. Do not create a package that allows frontend code to import backend internals.
