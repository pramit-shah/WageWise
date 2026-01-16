# Multi-Currency System Specification

## Overview

WageWise supports **150+ global currencies** with real-time exchange rates, localized formatting, and seamless conversion. This document defines the architecture, data models, and implementation details for the multi-currency system.

---

## 🌍 Supported Currencies

### Major Currencies (Top 20 by Usage)

| Code | Currency | Symbol | Countries |
|------|----------|--------|-----------|
| USD | US Dollar | $ | United States, Ecuador, El Salvador |
| EUR | Euro | € | Eurozone (19 countries) |
| GBP | British Pound | £ | United Kingdom |
| JPY | Japanese Yen | ¥ | Japan |
| CNY | Chinese Yuan | ¥ | China |
| AUD | Australian Dollar | A$ | Australia |
| CAD | Canadian Dollar | C$ | Canada |
| CHF | Swiss Franc | CHF | Switzerland |
| INR | Indian Rupee | ₹ | India |
| MXN | Mexican Peso | $ | Mexico |
| BRL | Brazilian Real | R$ | Brazil |
| ZAR | South African Rand | R | South Africa |
| KRW | South Korean Won | ₩ | South Korea |
| SGD | Singapore Dollar | S$ | Singapore |
| HKD | Hong Kong Dollar | HK$ | Hong Kong |
| NOK | Norwegian Krone | kr | Norway |
| SEK | Swedish Krona | kr | Sweden |
| DKK | Danish Krone | kr | Denmark |
| PLN | Polish Złoty | zł | Poland |
| THB | Thai Baht | ฿ | Thailand |

### Additional Currencies (130+)

Full list includes currencies from:
- **Americas**: ARS, CLP, COP, PEN, UYU, VEF, etc.
- **Europe**: CZK, HUF, RON, RUB, TRY, UAH, etc.
- **Asia**: BDT, IDR, MYR, PHP, PKR, VND, etc.
- **Middle East**: AED, ILS, SAR, QAR, KWD, etc.
- **Africa**: EGP, KES, NGN, TZS, UGX, etc.
- **Oceania**: NZD, FJD, PGK, etc.

---

## 🏗️ Architecture

### Data Flow

```
User Selection → Currency Store → Exchange Rate API → Calculation Engine → Formatted Display
```

### Components

1. **Currency Store** (`lib/currency-store.ts`)
   - Stores user's selected currency
   - Persists to AsyncStorage
   - Provides currency context

2. **Exchange Rate Service** (`lib/exchange-rate-service.ts`)
   - Fetches real-time rates from API
   - Caches rates locally (24-hour TTL)
   - Handles offline fallback

3. **Currency Formatter** (`lib/currency-formatter.ts`)
   - Formats numbers per locale
   - Handles symbol placement
   - Manages decimal separators

4. **Conversion Engine** (`lib/currency-converter.ts`)
   - Converts between any two currencies
   - Uses cached exchange rates
   - Handles precision rounding

---

## 📊 Data Models

### Currency Interface

```typescript
interface Currency {
  code: string;              // ISO 4217 code (e.g., "USD")
  name: string;              // Full name (e.g., "US Dollar")
  symbol: string;            // Currency symbol (e.g., "$")
  symbol_native: string;     // Native symbol (e.g., "$" for USD, "₹" for INR)
  decimal_digits: number;    // Number of decimal places (e.g., 2 for USD, 0 for JPY)
  rounding: number;          // Rounding increment (e.g., 0.01 for USD)
  name_plural: string;       // Plural name (e.g., "US dollars")
  countries: string[];       // Countries using this currency
}
```

### Exchange Rate Interface

```typescript
interface ExchangeRate {
  base: string;              // Base currency code (e.g., "USD")
  date: string;              // Rate date (ISO 8601)
  rates: {
    [currencyCode: string]: number;  // Exchange rates
  };
  timestamp: number;         // Unix timestamp
  cached_at: number;         // Cache timestamp
}
```

### User Currency Preference

```typescript
interface CurrencyPreference {
  primary_currency: string;  // User's main currency (e.g., "USD")
  display_format: 'symbol' | 'code' | 'both';  // How to display currency
  decimal_separator: '.' | ',';  // Decimal separator
  thousands_separator: ',' | '.' | ' ' | '';  // Thousands separator
  symbol_position: 'before' | 'after';  // Symbol placement
}
```

---

## 🔌 Exchange Rate API Integration

### Provider: ExchangeRate-API

**Endpoint**: `https://api.exchangerate-api.com/v4/latest/{base_currency}`

**Example Request**:
```http
GET https://api.exchangerate-api.com/v4/latest/USD
```

**Example Response**:
```json
{
  "base": "USD",
  "date": "2025-01-16",
  "time_last_updated": 1737072000,
  "rates": {
    "EUR": 0.92,
    "GBP": 0.79,
    "JPY": 149.50,
    "INR": 83.25,
    "CAD": 1.35,
    "AUD": 1.52,
    ...
  }
}
```

