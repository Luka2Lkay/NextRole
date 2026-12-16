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

### Search, Filtering and Sorting

Find specific opportunities without scrolling through your entire application history.

- Search applications by company or position.

- Filter applications by status.

- Filter by employment type.

- Filter by application source.

- Filter by application date and closing date.

- Sort applications by company, application date, and closing date.

- Clear filters to restore the full application list.

- Preserve search and filter selections through URL parameters.

### Pagination

Navigate application records efficiently as your job search grows.

- Server-side pagination.

- Configurable page sizes.

- Previous and next page navigation.

- Current page and total page indicators.

- Total application count.

- Pagination that works together with search, filtering, and sorting.

### Application Status

Applications can move through different stages:

| Status    | Description                             |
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
│   ├──applications/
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

Follow these instructions to run NextRole locally.

#### Prerequisites

Make sure you have the following installed or configured:

- Node.js

- npm

- A Neon PostgreSQL database

- A Clerk application

#### 1. Clone the repository

```
git clone https://github.com/Luka2Lkay/NextRole.git

cd NextRole
```

#### 2. Install dependencies

`npm install`

#### 3. Configure environment variables

Create a _**.env**_ file in the project root.

Add the required environment variables:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=""
CLERK_SECRET_KEY=""

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/dashboard
```

Replace the empty values with your own credentials.

**Important:** Never commit your .env file or expose your database credentials and secret keys.

#### 4. Start the development server

npm run dev

Open http://localhost:3000 in your browser.

### Roadmap

NextRole is being developed incrementally, with a focus on building a reliable job search management experience.

#### Version 1 — Foundation

- [x] Initial dashboard interface

- [x] Application tracking foundation

- [x] Application status management

- [x] Responsive application layout

#### Version 2 — Application Management and Insights

- [x] Application creation

- [x] Application details

- [x] Application editing

- [x] Application deletion

- [x] Dashboard statistics

- [x] Analytics dashboard

- [x] Authentication integration

- [x] Verify complete persistent database workflows

<<<<<<< HEAD
- [x] Application search

- [x] Application filtering

- [x] Application sorting
=======
- [ ] Application search

- [ ] Application filtering

- [ ] Application sorting
>>>>>>> dc1092c94e5c110014e41040867bdd42c05f10f9

- [ ] Server-side pagination

- [ ] Complete application deadline tracking

- [ ] Implement pagination

#### Future Versions

- [ ] Chrome extension for saving job listings

- [ ] Automatic job listing information extraction

- [ ] Application deadline reminders

- [ ] Email notifications

- [ ] Advanced analytics

- [ ] Application data export

- [ ] Job search productivity insights

### Contributing

Contributions, suggestions, and feedback are welcome.

If you would like to contribute:

1. Fork the repository.

2. Create a feature branch.

3. Make your changes.

4. Run the available quality checks.

5. Submit a pull request.

For bugs or feature suggestions, open an issue in the GitHub repository.

## License

This project is currently a personal development project.
