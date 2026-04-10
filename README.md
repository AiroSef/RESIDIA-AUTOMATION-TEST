# 🚀 Automation Test Framework

A scalable end-to-end test automation framework built with Playwright, designed for reliable regression, smoke, and multi-user workflow testing.

---

## Prerequisites

Before setting up the project, ensure you have the following installed:
- **Node.js**: version 20 or higher
- **npm**: (comes with Node.js)

---

##  Setup Instructions

To get the project running on your local machine, follow these steps:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AiroSef/RESIDIA-AUTOMATION-TEST.git
   cd RESIDIA-AUTOMATION-TEST
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npx playwright install --with-deps
   ```

---

## 🛠️ Configuration

The project is configured to run tests against the following environment by default:

- **Base URL**: `https://automation-engineer-test.onrender.com`
- **Browsers**: Chromium, Firefox, Webkit.

You can modify the base configuration in `playwright.config.ts`:
```typescript
use: {
  baseURL: 'https://automation-engineer-test.onrender.com', // Change target environment here
  headless: true,
  trace: 'on-first-retry',
}
```

---

##  Running Tests

You can run various test suites using the following commands:

### Run all tests (Default)
```bash
npm run test
```

### Run smoke tests only
```bash
npm run test:smoke
```

### Run full regression suite
```bash
npm run test:regression
```

### Run tests in UI mode (Debug)
```bash
npx playwright test --ui
```

---

##  Approach and Design Decisions

### Actor-based Architecture
This framework utilizes an **Actor-based Page Object Model**. By separating concerns into **Actors** (Requester, Reviewer, Claimer) and **Pages** (RequestPage, DashboardPage), we simulate real-world user interactions while keeping the code modular and business-focused.

### Key Decisions
- **Robust Asynchronous Handling**: We use a centralized polling mechanism (`waitForStatusInRange`) that watches DOM attributes (`data-status`). This handles the randomized 20-45s AI analysis delay without resorting to arbitrary sleeps.
- **Strict Locator Scoping**: Modal interactions are scoped to specific container IDs (e.g., `#approve-modal`) to avoid common Playwright "strict mode" violations.
- **Cross-Browser Stability**: Special attention was paid to Firefox's rendering engine, adding `scrollIntoViewIfNeeded` and robust visibility checks for dynamic table rows.

### Tradeoffs
- **Modular vs. Standard POM**: Modular actors increase initial complexity but offer significant maintenance benefits for complex, multi-user workflows.
- **Stability Over Speed**: We prioritize test reliability by allowing generous timeouts for status transitions in shared environments.

### Test Reports
Execution reports (including screenshots and traces on failure) are automatically generated and uploaded as **GitHub Action artifacts** in the CI pipeline. You can download them directly from the completed workflow runs.

### Future Improvements
- **Dashboard Deep-Linking**: Directly navigating to requests via URL to bypass table filtering logic.
- **Alerts Integration**: Integrating real-time alerts (Slack/WhatsApp) via webhooks on critical failures.
- **CI Sharding**: Splitting tests into parallel shards to optimize feedback loops for long-running workflows.

---

##  Project Structure

```text
.
├── actors/         # Role-based interaction logic (Requester, Reviewer, Claimer)
├── pages/          # Page Object classes (LoginPage, DashboardPage, etc.)
├── tests/          # Test specifications (workflow, auth)
├── utils/          # Shared helpers and robust polling logic
├── .github/        # CI/CD workflows (Smoke, Regression, Nightly)
└── package.json    # Project dependencies and scripts
```

---

## 📜 License
MIT License