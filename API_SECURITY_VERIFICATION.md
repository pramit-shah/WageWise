# API Security & Business Verification System

## Overview

This document defines the business verification process, scoped API permissions, security controls, and compliance requirements for the Tip Tracker Calculator API.

---

## 🏢 Business Model Verification

### Application Questionnaire

Before granting API access, businesses must complete a detailed questionnaire to determine:
1. **Industry type** and use case
2. **Required calculator endpoints**
3. **Expected usage volume**
4. **Data handling practices**
5. **Compliance requirements**

### Business Application Form

```json
{
  "company_information": {
    "legal_name": "string (required)",
    "business_registration_number": "string (required)",
    "tax_id": "string (required)",
    "industry": "enum (required)",
    "website": "url (required)",
    "headquarters_country": "string (required)",
    "employee_count": "enum (required)"
  },
  "use_case": {
    "primary_purpose": "text (required)",
    "calculator_endpoints_needed": "array (required)",
    "expected_monthly_requests": "number (required)",
    "integration_type": "enum (required)",
    "end_user_count": "number (required)"
  },
  "compliance": {
    "handles_pii": "boolean (required)",
    "gdpr_compliant": "boolean (required)",
    "data_retention_policy": "text (required)",
    "security_certifications": "array (optional)",
    "privacy_policy_url": "url (required)"
  },
  "technical": {
    "integration_platform": "string (required)",
    "ip_addresses": "array (optional)",
    "webhook_url": "url (optional)",
    "developer_email": "email (required)"
  }
}
```

---

## 🎯 Industry-Specific Access Tiers

Different industries get access to different calculator endpoints based on their business model.

### Industry Types & Allowed Endpoints

| Industry | Allowed Calculators | Verification Required | Monthly Request Limit |
|----------|---------------------|----------------------|----------------------|
| **Restaurant/Hospitality** | Tip Split, Work Hours, Cash Register | Business License | 50,000 |
| **Payroll Software** | All Calculators | SOC 2 Type II | Unlimited |
| **HR Management** | Work Hours, Overtime, Timecard, Hourly Wage | Business License | 100,000 |
| **Accounting Software** | Budget, Hourly Wage, Overtime | CPA License or Business License | 100,000 |
| **POS Systems** | Tip Split, Cash Register, Hourly Wage | Business License | 75,000 |
| **Mobile Apps** | Work Hours, Hourly Wage, Budget | App Store Listing | 25,000 |
| **Consulting/Advisory** | All Calculators (Read-Only) | Professional License | 10,000 |
| **Enterprise Internal** | Custom Scope | NDA + Contract | Custom |

### Verification Questions by Industry

#### Restaurant/Hospitality
```
1. Do you operate a restaurant, bar, café, or hotel?
   - [ ] Yes (Provide business license)
   - [ ] No (Application denied)

2. How many employees do you have?
   - [ ] 1-10
   - [ ] 11-50
   - [ ] 51-200
   - [ ] 200+

3. What will you use the API for?
   - [ ] Tip distribution among staff
   - [ ] Shift hour tracking
   - [ ] Cash register reconciliation
   - [ ] Payroll calculation

4. Do you handle credit card tips?
   - [ ] Yes
   - [ ] No

5. Required Documents:
   - Business license
   - Proof of restaurant operation (menu, website, etc.)
```

#### Payroll Software
```
1. Are you a licensed payroll service provider?
   - [ ] Yes (Provide license)
   - [ ] No (Application denied)

2. How many client businesses do you serve?
   - [ ] 1-50
   - [ ] 51-500
   - [ ] 501-5000
   - [ ] 5000+

3. What compliance certifications do you hold?
   - [ ] SOC 2 Type II
   - [ ] ISO 27001
   - [ ] PCI DSS
   - [ ] GDPR Compliant
   - [ ] None (Application requires review)

4. What is your data retention policy?
   - [ ] 7 years (standard)
   - [ ] Custom: ___________

5. Required Documents:
   - Business license
   - SOC 2 Type II report (or equivalent)
   - Data processing agreement template
   - Privacy policy
```

