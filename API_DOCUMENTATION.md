# Tip Tracker Calculator API - Business Integration Guide

## Overview

The Tip Tracker Calculator API provides programmatic access to advanced payroll, wage, and tip calculation logic for businesses. This API is designed for:

- **Payroll Software Companies**: Integrate accurate wage calculations
- **Restaurant POS Systems**: Real-time tip splitting and wage calculations
- **HR Management Platforms**: Overtime and timecard processing
- **Accounting Software**: Budget and financial calculations
- **Mobile Apps**: Embed calculator functionality

---

## 🔐 Authentication & API Keys

### Getting Started

1. **Create Business Account**: Sign up at `https://api.tiptrackerapp.com/register`
2. **Generate API Key**: Navigate to Dashboard → API Keys → Create New Key
3. **Add Credits**: Purchase API credits (minimum $10)
4. **Start Making Requests**: Include API key in all requests

### API Key Format
```
Authorization: Bearer ttapi_live_1234567890abcdef1234567890abcdef
```

### API Key Types
- **Test Keys**: `ttapi_test_*` (Free, limited to 100 requests/day)
- **Live Keys**: `ttapi_live_*` (Paid, unlimited with credits)

---

## 💰 Pricing & Credits

### Credit System

API usage is charged in **credits**. Each API call consumes credits based on complexity.

| Endpoint | Credits per Call | Example Use Case |
|----------|------------------|------------------|
| `/calculate/hourly-wage` | 1 credit | Simple division calculation |
| `/calculate/overtime` | 2 credits | Multi-step wage calculation |
| `/calculate/tip-split` | 3 credits | Complex distribution logic |
| `/calculate/timecard` | 5 credits | Weekly aggregation + OT logic |
| `/calculate/budget` | 3 credits | Income/expense analysis |
| `/calculate/work-hours` | 1 credit | Time difference calculation |
| `/calculate/cash-register` | 1 credit | Bill/coin counting |

### Credit Packages

| Package | Credits | Price | Cost per Credit | Best For |
|---------|---------|-------|-----------------|----------|
| Starter | 1,000 | $10 | $0.01 | Testing & small apps |
| Professional | 10,000 | $80 | $0.008 | Medium businesses |
| Enterprise | 100,000 | $600 | $0.006 | Large-scale integration |
| Unlimited | ∞ | $500/month | N/A | High-volume applications |

### Purchase Credits

```http
POST /api/credits/purchase
Authorization: Bearer {api_key}
Content-Type: application/json

{
  "package": "professional",
  "payment_method": "card_1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "credits_added": 10000,
  "new_balance": 10000,
  "amount_charged": 80.00,
  "currency": "USD"
}
```

---

## 📊 Usage Tracking & Limits

### Check Balance

```http
GET /api/credits/balance
Authorization: Bearer {api_key}
```

**Response:**
```json
{
  "balance": 8547,
  "package": "professional",
  "usage_this_month": 1453,
  "estimated_cost_this_month": 11.62
}
```

### Rate Limits

| Plan | Requests per Minute | Requests per Day | Burst Limit |
|------|---------------------|------------------|-------------|
| Test | 10 | 100 | 20 |
| Starter | 60 | 10,000 | 100 |
| Professional | 300 | 100,000 | 500 |
| Enterprise | 1,000 | 1,000,000 | 2,000 |
| Unlimited | No limit | No limit | No limit |

### Rate Limit Headers

Every API response includes usage headers:

```http
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1736985600
X-Credits-Used: 2
X-Credits-Remaining: 8547
```

---

## 🧮 API Endpoints

### 1. Hourly Wage Calculator

Calculate hourly wage from total earnings and hours worked.

**Endpoint:** `POST /api/calculate/hourly-wage`

**Cost:** 1 credit per request

**Request Body:**
```json
{
  "total_earnings": 450.00,
  "total_hours": 32.5,
  "period": "week"
}
```

**Response:**
```json
{
  "success": true,
  "credits_used": 1,
  "calculation": {
    "hourly_wage": 13.85,
    "total_earnings": 450.00,
    "total_hours": 32.5,
    "period": "week",
    "meets_minimum_wage": true,
    "minimum_wage_comparison": {
      "federal_minimum": 7.25,
      "above_minimum": true,
      "difference": 6.60
    }
  }
}
```

