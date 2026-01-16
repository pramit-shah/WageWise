# WageWise - Universal Money Calculator

**WageWise** is a comprehensive, multi-currency money calculator application designed for workers, businesses, and payroll professionals worldwide. Track tips, calculate wages, manage shifts, and access powerful calculation tools—all in one app.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React Native](https://img.shields.io/badge/React%20Native-0.81-blue.svg)](https://reactnative.dev/)
[![Expo SDK](https://img.shields.io/badge/Expo-54-000020.svg)](https://expo.dev/)

---

## 🌍 Global Multi-Currency Support

WageWise supports **150+ currencies** with real-time exchange rates:
- 🇺🇸 USD (US Dollar)
- 🇪🇺 EUR (Euro)
- 🇬🇧 GBP (British Pound)
- 🇯🇵 JPY (Japanese Yen)
- 🇮🇳 INR (Indian Rupee)
- 🇨🇦 CAD (Canadian Dollar)
- 🇦🇺 AUD (Australian Dollar)
- And many more...

---

## ✨ Features

### For Workers
- **💰 Tip Tracker** - Track daily tips with persistent storage
- **⏰ Work Hours Calculator** - Clock in/out, calculate paid hours
- **💵 Hourly Wage Calculator** - Calculate your effective hourly rate
- **⚡ Overtime Calculator** - Automatic 1.5x/2x overtime pay calculation
- **🧮 Quick Tip Calculator** - 10%, 15%, 18%, 20% presets
- **📊 Transaction History** - View all earnings with timestamps
- **🌍 Multi-Currency** - Work in any currency worldwide

### For Businesses
- **🤝 Tip Split Calculator** - Divide tips among staff (equal, hours, percentage)
- **💼 Time Card Management** - Weekly timesheet with overtime detection
- **💸 Cash Register Counter** - Count bills and coins quickly
- **📈 Budget Calculator** - Income vs expenses analysis
- **📱 Mobile-First Design** - Works on iOS, Android, and web

### For Developers (B2B API)
- **🔌 RESTful API** - Integrate wage calculations into your software
- **🔐 Secure Authentication** - API key-based access with scoped permissions
- **💳 Credit-Based Pricing** - Pay only for what you use
- **📊 Usage Analytics** - Monitor API consumption in real-time
- **🌐 Multi-Currency Support** - All calculators support 150+ currencies

---

## 🚀 Quick Start

### For Users

#### Option 1: Download from App Stores
- **Google Play Store**: [Coming Soon]
- **Apple App Store**: [Coming Soon]

#### Option 2: Test with Expo Go
1. Download **Expo Go** from your app store
2. Scan the QR code: [QR Code Here]
3. Start tracking your earnings!

### For Developers

#### Prerequisites
- Node.js 22+
- pnpm 9+
- Expo CLI

#### Installation

```bash
# Clone the repository
git clone https://github.com/pramit-shah/WageWise.git
cd WageWise

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run on Android
pnpm android

# Run on iOS
pnpm ios

# Run on Web
pnpm web
```

---

## 🧮 Calculator Suite

WageWise includes 7 specialized calculators:

| Calculator | Description | Use Case |
|------------|-------------|----------|
| **Work Hours** | Calculate hours worked with breaks | Track shift hours |
| **Hourly Wage** | Calculate effective hourly rate | Know your true wage |
| **Overtime** | Calculate 1.5x/2x overtime pay | Payroll accuracy |
| **Tip Split** | Divide tips among workers | Restaurant teams |
| **Cash Register** | Count bills and coins | End-of-shift reconciliation |
| **Budget** | Income vs expenses analysis | Financial planning |
| **Time Card** | Weekly timesheet with OT | Payroll processing |

---

## 🔌 API Integration

WageWise offers a powerful B2B API for businesses to integrate wage calculation logic into their software.

### API Endpoints

```
POST /api/calculate/hourly-wage
POST /api/calculate/overtime
POST /api/calculate/tip-split
POST /api/calculate/timecard
POST /api/calculate/work-hours
POST /api/calculate/cash-register
POST /api/calculate/budget
```

### Pricing

| Package | Credits | Price | Best For |
|---------|---------|-------|----------|
| Starter | 1,000 | $10 | Small apps |
| Professional | 10,000 | $80 | Medium businesses |
| Enterprise | 100,000 | $600 | Large-scale integration |

### Quick Example

```javascript
const WageWiseAPI = require('wagewise-api');
const client = new WageWiseAPI('your_api_key');

// Calculate overtime pay
const result = await client.calculate.overtime({
  hourly_rate: 15.00,
  total_hours: 48.0,
  overtime_threshold: 40,
  overtime_multiplier: 1.5
});

console.log(`Total pay: $${result.calculation.total_pay}`);
```

📖 **Full API Documentation**: See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

---

## 🏗️ Tech Stack

- **Frontend**: React Native 0.81 + Expo SDK 54
- **Styling**: NativeWind 4 (Tailwind CSS for React Native)
- **State Management**: React Context + AsyncStorage
- **Backend**: Express.js + tRPC
- **Database**: PostgreSQL + Drizzle ORM
- **Authentication**: OAuth + JWT
- **Monetization**: Google AdMob (consumer app) + Credit-based API (B2B)

---

## 📁 Project Structure

```
WageWise/
├── app/                          # Expo Router screens
│   ├── (tabs)/                   # Tab navigation
│   │   ├── index.tsx             # Home screen (calculator)
│   │   ├── history.tsx           # Transaction history
│   │   └── settings.tsx          # Settings & preferences
│   └── _layout.tsx               # Root layout
├── components/                   # Reusable components
│   ├── calculator-enhanced.tsx   # Main calculator
│   ├── total-display.tsx         # Earnings display
│   ├── banner-ad.tsx             # AdMob banner ads
│   └── screen-container.tsx      # Safe area wrapper
├── hooks/                        # Custom React hooks
│   ├── use-interstitial-ad.ts    # Interstitial ad logic
│   └── use-colors.ts             # Theme colors
├── server/                       # Backend API
│   ├── _core/                    # Server core
│   ├── routers/                  # tRPC routers
│   └── db/                       # Database schema
├── assets/                       # Images, fonts, icons
├── docs/                         # Documentation
│   ├── CALCULATOR_SPECS.md       # Calculator specifications
│   ├── API_DOCUMENTATION.md      # API reference
│   └── API_SECURITY_VERIFICATION.md  # Security & compliance
├── app.config.ts                 # Expo configuration
├── tailwind.config.js            # Tailwind CSS config
└── package.json                  # Dependencies
```

---

## 🌍 Multi-Currency Architecture

WageWise uses a sophisticated currency system:

1. **Currency Selection** - Users choose their primary currency
2. **Real-Time Exchange Rates** - Powered by ExchangeRate-API
3. **Localized Formatting** - Numbers formatted per locale (e.g., $1,000.00 vs 1.000,00 €)
4. **Conversion** - Convert between any two currencies
5. **API Support** - All API endpoints accept currency parameter

---

## 🔐 Security & Compliance

### Consumer App
- **Data Encryption** - All data encrypted at rest
- **Local Storage** - Data stored locally on device (AsyncStorage)
- **No Cloud Sync** - Privacy-first approach (optional cloud sync available)
- **GDPR Compliant** - Full data control and deletion

### B2B API
- **API Key Authentication** - Secure key-based access
- **Scoped Permissions** - Industry-specific endpoint access
- **Rate Limiting** - Prevent abuse and ensure fair usage
- **Audit Logging** - Every request logged for compliance
- **Data Isolation** - Complete separation between businesses
- **SOC 2 Type II** - Enterprise-grade security (in progress)

---

## 📊 Monetization Strategy

### Dual Revenue Model

1. **Consumer App (AdMob)**
   - Banner ads on all screens
   - Interstitial ads every 5 transactions
   - Estimated: $0.50-$2.00 per user per month

2. **B2B API (Credit-Based)**
   - Pay-per-use pricing
   - Recurring enterprise contracts
   - Estimated: $10-$600 per business per month

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Expo Team** - Amazing React Native framework
- **NativeWind** - Tailwind CSS for React Native
- **Google AdMob** - Monetization platform
- **ExchangeRate-API** - Real-time currency data
- **Calculator Soup** - Inspiration for calculator suite

---

## 📞 Support

- **Documentation**: [docs.wagewise.app](https://docs.wagewise.app)
- **API Support**: api-support@wagewise.app
- **General Inquiries**: hello@wagewise.app
- **Discord Community**: [Join Discord](https://discord.gg/wagewise)

---

## 🗺️ Roadmap

### Q1 2025
- [x] Launch consumer app (iOS, Android, Web)
- [x] Implement multi-currency support
- [x] Release B2B API v1.0
- [ ] Google Play Store publication
- [ ] Apple App Store publication

### Q2 2025
- [ ] Add shift scheduling feature
- [ ] Implement cloud sync (optional)
- [ ] Launch API marketplace
- [ ] Add 50+ more currencies
- [ ] Introduce premium subscription tier

### Q3 2025
- [ ] Team collaboration features
- [ ] Advanced analytics dashboard
- [ ] Mobile SDK for developers
- [ ] Expand to 200+ countries

---

## 📈 Stats

- **Supported Currencies**: 150+
- **Calculator Types**: 7
- **API Endpoints**: 7
- **Supported Platforms**: iOS, Android, Web
- **Lines of Code**: 10,000+
- **Documentation Pages**: 50+

---

**Made with ❤️ by the WageWise Team**

*Empowering workers and businesses worldwide with smart money calculations.*