#### HR Management
```
1. Are you an HR software company or internal HR department?
   - [ ] HR Software Company
   - [ ] Internal HR Department

2. How many employees will use this system?
   - [ ] 1-100
   - [ ] 101-1000
   - [ ] 1001-10000
   - [ ] 10000+

3. What HR functions do you need calculators for?
   - [ ] Time tracking
   - [ ] Overtime calculation
   - [ ] Wage compliance
   - [ ] Timecard management

4. Do you operate in multiple states/countries?
   - [ ] Yes (Specify: ___________)
   - [ ] No

5. Required Documents:
   - Business license
   - HR software certification (if applicable)
   - Data security policy
```

#### Accounting Software
```
1. Are you a licensed CPA firm or accounting software provider?
   - [ ] CPA Firm (Provide CPA license)
   - [ ] Accounting Software Provider
   - [ ] Bookkeeping Service

2. How many clients do you serve?
   - [ ] 1-50
   - [ ] 51-500
   - [ ] 501+

3. What accounting functions need calculator access?
   - [ ] Budget analysis
   - [ ] Wage expense tracking
   - [ ] Overtime cost calculation
   - [ ] Financial reporting

4. Do you integrate with other accounting platforms?
   - [ ] QuickBooks
   - [ ] Xero
   - [ ] FreshBooks
   - [ ] Custom

5. Required Documents:
   - CPA license or business license
   - Professional liability insurance
   - Data security policy
```

#### POS Systems
```
1. Are you a POS system provider?
   - [ ] Yes (Provide business info)
   - [ ] No (Application denied)

2. What industries do you serve?
   - [ ] Restaurants
   - [ ] Retail
   - [ ] Hospitality
   - [ ] Other: ___________

3. How many merchant locations use your POS?
   - [ ] 1-100
   - [ ] 101-1000
   - [ ] 1001+

4. What calculator features do you need?
   - [ ] Tip splitting
   - [ ] Cash counting
   - [ ] Wage calculation
   - [ ] Shift tracking

5. Required Documents:
   - Business license
   - PCI DSS compliance certificate
   - Sample POS interface screenshot
```

#### Mobile Apps
```
1. What is your app's primary purpose?
   - [ ] Personal finance
   - [ ] Work tracking
   - [ ] Tip tracking
   - [ ] Other: ___________

2. Where is your app published?
   - [ ] Apple App Store (Provide link)
   - [ ] Google Play Store (Provide link)
   - [ ] Both
   - [ ] Not yet published (Application pending)

3. How many active users do you have?
   - [ ] 0-1,000
   - [ ] 1,001-10,000
   - [ ] 10,001-100,000
   - [ ] 100,000+

4. Do you collect user data?
   - [ ] Yes (Provide privacy policy)
   - [ ] No

5. Required Documents:
   - App Store listing URL
   - Privacy policy
   - App screenshots
```

---

## 🔐 Scoped API Key Permissions

Each API key has specific permissions based on the business's verified industry and use case.

### Permission Scopes

```typescript
interface APIKeyPermissions {
  key_id: string;
  business_id: string;
  industry: IndustryType;
  scopes: Scope[];
  rate_limits: RateLimits;
  ip_whitelist?: string[];
  expires_at?: Date;
  created_at: Date;
}

enum Scope {
  // Calculator permissions
  'calculate:hourly-wage',
  'calculate:overtime',
  'calculate:tip-split',
  'calculate:timecard',
  'calculate:work-hours',
  'calculate:cash-register',
  'calculate:budget',
  
  // Account permissions
  'account:read',
  'account:write',
  'credits:read',
  'credits:purchase',
  
  // Webhook permissions
  'webhooks:read',
  'webhooks:write',
  
  // Analytics permissions
  'analytics:read'
}

interface RateLimits {
  requests_per_minute: number;
  requests_per_day: number;
  burst_limit: number;
}
```

### Scope Assignment by Industry

