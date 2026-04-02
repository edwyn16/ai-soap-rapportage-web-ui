# AI SOAP Rapportage – Web Interface

## 🌐 Overview
This project is a web-based frontend prototype developed as part of the Zorg Advies front-end assignment.

The application focuses on the **SOAP-reporting workflow**, where a care professional reviews, adjusts, and approves AI-generated reports.  
It is designed to integrate with an AI-driven backend that automates administrative tasks in home care.

---

## 🎯 Assignment Scope

This project fulfills the following requirements:

- Web interface built with React
- Simulated backend using mock data
- Focus on one AI-driven flow: **SOAP Rapportage**
- Clear approval and validation process
- User-centered design for healthcare professionals

---

## 🔄 Chosen Flow: SOAP Rapportage

The implemented flow simulates a real-world process:

1. Care professional provides input (voice or text)
2. AI generates a structured SOAP report
3. Professional reviews the output
4. Adjustments are made if needed
5. Report is approved, rejected, or edited

---

## 🧭 User Flow

### 1. Dashboard (Cliëntenoverzicht)
- Overview of all clients  
- Quick access to recent reports  

### 2. Client Detail (Cliëntdossier)
- Client-specific information  
- Report and visit history  

### 3. Report Review
- Structured SOAP sections  
- Expandable and editable content  

### 4. AI Output Detail
- Full AI-generated output  
- Confidence indicators  
- Reasoning transparency  
- Version history  
- Input source reference  

### 5. Approval Flow (Key Feature)
- Final validation step  
- Actions:
  - Approve
  - Edit
  - Reject with feedback  

---

## 🧠 Key Concept: Approval Flow

The system is built around a **human-in-the-loop approach**:

- AI provides suggestions  
- The care professional validates and finalizes  
- Responsibility always remains with the user  

This ensures:
- Reliability  
- Accountability  
- Safe AI adoption in healthcare  

---

## ✨ Core Features

- Clear and structured SOAP report visualization  
- Transparent AI output:
  - Confidence levels  
  - Reasoning insights  
  - Version history  
- Intuitive navigation between report stages  
- Modular and reusable components  
- Designed for speed and clarity under time pressure  

---

## 🧠 AI Integration (Simulated)

This project uses **mock data** to simulate backend behavior.

Expected backend capabilities:
- Speech-to-text processing  
- AI-generated SOAP reports  
- Confidence scoring  
- Clinical reasoning output  
- Version tracking  

Mock data reflects realistic API responses and can be replaced with live endpoints.

---

## 🏗️ Architecture

### Component Structure

The application is built using a modular, feature-based architecture to support scalability and reusability.

Key components are designed around the reporting and approval workflow:

- **SoapSectionCard**
  - Displays individual SOAP sections (Subjective, Objective, Analysis, Plan)
  - Supports expand/collapse for better readability
  - Reused across report review and approval screens

- **SoapOutputSectionCard**
  - Presents AI-generated content in a structured and scannable format
  - Separates AI output clearly from user input

- **OutputActionsCard**
  - Centralizes user actions such as approve, reject, and edit
  - Designed to be reusable across future AI-driven workflows

- **ReportBottomActionBar**
  - Fixed action bar ensuring key actions are always accessible
  - Optimized for usability during fast-paced workflows

- **InputSourceCard / ReasoningCard / VersionHistoryCard**
  - Provide transparency into AI decision-making
  - Improve trust and explainability of AI output

This structure allows the interface to scale easily when introducing new AI modules such as care plan generation or wound analysis.

### State Management
- Local state using React hooks  
- Prepared for integration with API/state libraries  

### Routing
- Implemented with **React Router**
- Dynamic routes using:
  - `clientId`
  - `reportId`

---

## 📁 Project Structure
src/
- app/
--router/
-- providers/
- components/
-- ui/
-- layout/
- features/
-- dashboard/
-- clients/
-- reports/
-- approval/
-- aiOutput/
lib/
pages/
types/

---

## 🎨 Design Decisions

- Built for **non-technical healthcare professionals**
- Focus on:
  - Simplicity
  - Speed
  - Clarity  
- Strong visual hierarchy for AI vs human actions  
- Approval step emphasized as a **critical decision point**  
- Consistent UI using reusable components  

---

## 📈 Scalability

The interface is designed to scale with the backend:

- Mock data can be replaced with real APIs  
- Modular architecture supports feature expansion  
- Ready for:
  - Authentication  
  - Real-time updates  
  - Multi-client environments  
  - Additional AI modules (e.g. care plans, wound analysis)  

---

## ⚙️ Tech Stack

- React  
- TypeScript  
- Vite  
- Tailwind CSS  
- React Router  

---

## 🚀 Running the Project

### Requirements
- Node.js (v18+ recommended)
- npm or yarn

### Installation

```bash
npm install

### Start Development Server
npm run dev

### Known Limitations
- No real backend connection (mock data only)
- No Authentication system
- No persistent data storage
- AI functionality is simulated

### Submission Notes
This project demonstrates:
- A complete SOAP-reporting workflow
- Strong UI/UX tailored for healthcare professionals
- A clear approval and validation process
- Scalable component architecture

The focus was on building a realistic, intuitive, and production-ready frontend prototype aligned with Zorg Advies'vision of reducing administrative workload.

---

Author
Edwyn R. Jones