**Validation:**
- `total_earnings`: Must be >= 0
- `total_hours`: Must be > 0 (cannot divide by zero)
- `period`: Must be one of: `shift`, `day`, `week`, `month`

**Edge Cases:**
- **Zero hours**: Returns error `"Cannot calculate hourly wage with zero hours"`
- **Negative earnings**: Returns error `"Earnings cannot be negative"`
- **Very low wage**: Includes warning if below minimum wage

---

### 2. Overtime Calculator

Calculate regular and overtime pay with configurable rules.

**Endpoint:** `POST /api/calculate/overtime`

**Cost:** 2 credits per request

**Request Body:**
```json
{
  "hourly_rate": 15.00,
  "total_hours": 48.0,
  "overtime_threshold": 40,
  "overtime_multiplier": 1.5,
  "double_overtime_threshold": 60,
  "double_overtime_multiplier": 2.0
}
```

**Response:**
```json
{
  "success": true,
  "credits_used": 2,
  "calculation": {
    "regular_hours": 40.0,
    "overtime_hours": 8.0,
    "double_overtime_hours": 0.0,
    "regular_pay": 600.00,
    "overtime_pay": 180.00,
    "double_overtime_pay": 0.00,
    "total_pay": 780.00,
    "effective_hourly_rate": 16.25,
    "breakdown": {
      "40 hrs @ $15.00": 600.00,
      "8 hrs @ $22.50 (1.5x)": 180.00
    }
  }
}
```

**Validation:**
- `hourly_rate`: Must be > 0
- `total_hours`: Must be >= 0 and <= 168 (24 hours × 7 days)
- `overtime_threshold`: Typically 40 or 44
- `overtime_multiplier`: Typically 1.5
- `double_overtime_threshold`: Optional, for states with double OT
- `double_overtime_multiplier`: Typically 2.0

**Edge Cases:**
- **No overtime**: If hours <= threshold, overtime_pay = 0
- **Double overtime**: California and some states require 2x pay after certain hours
- **Daily overtime**: Some jurisdictions have daily OT rules (not just weekly)

**Business Logic:**
```
if (total_hours <= overtime_threshold) {
  regular_hours = total_hours
  overtime_hours = 0
} else if (total_hours <= double_overtime_threshold) {
  regular_hours = overtime_threshold
  overtime_hours = total_hours - overtime_threshold
} else {
  regular_hours = overtime_threshold
  overtime_hours = double_overtime_threshold - overtime_threshold
  double_overtime_hours = total_hours - double_overtime_threshold
}

regular_pay = regular_hours * hourly_rate
overtime_pay = overtime_hours * hourly_rate * overtime_multiplier
double_overtime_pay = double_overtime_hours * hourly_rate * double_overtime_multiplier
total_pay = regular_pay + overtime_pay + double_overtime_pay
```

---

### 3. Tip Split Calculator

Divide tips among multiple workers using various methods.

**Endpoint:** `POST /api/calculate/tip-split`

**Cost:** 3 credits per request

**Request Body:**
```json
{
  "total_tips": 450.00,
  "split_method": "hours",
  "workers": [
    {
      "id": "worker_1",
      "name": "Alice",
      "hours_worked": 8.0
    },
    {
      "id": "worker_2",
      "name": "Bob",
      "hours_worked": 6.0
    },
    {
      "id": "worker_3",
      "name": "Charlie",
      "hours_worked": 4.0
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "credits_used": 3,
  "calculation": {
    "total_tips": 450.00,
    "split_method": "hours",
    "total_hours": 18.0,
    "workers": [
      {
        "id": "worker_1",
        "name": "Alice",
        "hours_worked": 8.0,
        "tip_share": 200.00,
        "percentage": 44.44
      },
      {
        "id": "worker_2",
        "name": "Bob",
        "hours_worked": 6.0,
        "tip_share": 150.00,
        "percentage": 33.33
      },
      {
        "id": "worker_3",
        "name": "Charlie",
        "hours_worked": 4.0,
        "tip_share": 100.00,
        "percentage": 22.22
      }
    ],
    "verification": {
      "sum_of_shares": 450.00,
      "matches_total": true,
      "rounding_adjustment": 0.00
    }
  }
}
```

**Split Methods:**

1. **Equal Split:**
```json
{
  "split_method": "equal"
}
```
Each worker gets: `total_tips / number_of_workers`