```json
{
  "restaurant": {
    "scopes": [
      "calculate:tip-split",
      "calculate:work-hours",
      "calculate:cash-register",
      "account:read",
      "credits:read"
    ],
    "rate_limits": {
      "requests_per_minute": 100,
      "requests_per_day": 50000,
      "burst_limit": 200
    }
  },
  "payroll_software": {
    "scopes": [
      "calculate:hourly-wage",
      "calculate:overtime",
      "calculate:tip-split",
      "calculate:timecard",
      "calculate:work-hours",
      "calculate:cash-register",
      "calculate:budget",
      "account:read",
      "account:write",
      "credits:read",
      "credits:purchase",
      "webhooks:read",
      "webhooks:write",
      "analytics:read"
    ],
    "rate_limits": {
      "requests_per_minute": 1000,
      "requests_per_day": -1,
      "burst_limit": 2000
    }
  },
  "hr_management": {
    "scopes": [
      "calculate:work-hours",
      "calculate:overtime",
      "calculate:timecard",
      "calculate:hourly-wage",
      "account:read",
      "credits:read"
    ],
    "rate_limits": {
      "requests_per_minute": 300,
      "requests_per_day": 100000,
      "burst_limit": 500
    }
  }
}
```

### API Key Generation

When a business is approved, generate a scoped API key:

```http
POST /api/admin/keys/generate
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "business_id": "biz_1234567890",
  "industry": "restaurant",
  "scopes": [
    "calculate:tip-split",
    "calculate:work-hours",
    "calculate:cash-register"
  ],
  "rate_limits": {
    "requests_per_minute": 100,
    "requests_per_day": 50000
  },
  "ip_whitelist": [
    "203.0.113.0",
    "198.51.100.0"
  ],
  "expires_at": "2026-01-16T00:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "api_key": "ttapi_live_rest_1234567890abcdef",
  "key_id": "key_1234567890",
  "scopes": [
    "calculate:tip-split",
    "calculate:work-hours",
    "calculate:cash-register"
  ],
  "rate_limits": {
    "requests_per_minute": 100,
    "requests_per_day": 50000,
    "burst_limit": 200
  },
  "created_at": "2025-01-16T18:30:00Z",
  "expires_at": "2026-01-16T00:00:00Z"
}
```

---

## 🛡️ Security Controls

### 1. Request Validation

Every API request must pass multiple security checks:

```typescript
async function validateRequest(req: Request): Promise<ValidationResult> {
  // 1. API Key validation
  const apiKey = extractAPIKey(req);
  if (!apiKey) {
    return { valid: false, error: 'MISSING_API_KEY' };
  }
  
  const keyData = await getAPIKeyData(apiKey);
  if (!keyData) {
    return { valid: false, error: 'INVALID_API_KEY' };
  }
  
  // 2. Check if key is expired
  if (keyData.expires_at && new Date() > keyData.expires_at) {
    return { valid: false, error: 'EXPIRED_API_KEY' };
  }
  
  // 3. Check if key is active
  if (keyData.status !== 'active') {
    return { valid: false, error: 'INACTIVE_API_KEY' };
  }
  
  // 4. Scope validation
  const requiredScope = getRequiredScope(req.endpoint);
  if (!keyData.scopes.includes(requiredScope)) {
    return { valid: false, error: 'INSUFFICIENT_PERMISSIONS' };
  }
  
  // 5. IP whitelist check
  if (keyData.ip_whitelist && keyData.ip_whitelist.length > 0) {
    const clientIP = getClientIP(req);
    if (!keyData.ip_whitelist.includes(clientIP)) {
      return { valid: false, error: 'IP_NOT_WHITELISTED' };
    }
  }
  
  // 6. Rate limit check
  const rateLimitOK = await checkRateLimit(keyData.key_id, keyData.rate_limits);
  if (!rateLimitOK) {
    return { valid: false, error: 'RATE_LIMIT_EXCEEDED' };
  }
  
  // 7. Credit balance check
  const endpoint = req.endpoint;
  const creditCost = getCreditCost(endpoint);
  const balance = await getCreditBalance(keyData.business_id);
  if (balance < creditCost) {
    return { valid: false, error: 'INSUFFICIENT_CREDITS' };
  }
  
  return { valid: true, keyData };
}
```

