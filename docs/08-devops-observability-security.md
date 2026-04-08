# 08 DevOps, Observability, and Security

## 1. Environments

1. Local
2. Staging
3. Production

Each environment must use isolated config, database, and secrets.

## 2. CI/CD Pipeline

1. Lint and static checks.
2. Test execution.
3. Build artifacts.
4. Deploy to staging.
5. Manual/automated promotion to production.

## 3. Logging and Metrics

1. Structured logs with correlation id.
2. Service metrics: latency, throughput, error rate.
3. Business metrics: conversion and drop-off.

## 4. Alerting

1. API 5xx spikes.
2. Payment webhook failures.
3. Reservation conflict anomalies.

## 5. Security Controls

1. Enforce HTTPS and secure headers.
2. Rate limiting on auth and write endpoints.
3. Signature verification for webhooks.
4. Secret rotation and least privilege for service accounts.
