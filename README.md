# DocuExtract AI — Document Field Extraction

Extract fields and evidence from predefined fictional document text.

> **Status: live interview prototype.** [Open the demo](https://docutrust-kappa.vercel.app/). It parses predefined text and can inspect a small synthetic `.txt` file locally in your browser. There is no OCR, document model, or real KYC verification.

## Run locally

Requires Python 3.10 or newer and no external dependencies. Run `python app.py`, then open http://127.0.0.1:8000. Run `python -m unittest -v` for the scenario tests and `node --test document_parser.test.js` for local text parsing tests.

The public handler supports only predefined fictional scenarios. The optional `.txt` file is read and parsed in the visitor's browser and is not sent to the server. Use synthetic data only; the simple email mask is not complete PII protection. The demo is not a production system.

## What to show an interviewer

1. Open the live demo and run **Complete synthetic form**.
2. Switch to **Form with a missing field** and compare the returned result.
3. Optionally select a small synthetic `.txt` file and inspect its fields locally. The parser supports `Name:` and `Reference:` lines; no OCR or real KYC verification is available.

## How the demo works

The page calls a Python function using one of two predefined scenarios. The function performs the calculation or policy check and returns the result as JSON; the page displays that response. No customer data or external service is involved.

```mermaid
flowchart LR
    A[Choose fictional scenario] --> B[Python demo function]
    B --> C[Computed result]
    C --> D[Review result and limitations]
```

<!-- ecosystem-links:start -->
## Explore the ecosystem

[Live portfolio](https://enterprise-ai-portfolio.vercel.app/) · [GitHub profile](https://github.com/harshalDharpure)

The portfolio is live. Individual project repositories may be prototypes or plans; consult each README for its actual status.

### Projects

- [BankFlow AI — Banking Workflow Assistant](https://github.com/harshalDharpure/bankos-ai)
- [CreditRisk AI — Lending Risk Explorer](https://github.com/harshalDharpure/creditmind)
- [FraudWatch AI — Transaction Monitoring](https://github.com/harshalDharpure/fraudgraph)
- [DocuExtract AI — Document Field Extraction](https://github.com/harshalDharpure/docutrust)
- [BankAssist AI — Banking FAQ & Support](https://github.com/harshalDharpure/omnibank)
- [BankConnect AI — Transfer Recovery Simulator](https://github.com/harshalDharpure/corebank-nexus)
- [ModelRoute AI — Inference Routing Simulator](https://github.com/harshalDharpure/inferos)
- [ModelTrain AI — Model Training Playground](https://github.com/harshalDharpure/modelforge)
- [EvalGuard AI — Response Evaluation](https://github.com/harshalDharpure/evalops)
- [PromptShield AI — AI Security Checks](https://github.com/harshalDharpure/sentinel-ai)
- [DeployGuard AI — Release Security Checks](https://github.com/harshalDharpure/secureship-ai)
- [QualityGate AI — Release Readiness](https://github.com/harshalDharpure/qualitygrid)
- [FallWatch AI — Wearable Impact Research](https://github.com/harshalDharpure/healthguard-ai)
- [FactoryMonitor AI — Equipment Alert Simulator](https://github.com/harshalDharpure/factorybrain)
- [WorkplaceSearch AI — Document Search](https://github.com/harshalDharpure/enterprisemind)

### Shared repositories

- [Portfolio site source](https://github.com/harshalDharpure/enterprise-ai-portfolio)
- [Shared infrastructure](https://github.com/harshalDharpure/enterprise-ai-infrastructure)
- [Shared SDK](https://github.com/harshalDharpure/enterprise-ai-shared-sdk)
- [GitOps](https://github.com/harshalDharpure/enterprise-ai-gitops)
- [Documentation](https://github.com/harshalDharpure/enterprise-ai-docs)

<!-- ecosystem-links:end -->