### 2. Data Isolation

Each business's data is completely isolated:

```typescript
interface BusinessDataIsolation {
  business_id: string;
  database_schema: string;  // Separate schema per business
  encryption_key: string;   // Unique encryption key
  data_region: string;      // Geographic data residency
}

// All queries include business_id filter
async function getBusinessData(business_id: string, query: Query) {
  // Enforce row-level security
  const isolatedQuery = {
    ...query,
    where: {
      ...query.where,
      business_id: business_id  // Always filter by business_id
    }
  };
  
  return await database.query(isolatedQuery);
}
```

### 3. Audit Logging

Every API request is logged for security and compliance:

```typescript
interface AuditLog {
  log_id: string;
  timestamp: Date;
  business_id: string;
  api_key_id: string;
  endpoint: string;
  method: string;
  request_body_hash: string;  // SHA-256 hash of request body
  response_status: number;
  credits_used: number;
  ip_address: string;
  user_agent: string;
  duration_ms: number;
}

// Log every request
async function logAPIRequest(req: Request, res: Response, duration: number) {
  const log: AuditLog = {
    log_id: generateUUID(),
    timestamp: new Date(),
    business_id: req.keyData.business_id,
    api_key_id: req.keyData.key_id,
    endpoint: req.endpoint,
    method: req.method,
    request_body_hash: hashSHA256(JSON.stringify(req.body)),
    response_status: res.status,
    credits_used: getCreditCost(req.endpoint),
    ip_address: getClientIP(req),
    user_agent: req.headers['user-agent'],
    duration_ms: duration
  };
  
  await auditLog.insert(log);
}
```

### 4. Encryption

All sensitive data is encrypted at rest and in transit:

```typescript
// Encrypt API keys in database
function encryptAPIKey(plainKey: string): string {
  const cipher = crypto.createCipheriv('aes-256-gcm', MASTER_KEY, IV);
  const encrypted = cipher.update(plainKey, 'utf8', 'hex');
  return encrypted + cipher.final('hex');
}

// Encrypt request/response data
function encryptData(data: any, businessKey: string): string {
  const cipher = crypto.createCipheriv('aes-256-gcm', businessKey, IV);
  const encrypted = cipher.update(JSON.stringify(data), 'utf8', 'hex');
  return encrypted + cipher.final('hex');
}
```

---

## 📋 Required Documentation by Industry

### Restaurant/Hospitality
1. **Business License** (PDF, verified)
2. **Proof of Operation** (Menu, website, or photos)
3. **Employee Count Declaration** (signed form)
4. **Tip Distribution Policy** (if using tip-split API)

### Payroll Software
1. **Business License** (PDF, verified)
2. **SOC 2 Type II Report** (or ISO 27001 certificate)
3. **Data Processing Agreement** (DPA template)
4. **Privacy Policy** (URL or PDF)
5. **Professional Liability Insurance** (certificate)
6. **Client References** (3 minimum)

### HR Management
1. **Business License** (PDF, verified)
2. **Data Security Policy** (PDF)
3. **GDPR Compliance Statement** (if serving EU)
4. **Employee Handbook** (sample showing wage policies)

### Accounting Software
1. **CPA License** (if CPA firm)
2. **Business License** (if software company)
3. **Professional Liability Insurance** (certificate)
4. **Data Security Policy** (PDF)
5. **Client References** (2 minimum)

### POS Systems
1. **Business License** (PDF, verified)
2. **PCI DSS Compliance Certificate** (required)
3. **Merchant Agreement Template** (sample)
4. **POS Interface Screenshots** (showing calculator integration)

### Mobile Apps
1. **App Store Listing URL** (Apple or Google)
2. **Privacy Policy** (URL or PDF)
3. **App Screenshots** (showing calculator features)
4. **Developer Account Verification** (email confirmation)

---

