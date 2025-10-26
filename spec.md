# ZenChain - Health & Productivity Journal dApp

## Overview
ZenChain is a journaling application for tracking daily health and productivity achievements. All data is stored on-chain using ICP with Internet Identity authentication. The interface uses Bahasa Indonesia as the primary language.

## Authentication
- Internet Identity integration with prominent login button on homepage
- All journal entries are private and linked to user's Internet Identity
- Only authenticated users can access their own data

## Core Features

### Daily Journal Entry
- Display current date prominently
- Two input fields with character limits:
  - "Apa pencapaian produktif Anda hari ini?" (max 200 characters)
  - "Apa aktivitas sehat Anda hari ini?" (max 200 characters)
- "Simpan Catatan Harian Saya" button to save entries
- Input validation ensuring fields cannot be empty
- Toast notifications for success/error feedback

### Journal History ("Rantai Saya")
- List all user's daily entries in reverse chronological order (most recent first)
- Each entry displays: date, productivity achievement, healthy activity
- Empty state with light illustration when no entries exist
- Loading and error states

## Backend Data Storage
- Store journal entries on-chain in ICP canister
- Each entry contains: user identity, date, productivity text, health activity text
- Ensure data privacy - users can only access their own entries
- Provide functions to create new entries and retrieve user's entry history

## UI/UX Requirements
- Minimal, clean design with mobile-first approach
- High contrast interface with main color #00B8C6
- Modern and calm visual tone
- Micro-animations using framer-motion
- Dark mode toggle (optional)

### Layout Structure
- Header: ZenChain logo (left), login/logout button (right)
- Hero section: Today's date, input fields, save button
- History section: Entry cards list
- Footer: "Data Anda tersimpan aman di ICP."

## Technical Specifications
- Use shadcn/ui Input and Button components
- @radix-ui/react-toast for notifications
- zustand for state management
- react-hook-form + zod for form validation
- framer-motion for animations
- All content in Bahasa Indonesia
- No external APIs or storage beyond ICP