2. **Hours-Based Split:**
```json
{
  "split_method": "hours",
  "workers": [
    { "id": "1", "name": "Alice", "hours_worked": 8.0 }
  ]
}
```
Each worker gets: `(worker_hours / total_hours) * total_tips`

3. **Percentage-Based Split:**
```json
{
  "split_method": "percentage",
  "workers": [
    { "id": "1", "name": "Alice", "percentage": 50.0 },
    { "id": "2", "name": "Bob", "percentage": 30.0 },
    { "id": "3", "name": "Charlie", "percentage": 20.0 }
  ]
}
```
Each worker gets: `(worker_percentage / 100) * total_tips`

**Validation:**
- `total_tips`: Must be >= 0
- `workers`: Must have at least 1 worker
- For `hours` method: All workers must have `hours_worked` > 0
- For `percentage` method: Sum of percentages must equal 100%

**Edge Cases:**
- **Rounding errors**: API ensures sum of shares exactly equals total_tips
- **Single worker**: tip_share = total_tips
- **Zero hours**: Returns error for hours-based split
- **Percentages don't sum to 100%**: Returns error with suggestion

---

### 4. Time Card Calculator

Calculate weekly hours with overtime detection.

**Endpoint:** `POST /api/calculate/timecard`

**Cost:** 5 credits per request

**Request Body:**
```json
{
  "week_start_date": "2025-01-13",
  "shifts": [
    {
      "date": "2025-01-13",
      "clock_in": "09:00",
      "clock_out": "17:00",
      "break_minutes": 30,
      "is_paid_break": false
    },
    {
      "date": "2025-01-14",
      "clock_in": "09:00",
      "clock_out": "17:30",
      "break_minutes": 30,
      "is_paid_break": false
    },
    {
      "date": "2025-01-15",
      "clock_in": "09:00",
      "clock_out": "18:00",
      "break_minutes": 30,
      "is_paid_break": false
    },
    {
      "date": "2025-01-16",
      "clock_in": "09:00",
      "clock_out": "17:00",
      "break_minutes": 30,
      "is_paid_break": false
    },
    {
      "date": "2025-01-17",
      "clock_in": "09:00",
      "clock_out": "19:00",
      "break_minutes": 30,
      "is_paid_break": false
    }
  ],
  "overtime_threshold": 40
}
```

**Response:**
```json
{
  "success": true,
  "credits_used": 5,
  "calculation": {
    "week_start_date": "2025-01-13",
    "week_end_date": "2025-01-19",
    "total_shifts": 5,
    "daily_breakdown": [
      {
        "date": "2025-01-13",
        "total_hours": 8.0,
        "paid_hours": 7.5,
        "break_hours": 0.5
      },
      {
        "date": "2025-01-14",
        "total_hours": 8.5,
        "paid_hours": 8.0,
        "break_hours": 0.5
      },
      {
        "date": "2025-01-15",
        "total_hours": 9.0,
        "paid_hours": 8.5,
        "break_hours": 0.5
      },
      {
        "date": "2025-01-16",
        "total_hours": 8.0,
        "paid_hours": 7.5,
        "break_hours": 0.5
      },
      {
        "date": "2025-01-17",
        "total_hours": 10.0,
        "paid_hours": 9.5,
        "break_hours": 0.5
      }
    ],
    "weekly_summary": {
      "total_hours": 43.5,
      "total_paid_hours": 41.0,
      "total_break_hours": 2.5,
      "regular_hours": 40.0,
      "overtime_hours": 1.0,
      "overtime_threshold": 40
    }
  }
}
```

**Validation:**
- `week_start_date`: Must be a Monday
- `shifts`: Each shift must be within the week (Monday-Sunday)
- `clock_out`: Must be after `clock_in`
- `break_minutes`: Must be >= 0 and <= total shift minutes
- No overlapping shifts on the same day

**Edge Cases:**
- **Overnight shifts**: If clock_out < clock_in, assumes next day
- **Multiple shifts per day**: Sums hours for that day
- **No shifts**: Returns 0 hours
- **Break longer than shift**: Returns error

---

### 5. Work Hours Calculator

Calculate hours worked in a single shift.

**Endpoint:** `POST /api/calculate/work-hours`

**Cost:** 1 credit per request

**Request Body:**
```json
{
  "clock_in": "2025-01-16T09:00:00Z",
  "clock_out": "2025-01-16T17:30:00Z",
  "break_minutes": 30,
  "is_paid_break": false
}
```