## 🔑 Custom Integration Code Generation

For each approved business, generate custom integration code snippets.

### Code Generation System

```typescript
interface IntegrationCode {
  business_id: string;
  api_key: string;
  language: 'javascript' | 'python' | 'php' | 'ruby' | 'java' | 'curl';
  scopes: Scope[];
  sample_requests: SampleRequest[];
  error_handling: string;
  best_practices: string[];
}

function generateIntegrationCode(business: Business): IntegrationCode {
  const code = {
    business_id: business.id,
    api_key: business.api_key,
    language: business.preferred_language,
    scopes: business.scopes,
    sample_requests: generateSampleRequests(business.scopes),
    error_handling: generateErrorHandling(business.language),
    best_practices: getBestPractices(business.industry)
  };
  
  return code;
}
```

### Example: Restaurant Integration Code (JavaScript)

```javascript
// Generated for: Joe's Pizza Restaurant
// Business ID: biz_rest_1234567890
// Generated on: 2025-01-16

const TipTrackerAPI = require('tip-tracker-api');

// Your API credentials (keep these secret!)
const API_KEY = 'ttapi_live_rest_1234567890abcdef';

// Initialize client
const client = new TipTrackerAPI(API_KEY);

// ===== ALLOWED ENDPOINTS FOR YOUR BUSINESS =====
// ✅ Tip Split Calculator
// ✅ Work Hours Calculator
// ✅ Cash Register Calculator
// ❌ Overtime Calculator (not authorized)
// ❌ Budget Calculator (not authorized)

// Example 1: Split tips among servers
async function splitTips() {
  try {
    const result = await client.calculate.tipSplit({
      total_tips: 450.00,
      split_method: 'hours',
      workers: [
        { id: '1', name: 'Server A', hours_worked: 8.0 },
        { id: '2', name: 'Server B', hours_worked: 6.0 },
        { id: '3', name: 'Server C', hours_worked: 4.0 }
      ]
    });
    
    console.log('Tip distribution:');
    result.calculation.workers.forEach(w => {
      console.log(`${w.name}: $${w.tip_share}`);
    });
    
    console.log(`Credits used: ${result.credits_used}`);
    console.log(`Credits remaining: ${result.credits_remaining}`);
    
  } catch (error) {
    if (error.code === 'INSUFFICIENT_CREDITS') {
      console.error('Out of credits! Purchase more at dashboard.tiptrackerapp.com');
    } else if (error.code === 'INSUFFICIENT_PERMISSIONS') {
      console.error('Your API key does not have permission for this endpoint');
    } else {
      console.error('API Error:', error.message);
    }
  }
}

// Example 2: Calculate shift hours
async function calculateShiftHours() {
  try {
    const result = await client.calculate.workHours({
      clock_in: '2025-01-16T09:00:00Z',
      clock_out: '2025-01-16T17:30:00Z',
      break_minutes: 30,
      is_paid_break: false
    });
    
    console.log(`Total hours: ${result.calculation.total_hours}`);
    console.log(`Paid hours: ${result.calculation.paid_hours}`);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Example 3: Count cash register
async function countCashRegister() {
  try {
    const result = await client.calculate.cashRegister({
      bills: {
        hundreds: 5,
        fifties: 10,
        twenties: 20,
        tens: 15,
        fives: 25,
        ones: 50
      },
      coins: {
        quarters: 40,
        dimes: 50,
        nickels: 30,
        pennies: 100
      }
    });
    
    console.log(`Total cash: $${result.calculation.totals.grand_total}`);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Check your credit balance
async function checkBalance() {
  try {
    const balance = await client.credits.getBalance();
    console.log(`Current balance: ${balance.balance} credits`);
    console.log(`Usage this month: ${balance.usage_this_month} credits`);
    
    if (balance.balance < 100) {
      console.warn('⚠️  Low balance! Consider purchasing more credits.');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Best Practices for Restaurant Integration:
// 1. Check credit balance daily
// 2. Set up auto-recharge to avoid service interruption
// 3. Cache results when possible to save credits
// 4. Use webhooks to get low-balance alerts
// 5. Never expose API keys in client-side code

module.exports = {
  splitTips,
  calculateShiftHours,
  countCashRegister,
  checkBalance
};
```

