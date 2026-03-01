# DiagnoAI - Advanced Medical Diagnostic Dashboard

DiagnoAI is a premium, AI-powered medical diagnostic support system designed to help patients and physicians interpret blood test reports with ease and precision.

## 🚀 Vision
To bridge the gap between complex clinical laboratory data and actionable health knowledge through modern visualization and neural-network-driven analysis.

## 🛠️ Technical Stack
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS (Custom Design System)
- **Animations**: Framer Motion
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router DOM (Lazy Loaded)

## ✨ Core Features
- **Intelligent File Upload**: Drag-and-drop support for PDF and images with simulated OCR and AI analysis phases.
- **Manual Data Entry**: Full form validation for manual diagnostic value input.
- **Interactive Trends**: Visual historical data tracking for key biomarkers.
- **Role-Based Navigation**: Specialized views for both Patients and Physicians.
- **Premium UX**: Glassmorphism design, dark mode, and accessibility-first components.
- **Stability**: Robust ErrorBoundary and Protected Routing.

## 📁 Architecture Overview
```text
src/
 ├── components/    # Reusable UI units (Navbar, Charts, Tables)
 ├── context/       # Global State (Theme, Auth, Reports)
 ├── data/          # Mock data and utility schemas
 ├── hooks/         # Custom React hooks (useAuth, useReports)
 ├── pages/         # View components (Home, Dashboard, Results)
 └── utils/         # Helper functions and validators
```

## ⚙️ Setup & Running
1. Clone the repository.
2. Install dependencies: `npm install`.
3. Start the development server: `npm run dev`.
4. Build for production: `npm run build`.

## 📍 Project Status
- [x] Core Architecture & State Management
- [x] Premium Design System
- [x] Functional Analysis Flow (Upload/Manual)
- [x] Data Visualization Dashboard
- [ ] Real Backend Integration (Future Phase)