**Response:**
```json
{
  "success": true,
  "credits_used": 1,
  "calculation": {
    "clock_in": "2025-01-16T09:00:00Z",
    "clock_out": "2025-01-16T17:30:00Z",
    "total_minutes": 510,
    "break_minutes": 30,
    "is_paid_break": false,
    "total_hours": 8.5,
    "paid_hours": 8.0,
    "unpaid_break_hours": 0.5
  }
}
```

**Business Logic:**
```
total_minutes = (clock_out - clock_in) in minutes
total_hours = total_minutes / 60

if (is_paid_break) {
  paid_hours = total_hours
} else {
  paid_minutes = total_minutes - break_minutes
  paid_hours = paid_minutes / 60
}
```

---

### 6. Cash Register Calculator

Count bills and coins to determine total cash.

**Endpoint:** `POST /api/calculate/cash-register`

**Cost:** 1 credit per request

**Request Body:**
```json
{
  "bills": {
    "hundreds": 5,
    "fifties": 10,
    "twenties": 20,
    "tens": 15,
    "fives": 25,
    "ones": 50
  },
  "coins": {
    "quarters": 40,
    "dimes": 50,
    "nickels": 30,
    "pennies": 100
  }
}
```

**Response:**
```json
{
  "success": true,
  "credits_used": 1,
  "calculation": {
    "bills": {
      "hundreds": { "count": 5, "value": 500.00 },
      "fifties": { "count": 10, "value": 500.00 },
      "twenties": { "count": 20, "value": 400.00 },
      "tens": { "count": 15, "value": 150.00 },
      "fives": { "count": 25, "value": 125.00 },
      "ones": { "count": 50, "value": 50.00 }
    },
    "coins": {
      "quarters": { "count": 40, "value": 10.00 },
      "dimes": { "count": 50, "value": 5.00 },
      "nickels": { "count": 30, "value": 1.50 },
      "pennies": { "count": 100, "value": 1.00 }
    },
    "totals": {
      "total_bills": 1725.00,
      "total_coins": 17.50,
      "grand_total": 1742.50
    }
  }
}
```

---

### 7. Budget Calculator

Analyze income vs expenses.

**Endpoint:** `POST /api/calculate/budget`

**Cost:** 3 credits per request

**Request Body:**
```json
{
  "period": "monthly",
  "income": [
    { "category": "Wages", "amount": 3200.00 },
    { "category": "Tips", "amount": 800.00 }
  ],
  "expenses": [
    { "category": "Rent", "amount": 1200.00 },
    { "category": "Food", "amount": 400.00 },
    { "category": "Transportation", "amount": 200.00 },
    { "category": "Utilities", "amount": 150.00 }
  ],
  "savings_goal": 500.00
}
```

**Response:**
```json
{
  "success": true,
  "credits_used": 3,
  "calculation": {
    "period": "monthly",
    "total_income": 4000.00,
    "total_expenses": 1950.00,
    "remaining": 2050.00,
    "savings_goal": 500.00,
    "can_meet_savings_goal": true,
    "surplus_after_savings": 1550.00,
    "expense_breakdown": [
      { "category": "Rent", "amount": 1200.00, "percentage": 61.54 },
      { "category": "Food", "amount": 400.00, "percentage": 20.51 },
      { "category": "Transportation", "amount": 200.00, "percentage": 10.26 },
      { "category": "Utilities", "amount": 150.00, "percentage": 7.69 }
    ],
    "financial_health": {
      "expense_to_income_ratio": 48.75,
      "savings_rate": 51.25,
      "status": "healthy"
    }
  }
}
```

---

## 🚨 Error Handling

### Error Response Format

```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_CREDITS",
    "message": "Not enough credits to complete this request. Required: 3, Available: 1",
    "details": {
      "credits_required": 3,
      "credits_available": 1,
      "credits_needed": 2
    }
  }
}
```

### Error Codes

| Code | HTTP Status | Description | Solution |
|------|-------------|-------------|----------|
| `INVALID_API_KEY` | 401 | API key is missing or invalid | Check your API key |
| `INSUFFICIENT_CREDITS` | 402 | Not enough credits | Purchase more credits |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests | Wait and retry |
| `VALIDATION_ERROR` | 400 | Invalid input data | Check request body |
| `CALCULATION_ERROR` | 422 | Cannot perform calculation | Review input values |
| `SERVER_ERROR` | 500 | Internal server error | Contact support |

