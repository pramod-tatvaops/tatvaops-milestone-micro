# TatvaOPS Milestone Microservice

A microservice for managing project milestones with AI-powered milestone generation based on service types.

## Features

- **AI-Powered Milestone Generation**: Automatically generate milestones based on service name (Interior Design, Painting, Plumbing, Electrical, etc.)
- **CRUD Operations**: Complete milestone management (Create, Read, Update, Delete)
- **Status Management**: Track milestone progress through different stages
- **Service-Specific Templates**: Pre-configured milestone templates for common services
- **RESTful API**: Well-structured API endpoints
- **TypeScript**: Fully typed codebase for better development experience
- **MongoDB**: Persistent milestone storage

## Service-Specific Milestones

The service currently supports AI-powered milestone generation for **11 services**:

1. **Home Interiors** - End-to-end interior design and execution for homes, apartments, and villas
2. **Civil Works & Contracting** - Civil, plumbing, and electrical works for residential and commercial projects
3. **Painting & Waterproofing** - Interior and exterior painting, waterproofing, and wall texture finishes
4. **Residential Construction** - Turnkey villa, apartment, and home construction with milestone tracking and escrow integration
5. **Solar Rooftop Installation** - Rooftop solar installations for homes, offices, and industries
6. **Property Development** - Vendor and milestone management for builders and real estate firms
7. **Consulting Projects** - End-to-end management for finance, legal, or IT consulting engagements
8. **Factory Setup** - EPC and fit-out projects for manufacturing facilities
9. **Farm Infrastructure Setup** - Farm construction, irrigation, and greenhouse installation
10. **Irrigation Automation** - Automated irrigation and soil monitoring systems for farms
11. **Event Management Projects** - Vendor coordination and payment milestone tracking for events

Each service has a dedicated AI agent with:
- **Indian context-specific prompts** (INR currency, local regulations, compliance)
- **Realistic milestone phases** (4-8 phases per service)
- **Quality checkpoints** (3-6 checks per milestone)
- **Budget distribution** (percentages that sum to 100%)
- **Timeline planning** (durations that match project scope)

## Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build
```

## Configuration

Create a `.env.dev` file based on `.env.example`:

```env
PORT=8006
NODE_ENV=dev
MONGO_URI=mongodb://localhost:27017/tatvaops-milestones-dev
LOG_LEVEL=debug
JWT_SECRET=your-secret-key
```

### Google Cloud Setup for AI Features

The service uses **Google Vertex AI** with **ChatVertexAI** (same as tatvaconnect-backend) for AI-powered milestone generation.

#### Quick Setup (Development)

```bash
# Authenticate with Google Cloud
gcloud auth application-default login

# That's it! The service will use your credentials automatically
```

#### Environment Variables

No additional environment variables needed! `ChatVertexAI` uses **Application Default Credentials (ADC)** automatically.

The service will work if you have:
1. Installed Google Cloud SDK (`gcloud`)
2. Authenticated with: `gcloud auth application-default login`

#### Alternative: Service Account (Production)

For production, set the `GOOGLE_APPLICATION_CREDENTIALS` environment variable:

```bash
export GOOGLE_APPLICATION_CREDENTIALS="/path/to/service-account-key.json"
```

For detailed Google Cloud setup, see [GOOGLE_CLOUD_SETUP.md](./GOOGLE_CLOUD_SETUP.md)

## Running the Service

```bash
# Development mode
npm run dev

# Development with auto-reload
npm run dev:watch

# Production mode
npm start
```

## API Endpoints

### Generate Milestones
```http
POST /api/milestones/generate
Content-Type: application/json

{
  "serviceName": "Interior Design",
  "projectDetails": "3BHK apartment renovation",
  "totalBudget": 500000,
  "duration": 60,
  "milestonesCount": 5,
  "startDate": "2025-01-01"
}
```

### Create Milestones for Project
```http
POST /api/milestones/project/:projectId
Content-Type: application/json

{
  "serviceId": "service-id-here",
  "milestones": [
    {
      "title": "Phase 1",
      "description": "Initial consultation",
      "amount": 75000,
      "startDate": "2025-01-01",
      "tentativeCompletionDate": "2025-01-10"
    }
  ]
}
```

### Get Project Milestones
```http
GET /api/milestones/project/:projectId
```

### Get Milestone by ID
```http
GET /api/milestones/:id
```

### Update Milestone
```http
PUT /api/milestones/:id
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description"
}
```

### Update Milestone Status
```http
PATCH /api/milestones/:id/status
Content-Type: application/json

{
  "status": "IN_PROGRESS"
}
```

### Delete Milestone
```http
DELETE /api/milestones/:id
```

## Milestone Statuses

- `PENDING`: Milestone not yet started
- `IN_PROGRESS`: Currently being worked on
- `PAYMENT_COMPLETED`: Payment received, ready to start
- `VENDOR_COMPLETED`: Vendor has completed work
- `COMPLETED`: Fully completed and approved
- `DISPUTED`: Under dispute

## Docker

### Build Image
```bash
docker build -t tatvaops-milestone-micro .
```

### Run Container
```bash
docker run -p 8006:8006 \
  -e MONGO_URI=mongodb://host.docker.internal:27017/tatvaops-milestones \
  tatvaops-milestone-micro
```

## Development

### Project Structure
```
tatvaops-milestone-micro/
├── src/
│   ├── controllers/       # Request handlers
│   ├── services/          # Business logic
│   ├── routes/            # API routes
│   ├── models/            # Database models
│   ├── middlewares/       # Custom middlewares
│   ├── config/            # Configuration
│   ├── utils/             # Utility functions
│   ├── types/             # TypeScript types
│   ├── express-app.ts     # Express app setup
│   └── index.ts           # Entry point
├── logs/                  # Log files
├── Dockerfile             # Docker configuration
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
└── README.md              # This file
```

### Adding New Service Templates

To add a new service-specific milestone template, edit `src/services/MilestoneService.ts`:

```typescript
const serviceTemplates: Record<string, GeneratedMilestone[]> = {
  'Your Service Name': [
    {
      title: 'Phase 1 Title',
      description: 'Phase 1 description',
      percentageOfTotal: 0.25,
      estimatedDuration: duration * 0.25,
      completionPercentage: 25,
      qualityChecks: ['Check 1', 'Check 2'],
    },
    // ... more phases
  ],
};
```

## Health Check

```http
GET /health
```

Returns service health status.

## Logging

Logs are written to:
- `logs/error.log` - Error logs only
- `logs/combined.log` - All logs
- Console output in development mode

## Tech Stack

- **Node.js** - Runtime environment
- **TypeScript** - Programming language
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Winston** - Logging
- **Zod** - Schema validation (planned)

## License

ISC

## Author

TatvaOPS Team
