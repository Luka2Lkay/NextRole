# NextRole

Take control of your job search.

NextRole is a job application tracking platform designed to help job seekers organize opportunities, manage application progress, monitor important deadlines, and understand their job search through analytics.

Finding a job can quickly become overwhelming. Between different job boards, application forms, interview stages, and follow-ups, keeping everything organized is a challenge.

NextRole brings your job search into one place, giving you a clearer picture of where you've applied, what needs attention, and how your search is progressing.

![CI](https://github.com/Luka2Lkay/NextRole/actions/workflows/ci.yml/badge.svg)

## Project Status

**Version 0.2.0 — Version 2**

NextRole is evolving from a basic application tracker into a more complete job search management platform.

Version 2 focuses on improving the application management experience, introducing authentication, building database integration, and providing useful insights into job search activity.

## Core Features

### Dashboard

Get an overview of your job search from one central dashboard.

- View total applications.

- Monitor applications by status.

- See recently updated applications.

- Track application activity.

- Access important job search information.

### Application Management

Keep your job opportunities organized throughout the application process.

- Create new job applications.

- View individual application details.

- Edit existing applications.

- Delete applications.

- Store company and position information.

- Record job locations and salary details.

- Save job listing URLs.

- Add personal notes.

- Record application dates.

- Track application closing dates.

### Application Status

Applications can move through different stages:

| Status    | Descrition                              |
| --------- | --------------------------------------- |
| Saved     | An opportunity worth applying for       |
| Applied   | Application submitted successfully      |
| Interview | Interview process in progress           |
| Offer     | An offer has been received              |
| Rejected  | Application unsuccessful                |
| Withdrawn | No longer interested in the opportunity |

### Analytics

- Understand your job search through visual insights.

- View application activity over time.

- Analyze application status distribution.

- Monitor application progress.

- Identify trends in your job search.

### Authentication

- Authentication is integrated using Clerk.

- Sign-in and sign-up pages.

- Protected dashboard experience.

- Authentication-aware application workflows.

### Application Deadlines

- Keep track of important job listing deadlines.

- Store application closing dates.

- Identify opportunities approaching their deadlines.

- Distinguish between application dates and job closing dates.

### Tech Stack

- Next.js
- Tailwind
- TypeScript
- React
- Clerk
- Prisma
- PostgreSQL
- Neon
- Recharts
- Zod

### Architecture

NextRole uses the Next.js App Router architecture.

The application separates its main responsibilities into:

- **App routes:** Pages, layouts, authentication routes, and API endpoints.

- **Components:** Reusable dashboard, analytics, and interface components.

- **Server actions:** Application-related server operations.

- **Library modules:** Shared types, validation, and analytics logic.

- **Prisma:** Database contract and database integration.

- **Clerk:** Authentication.

### Project Structure

```
├──app/
│   ├──(auth)/
│   │   ├──sign-in/
│   │   │   └──[[...sign-in]]/
│   │   └──sign-up/
│   │       └──[[...sign-up]]/
│   ├──actions/
│   ├──api/
│   │   └──applications/
│   └──dashboard/
│       ├──analytics/
│       └──applications/
│           ├──new/
│           └──[id]/
│               └──edit/
├──components/
│   ├──analytics/
│   ├──dashboard/
│   └──home/
├──lib/
│   ├──analytics/
│   ├──types/
│   └──validations/
├──prisma/
└──scripts/
    └──data/

```

### Getting Started

Clone the repository and install the dependencies:

```
git clone git@github.com:Luka2Lkay/NextRole.git

cd NextRole

npm install
```

Start the development server:

```
npm run dev
```

Open:

**_http://localhost:3000_**

## License

This is currently a personal development project.