---

## 📈 Webhooks & Notifications

### Low Balance Alert

Receive notifications when credits are running low.

**Setup:**
```http
POST /api/webhooks/configure
Authorization: Bearer {api_key}
Content-Type: application/json

{
  "event": "low_balance",
  "url": "https://your-app.com/webhooks/low-balance",
  "threshold": 100
}
```

**Webhook Payload:**
```json
{
  "event": "low_balance",
  "timestamp": "2025-01-16T18:30:00Z",
  "account_id": "acc_1234567890",
  "current_balance": 95,
  "threshold": 100,
  "recommended_package": "starter"
}
```

---

## 🔧 SDKs & Code Examples

### JavaScript/Node.js

```javascript
const TipTrackerAPI = require('tip-tracker-api');

const client = new TipTrackerAPI('ttapi_live_your_key_here');

// Calculate overtime
const result = await client.calculate.overtime({
  hourly_rate: 15.00,
  total_hours: 48.0,
  overtime_threshold: 40,
  overtime_multiplier: 1.5
});

console.log(`Total pay: $${result.calculation.total_pay}`);
console.log(`Credits used: ${result.credits_used}`);
```

### Python

```python
from tip_tracker_api import TipTrackerClient

client = TipTrackerClient(api_key='ttapi_live_your_key_here')

# Split tips
result = client.calculate.tip_split(
    total_tips=450.00,
    split_method='hours',
    workers=[
        {'id': '1', 'name': 'Alice', 'hours_worked': 8.0},
        {'id': '2', 'name': 'Bob', 'hours_worked': 6.0}
    ]
)

for worker in result['calculation']['workers']:
    print(f"{worker['name']}: ${worker['tip_share']}")
```

### cURL

```bash
curl -X POST https://api.tiptrackerapp.com/calculate/hourly-wage \
  -H "Authorization: Bearer ttapi_live_your_key_here" \
  -H "Content-Type: application/json" \
  -d '{
    "total_earnings": 450.00,
    "total_hours": 32.5,
    "period": "week"
  }'
```

---

## 📊 Business Dashboard

Access your API dashboard at: `https://dashboard.tiptrackerapp.com`

**Features:**
- Real-time usage statistics
- Credit balance and purchase history
- API key management
- Usage analytics and charts
- Billing and invoices
- Webhook configuration
- Rate limit monitoring

---

## 💳 Payment Integration

### Supported Payment Methods
- Credit/Debit Cards (Visa, Mastercard, Amex)
- PayPal
- Bank Transfer (for Enterprise plans)
- Cryptocurrency (Bitcoin, Ethereum)

### Auto-Recharge

Set up automatic credit purchases when balance is low:

```http
POST /api/billing/auto-recharge
Authorization: Bearer {api_key}
Content-Type: application/json

{
  "enabled": true,
  "threshold": 100,
  "package": "starter",
  "payment_method": "card_1234567890"
}
```

---

## 🛡️ Security

### Best Practices
1. **Never expose API keys** in client-side code
2. **Use environment variables** to store keys
3. **Rotate keys regularly** (every 90 days recommended)
4. **Monitor usage** for suspicious activity
5. **Use HTTPS** for all API requests
6. **Implement rate limiting** on your end

### IP Whitelisting

Restrict API access to specific IP addresses:

```http
POST /api/security/ip-whitelist
Authorization: Bearer {api_key}
Content-Type: application/json

{
  "ips": [
    "203.0.113.0",
    "198.51.100.0"
  ]
}
```

---

## 📞 Support

- **Documentation**: https://docs.tiptrackerapp.com
- **Email**: api-support@tiptrackerapp.com
- **Discord**: https://discord.gg/tiptrackerapi
- **Status Page**: https://status.tiptrackerapp.com

### SLA (Service Level Agreement)

- **Uptime**: 99.9% guaranteed
- **Response Time**: < 200ms average
- **Support Response**: < 24 hours

---

## 🚀 Getting Started Checklist

- [ ] Create business account
- [ ] Generate API key
- [ ] Purchase starter credit package
- [ ] Test with sample requests
- [ ] Integrate into your application
- [ ] Set up low balance alerts
- [ ] Configure auto-recharge (optional)
- [ ] Monitor usage in dashboard

---

*API Version: 1.0 | Last Updated: January 2025*