### Example: Payroll Software Integration Code (Python)

```python
# Generated for: PayrollPro Software Inc.
# Business ID: biz_payroll_9876543210
# Generated on: 2025-01-16

from tip_tracker_api import TipTrackerClient
from tip_tracker_api.exceptions import InsufficientCreditsError, RateLimitError

# Your API credentials (store in environment variables!)
API_KEY = 'ttapi_live_payroll_9876543210abcdef'

# Initialize client
client = TipTrackerClient(api_key=API_KEY)

# ===== ALLOWED ENDPOINTS FOR YOUR BUSINESS =====
# ✅ ALL CALCULATORS (Full Access)
# ✅ Account Management
# ✅ Credit Purchases
# ✅ Webhooks
# ✅ Analytics

# Example 1: Calculate payroll with overtime
def calculate_employee_payroll(employee_data):
    """
    Calculate total pay including overtime for an employee.
    
    Args:
        employee_data: Dict with hourly_rate and total_hours
    
    Returns:
        Dict with pay breakdown
    """
    try:
        result = client.calculate.overtime(
            hourly_rate=employee_data['hourly_rate'],
            total_hours=employee_data['total_hours'],
            overtime_threshold=40,
            overtime_multiplier=1.5
        )
        
        return {
            'employee_id': employee_data['id'],
            'regular_pay': result['calculation']['regular_pay'],
            'overtime_pay': result['calculation']['overtime_pay'],
            'total_pay': result['calculation']['total_pay'],
            'credits_used': result['credits_used']
        }
        
    except InsufficientCreditsError as e:
        # Auto-purchase credits if balance is low
        client.credits.purchase(package='professional')
        # Retry the calculation
        return calculate_employee_payroll(employee_data)
        
    except RateLimitError as e:
        # Wait and retry
        time.sleep(60)
        return calculate_employee_payroll(employee_data)

# Example 2: Process weekly timecard
def process_timecard(employee_id, shifts):
    """
    Process a week's worth of shifts and calculate total pay.
    
    Args:
        employee_id: Employee identifier
        shifts: List of shift dicts with clock_in, clock_out, etc.
    
    Returns:
        Weekly pay summary
    """
    try:
        result = client.calculate.timecard(
            week_start_date='2025-01-13',
            shifts=shifts,
            overtime_threshold=40
        )
        
        return {
            'employee_id': employee_id,
            'total_hours': result['calculation']['weekly_summary']['total_paid_hours'],
            'regular_hours': result['calculation']['weekly_summary']['regular_hours'],
            'overtime_hours': result['calculation']['weekly_summary']['overtime_hours'],
            'credits_used': result['credits_used']
        }
        
    except Exception as e:
        print(f'Error processing timecard: {e}')
        return None

# Example 3: Batch processing with error handling
def batch_process_payroll(employees):
    """
    Process payroll for multiple employees efficiently.
    
    Args:
        employees: List of employee data dicts
    
    Returns:
        List of payroll results
    """
    results = []
    failed = []
    
    for employee in employees:
        try:
            result = calculate_employee_payroll(employee)
            results.append(result)
        except Exception as e:
            failed.append({
                'employee_id': employee['id'],
                'error': str(e)
            })
    
    # Log failures for review
    if failed:
        print(f'Failed to process {len(failed)} employees')
        for failure in failed:
            print(f"  - Employee {failure['employee_id']}: {failure['error']}")
    
    return results

# Example 4: Set up webhooks for low balance alerts
def setup_webhooks():
    """Configure webhooks to receive notifications."""
    try:
        client.webhooks.create(
            event='low_balance',
            url='https://your-payroll-system.com/webhooks/low-balance',
            threshold=1000
        )
        print('Webhook configured successfully')
    except Exception as e:
        print(f'Error setting up webhook: {e}')

# Example 5: Monitor API usage
def monitor_usage():
    """Check API usage and credit balance."""
    try:
        balance = client.credits.get_balance()
        analytics = client.analytics.get_usage(period='month')
        
        print(f"Credit Balance: {balance['balance']}")
        print(f"Usage This Month: {analytics['total_requests']} requests")
        print(f"Total Credits Used: {analytics['total_credits_used']}")
        print(f"Average Credits per Request: {analytics['avg_credits_per_request']}")
        
        # Alert if balance is low
        if balance['balance'] < 1000:
            print('⚠️  WARNING: Low credit balance!')
            # Auto-purchase more credits
            client.credits.purchase(package='enterprise')
            
    except Exception as e:
        print(f'Error monitoring usage: {e}')

# Best Practices for Payroll Software Integration:
# 1. Use batch processing for efficiency
# 2. Implement automatic credit purchasing
# 3. Set up webhooks for real-time alerts
# 4. Cache results when appropriate
# 5. Monitor usage analytics regularly
# 6. Handle rate limits gracefully
# 7. Store API keys securely (environment variables)
# 8. Log all API interactions for audit trail

if __name__ == '__main__':
    # Setup webhooks on first run
    setup_webhooks()
    
    # Monitor usage daily
    monitor_usage()
```

