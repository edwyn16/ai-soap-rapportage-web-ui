# AI SOAP Rapportage – Web & Mobile UI

A frontend prototype for an AI-assisted SOAP reporting flow in home care, designed for Zorg Advies.

---

## 📌 Project Overview

This project was built as part of a front-end developer assignment.  
The objective was to design and develop an intuitive user interface that connects to an AI-driven backend, aimed at reducing administrative workload in home care.

The selected use case is:

👉 **SOAP-rapportage (AI-assisted reporting)**  
A care professional provides input (voice or text), after which AI generates a structured report that must be reviewed and approved.

---

## 🎯 Goal

To create a fast, intuitive, and scalable interface for care professionals who:

- work under time pressure  
- are often mobile  
- are not necessarily technical users  

The system focuses on **supporting**, not replacing, the professional — ensuring full control over AI-generated output.

---

## 🔄 User Flow

The implemented flow follows the real-world workflow of a caregiver:

1. **Dashboard (Cliëntenoverzicht)**  
   - Overview of clients  
   - Quick access to reports  

2. **Client Detail (Cliëntdossier)**  
   - Client-specific information  
   - Visit/report history  

3. **Report Review (Rapportage Review)**  
   - AI-generated SOAP report displayed  
   - Editable sections  

4. **AI Output Detail**  
   - Detailed inspection of generated content  
   - Focus on clarity and verification  

5. **Approval Moment (Goedkeuringsmoment)**  
   - Approve ✅  
   - Edit ✏️  
   - Reject ❌ with feedback  

---

## 🧠 Key Concept: Approval Flow

A central part of this system is the **approval moment**.

- AI generates suggestions  
- The care professional validates the output  
- Final responsibility always remains with the user  

This ensures:
- reliability  
- accountability  
- safe use of AI in healthcare  

---

## ⚙️ Tech Stack

### Web
- React  
- TypeScript  
- Vite  
- Tailwind CSS  
- React Router  

### Mobile
- React Native (Expo)

### State & Architecture
- Component-based structure  
- Reusable UI components  
- Modular feature separation  

---

## 🏗️ Project Structure

```bash
src/
  app/
    router/
    providers/
  components/
    ui/
    layout/
    soap/
    clients/
  features/
    dashboard/
    clients/
    reports/
  hooks/
  lib/
    api/
    utils/
    constants/
    validators/
  pages/
  store/
  types/