### Caching Strategy

1. **Fetch on App Start**: Get latest rates when app opens
2. **Cache for 24 Hours**: Store rates in AsyncStorage
3. **Background Refresh**: Update rates every 6 hours when app is active
4. **Offline Fallback**: Use cached rates if API is unavailable
5. **Error Handling**: Show last successful rate with timestamp

---

## 🎨 Number Formatting

### Locale-Specific Formatting

Different regions format numbers differently:

| Locale | Amount | Format |
|--------|--------|--------|
| en-US | 1234.56 | $1,234.56 |
| de-DE | 1234.56 | 1.234,56 € |
| fr-FR | 1234.56 | 1 234,56 € |
| en-IN | 1234.56 | ₹1,234.56 |
| ja-JP | 1234 | ¥1,234 |

### Implementation

```typescript
function formatCurrency(
  amount: number,
  currency: Currency,
  locale: string
): string {
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency.code,
    minimumFractionDigits: currency.decimal_digits,
    maximumFractionDigits: currency.decimal_digits
  });
  
  return formatter.format(amount);
}

// Examples
formatCurrency(1234.56, USD, 'en-US');  // "$1,234.56"
formatCurrency(1234.56, EUR, 'de-DE');  // "1.234,56 €"
formatCurrency(1234.56, INR, 'en-IN');  // "₹1,234.56"
formatCurrency(1234, JPY, 'ja-JP');     // "¥1,234"
```

---

## 🔄 Currency Conversion

### Conversion Formula

```
target_amount = source_amount * (target_rate / source_rate)
```

### Example

Convert $100 USD to EUR:
```
USD rate: 1.00 (base)
EUR rate: 0.92
EUR amount = 100 * (0.92 / 1.00) = 92.00 EUR
```

### Implementation

```typescript
async function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string
): Promise<number> {
  // Get exchange rates
  const rates = await getExchangeRates(fromCurrency);
  
  // If same currency, return original amount
  if (fromCurrency === toCurrency) {
    return amount;
  }
  
  // Convert
  const rate = rates.rates[toCurrency];
  const convertedAmount = amount * rate;
  
  // Round to appropriate decimal places
  const targetCurrency = getCurrency(toCurrency);
  return roundToPrecision(convertedAmount, targetCurrency.decimal_digits);
}
```

---

## 🧮 Calculator Integration

### All Calculators Support Currency

Every calculator in WageWise accepts a `currency` parameter:

```typescript
// Work Hours Calculator
interface WorkHoursInput {
  clock_in: Date;
  clock_out: Date;
  break_minutes: number;
  is_paid_break: boolean;
  currency: string;  // NEW: Currency code
}

// Hourly Wage Calculator
interface HourlyWageInput {
  total_earnings: number;
  total_hours: number;
  period: 'shift' | 'day' | 'week' | 'month';
  currency: string;  // NEW: Currency code
}

// Tip Split Calculator
interface TipSplitInput {
  total_tips: number;
  split_method: 'equal' | 'hours' | 'percentage';
  workers: Worker[];
  currency: string;  // NEW: Currency code
}
```

### Output Format

All calculator outputs include formatted currency strings:

```typescript
interface CalculatorOutput {
  calculation: {
    // ... calculation results
  };
  currency: {
    code: string;
    symbol: string;
    formatted_total: string;  // e.g., "$1,234.56"
  };
}
```

---

## 🌐 API Multi-Currency Support

### API Request with Currency

```http
POST /api/calculate/hourly-wage
Authorization: Bearer {api_key}
Content-Type: application/json

{
  "total_earnings": 450.00,
  "total_hours": 32.5,
  "period": "week",
  "currency": "EUR"
}
```

### API Response with Currency

```json
{
  "success": true,
  "credits_used": 1,
  "calculation": {
    "hourly_wage": 13.85,
    "total_earnings": 450.00,
    "total_hours": 32.5,
    "period": "week",
    "currency": {
      "code": "EUR",
      "symbol": "€",
      "formatted_wage": "13,85 €",
      "formatted_earnings": "450,00 €"
    }
  }
}
```

---

## 📱 User Interface

### Currency Selector

Location: Settings screen

Features:
- Search by currency code or name
- Filter by region
- Show popular currencies first
- Display flag icons
- Preview format example

```tsx
<CurrencySelector
  selectedCurrency={userCurrency}
  onSelect={(currency) => setUserCurrency(currency)}
  showPopular={true}
  showFlags={true}
/>
```

### Currency Display

All amounts shown in the app use the selected currency:

```tsx
<TotalDisplay
  amount={totalEarnings}
  currency={userCurrency}
  showSymbol={true}
  animated={true}
/>
```

### Currency Converter

Dedicated converter screen:

```tsx
<CurrencyConverter
  from="USD"
  to="EUR"
  amount={100}
  onConvert={(result) => console.log(result)}
/>
```

---

## 🔐 Security Considerations

### API Key Protection

Exchange rate API keys stored securely:
- Environment variables (not in code)
- GitHub Secrets for CI/CD
- Expo SecureStore for mobile app

### Rate Limiting

Prevent API abuse:
- Max 100 requests per day per user
- Cache rates for 24 hours
- Fallback to cached data

### Data Validation

Validate all currency inputs:
- Currency code must be valid ISO 4217
- Amount must be positive number
- Conversion rates must be reasonable (0.0001 to 10000)

---

## 🧪 Testing Strategy

### Unit Tests

```typescript
describe('Currency Converter', () => {
  it('should convert USD to EUR correctly', async () => {
    const result = await convertCurrency(100, 'USD', 'EUR');
    expect(result).toBeCloseTo(92, 2);
  });
  
  it('should return same amount for same currency', async () => {
    const result = await convertCurrency(100, 'USD', 'USD');
    expect(result).toBe(100);
  });
  
  it('should handle zero amounts', async () => {
    const result = await convertCurrency(0, 'USD', 'EUR');
    expect(result).toBe(0);
  });
});
```

### Integration Tests

```typescript
describe('Calculator with Currency', () => {
  it('should calculate hourly wage in EUR', async () => {
    const result = await calculateHourlyWage({
      total_earnings: 450,
      total_hours: 32.5,
      period: 'week',
      currency: 'EUR'
    });
    
    expect(result.currency.code).toBe('EUR');
    expect(result.currency.formatted_wage).toContain('€');
  });
});
```

---

## 📊 Performance Optimization

### Caching Strategy

1. **Memory Cache**: Store current session rates in memory
2. **Persistent Cache**: Store in AsyncStorage for 24 hours
3. **Lazy Loading**: Only fetch rates when needed
4. **Batch Requests**: Fetch multiple currencies in one request

### Bundle Size Optimization

- Only include top 50 currencies in app bundle
- Lazy load additional currencies on demand
- Use compressed currency data format
- Tree-shake unused locales

---

## 🌍 Localization

### Supported Locales

- **English**: en-US, en-GB, en-AU, en-CA, en-IN
- **Spanish**: es-ES, es-MX, es-AR
- **French**: fr-FR, fr-CA
- **German**: de-DE, de-AT, de-CH
- **Portuguese**: pt-BR, pt-PT
- **Japanese**: ja-JP
- **Chinese**: zh-CN, zh-TW
- **Korean**: ko-KR
- **Hindi**: hi-IN
- **Arabic**: ar-SA

### Translation Keys

```json
{
  "currency.selector.title": "Select Currency",
  "currency.selector.search": "Search currencies...",
  "currency.converter.title": "Currency Converter",
  "currency.converter.from": "From",
  "currency.converter.to": "To",
  "currency.converter.convert": "Convert",
  "currency.error.fetch_failed": "Failed to fetch exchange rates",
  "currency.error.invalid_code": "Invalid currency code"
}
```

---

## 🚀 Implementation Checklist

### Phase 1: Core Infrastructure
- [x] Define currency data models
- [ ] Create currency store with AsyncStorage
- [ ] Implement exchange rate service
- [ ] Build currency formatter
- [ ] Create conversion engine

### Phase 2: UI Components
- [ ] Build currency selector component
- [ ] Create currency display component
- [ ] Implement currency converter screen
- [ ] Add currency settings to Settings screen
- [ ] Update all calculator UIs to show currency

### Phase 3: Calculator Integration
- [ ] Update Work Hours Calculator
- [ ] Update Hourly Wage Calculator
- [ ] Update Overtime Calculator
- [ ] Update Tip Split Calculator
- [ ] Update Cash Register Calculator
- [ ] Update Budget Calculator
- [ ] Update Time Card Calculator

### Phase 4: API Integration
- [ ] Add currency parameter to all API endpoints
- [ ] Update API documentation
- [ ] Implement currency validation
- [ ] Add currency formatting to API responses
- [ ] Test all endpoints with different currencies

### Phase 5: Testing & Optimization
- [ ] Write unit tests for all currency functions
- [ ] Write integration tests for calculators
- [ ] Test with all major currencies
- [ ] Optimize bundle size
- [ ] Test offline functionality

### Phase 6: Documentation
- [ ] Update user documentation
- [ ] Update API documentation
- [ ] Create currency support guide
- [ ] Add FAQ for currency features

---

## 📈 Future Enhancements

### Phase 7: Advanced Features
- [ ] Cryptocurrency support (BTC, ETH, etc.)
- [ ] Historical exchange rate charts
- [ ] Rate alerts (notify when rate changes)
- [ ] Multi-currency accounts
- [ ] Automatic currency detection by location
- [ ] Custom exchange rate sources

---

*Multi-Currency System v1.0 - WageWise*