---

## 📊 Compliance & Certifications

### Required Certifications by Industry

| Industry | Required | Recommended |
|----------|----------|-------------|
| Payroll Software | SOC 2 Type II | ISO 27001, GDPR |
| POS Systems | PCI DSS | SOC 2 |
| HR Management | None | SOC 2, ISO 27001 |
| Accounting | None | SOC 2, CPA License |
| Restaurant | Business License | Food Handler Permit |
| Mobile Apps | Privacy Policy | SOC 2 (for large apps) |

### Data Compliance

All API integrations must comply with:

1. **GDPR** (if serving EU customers)
   - Data processing agreements
   - Right to deletion
   - Data portability
   - Consent management

2. **CCPA** (if serving California customers)
   - Privacy notices
   - Opt-out mechanisms
   - Data disclosure

3. **SOC 2** (for enterprise customers)
   - Security controls
   - Availability guarantees
   - Confidentiality measures

4. **PCI DSS** (if handling payment data)
   - Secure transmission
   - Encrypted storage
   - Access controls

---

## 🚨 Security Incident Response

### Incident Types

1. **Unauthorized Access Attempt**
   - Immediate API key suspension
   - Notify business owner
   - Require password reset
   - Review audit logs

2. **Data Breach**
   - Immediate system lockdown
   - Notify affected businesses within 24 hours
   - Conduct forensic investigation
   - Implement remediation measures

3. **Rate Limit Abuse**
   - Temporary API key suspension
   - Investigate usage patterns
   - Contact business for explanation
   - Adjust rate limits if legitimate

4. **Credit Fraud**
   - Suspend API key
   - Freeze credit balance
   - Contact business and payment processor
   - Investigate transaction history

---

## ✅ Approval Process

### Step 1: Application Submission
Business submits application form with required documents.

### Step 2: Document Verification (1-3 business days)
- Verify business license
- Check industry-specific certifications
- Review privacy policy and data practices
- Validate business registration

### Step 3: Use Case Review (1-2 business days)
- Assess requested calculator endpoints
- Determine appropriate access tier
- Calculate expected usage and pricing
- Identify any compliance requirements

### Step 4: Security Assessment (1 business day)
- Review data security practices
- Assess compliance certifications
- Evaluate IP whitelist requirements
- Determine encryption needs

### Step 5: Approval & Onboarding (Same day)
- Generate scoped API key
- Create custom integration code
- Send welcome email with documentation
- Schedule onboarding call (optional)

### Step 6: Monitoring (Ongoing)
- Track API usage patterns
- Monitor for suspicious activity
- Review credit consumption
- Periodic compliance audits

---

*This security and verification system ensures only legitimate businesses with proper documentation can access the API, protecting both the platform and end users.*
