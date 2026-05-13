# BuilderFlow

**AI-Powered Operating System for Modern Contractors**

A polished SaaS demo application for residential contractors and construction businesses. Features AI-powered estimate generation, lead management, project tracking, and invoicing.

![Next.js](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Add your OpenAI API key to .env.local
# OPENAI_API_KEY=sk-your-key-here

# Run development server
npm run dev

# Open http://localhost:3000
```

## ✨ Features

### Landing Page
- Premium SaaS design with smooth animations
- Feature showcase and pricing tiers
- Professional contractor-focused branding

### Dashboard
- Real-time business metrics
- Lead pipeline with Kanban board
- Dynamic lead management with "Add Lead" functionality
- Estimates, Projects, and Invoices pages

### AI Estimate Generation (⭐ Main Feature)
- Dynamic AI-powered estimates using OpenAI
- Fully editable estimate fields
- Professional proposal generation
- Split-screen workflow for better UX

### Complete Pages
- **Leads**: Manage and track all incoming leads
- **Estimates**: View and filter project estimates
- **Projects**: Track project progress and budgets
- **Invoices**: Manage payments and invoice status

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **AI:** OpenAI API (GPT-4o-mini)

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub

2. Import project in Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository

3. Add environment variable:
   - In project settings, add `OPENAI_API_KEY`
   - Value: Your OpenAI API key

4. Deploy!

### Environment Variables

Required for production:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

## 🎯 Demo Tips

### Sample Project Descriptions for AI Estimates

**Kitchen Remodel:**
```
Complete kitchen renovation including custom cabinets, quartz countertops, 
stainless steel appliances, subway tile backsplash, recessed lighting, 
and hardwood flooring. Kitchen is approximately 180 sq ft.
```

**Bathroom Renovation:**
```
Master bathroom remodel with walk-in shower, frameless glass enclosure, 
double vanity with marble countertops, heated tile floors, and modern fixtures. 
Approximately 100 sq ft.
```

**Deck Installation:**
```
Build a 20x16 composite deck with built-in bench seating, cable railing system, 
and attached pergola. Includes stairs to ground level.
```

## 📁 Project Structure

```
builderflow/
├── app/
│   ├── api/
│   │   └── generate-estimate/    # OpenAI API integration
│   ├── dashboard/
│   │   ├── estimates/            # Estimates page
│   │   ├── invoices/             # Invoices page
│   │   ├── leads/                # Leads page
│   │   ├── projects/             # Projects page
│   │   └── layout.tsx            # Dashboard layout
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/
│   ├── dashboard/
│   │   ├── AddLeadModal.tsx      # Add lead form
│   │   ├── LeadDetailsModal.tsx  # Lead details + AI estimate
│   │   └── LeadPipeline.tsx      # Kanban board
│   └── ui/                       # shadcn/ui components
└── lib/
    └── utils.ts                  # Utility functions
```

## 🎨 Key Features Explained

### Add Lead Functionality
- Click "+ Add Lead" button
- Fill in client and project details
- Lead appears instantly in pipeline
- Stats update dynamically

### AI Estimate Workflow
1. Click on any lead card
2. Click "Generate AI Estimate"
3. Enter project description
4. AI generates detailed estimate
5. Edit any field as needed
6. Generate professional proposal
7. Send to client

### Split-Screen Modal
- Left side: Client information
- Right side: Estimate workspace
- Spacious, professional layout
- Fully responsive design

## ⚠️ Important Notes

### What This Demo IS:
- Polished UI/UX showcase
- AI integration demonstration
- Realistic product experience
- Investor/client presentation ready

### What This Demo IS NOT:
- Production-ready software
- Has no authentication system
- No database (uses local state)
- No real payment processing

### Limitations:
- No data persistence (refreshing resets state)
- Mock data only
- Frontend-only implementation
- Single-user experience

## 🔧 Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📝 License

This is a demo project for portfolio/presentation purposes.

## 🤝 Support

For questions or issues, please open an issue in the repository.

---

**Built with ❤️ for contractors who deserve better tools**
