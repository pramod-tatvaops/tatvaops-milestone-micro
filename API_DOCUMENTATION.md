# Milestone Microservice - API Documentation

Base URL: `http://localhost:8006/api/milestones`

---

## 1. Generate AI-Powered Milestones

**Endpoint:** `POST /api/milestones/generate`

**Description:** Generate AI-powered milestone suggestions based on service type and project context using Google Gemini AI.

**Request Body:**
```json
{
  "serviceName": "Home Interiors",
  "totalBudget": 500000,
  "duration": 60,
  "projectDetails": "Complete interior design for 2BHK apartment",
  "area": "1200 sq ft",
  "requirements": "Modern design with modular kitchen and wardrobes",
  "location": "Mumbai, Maharashtra",
  "milestonesCount": 5,
  "startDate": "2024-01-15"
}
```

**Required Fields:**
- `totalBudget` (number): Total project budget in INR
- `duration` (number): Project duration in days
- `serviceName` OR `serviceId`: Service type or ID

**Optional Fields:**
- `projectDetails` (string): Detailed project description
- `area` (string): Project area/size
- `requirements` (string): Specific requirements
- `location` (string): Project location
- `milestonesCount` (number): Number of milestones to generate (default: 5)
- `startDate` (string): Project start date
- `questions` (array): Additional Q&A context
- `inspectionNotes` (array): Inspection notes

**Supported Service Names:**
- "Residential Construction"
- "Home Interiors"
- "Painting & Waterproofing"
- "Solar Rooftop Installation"
- "Home Automation"
- "Electrical"
- "Plumbing"
- "Event Management"
- "Commercial Interiors"
- "Commercial Construction"
- "Property Development"
- "Farm Infrastructure Setup"
- "Irrigation Automation"

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "sequence": 1,
      "title": "Design & Planning Phase",
      "description": "Complete interior design, material selection, 3D renders, and approval",
      "amount": 50000,
      "startDate": "2024-01-15T00:00:00.000Z",
      "tentativeCompletionDate": "2024-02-04T00:00:00.000Z",
      "estimatedDuration": 20,
      "completionPercentage": 10,
      "qualityChecks": [
        "Design approved by client",
        "Material samples approved",
        "3D renders finalized"
      ]
    },
    {
      "sequence": 2,
      "title": "Modular Kitchen Installation",
      "description": "Complete kitchen units, countertops, hardware, and plumbing work",
      "amount": 150000,
      "startDate": "2024-02-04T00:00:00.000Z",
      "tentativeCompletionDate": "2024-02-24T00:00:00.000Z",
      "estimatedDuration": 20,
      "completionPercentage": 30,
      "qualityChecks": [
        "All units installed and leveled",
        "Countertop joints sealed",
        "Hardware functioning properly"
      ]
    }
  ],
  "message": "AI-generated milestones retrieved successfully",
  "reasoning": "Generated 5 milestones for Home Interiors project with focus on modular kitchen and wardrobes. Budget distributed based on standard industry practices with design at 10%, kitchen at 30%, wardrobes at 25%, flooring at 20%, and final handover at 15%."
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:8006/api/milestones/generate \
  -H "Content-Type: application/json" \
  -d '{
    "serviceName": "Home Interiors",
    "totalBudget": 500000,
    "duration": 60,
    "projectDetails": "Complete interior design for 2BHK apartment",
    "area": "1200 sq ft",
    "requirements": "Modern design with modular kitchen and wardrobes"
  }'
```

---

## 2. Create Milestones for Project

**Endpoint:** `POST /api/milestones/project/:projectId`

**Description:** Create and save milestones for a specific project.

**Path Parameters:**
- `projectId` (string): Unique project identifier

**Request Body:**
```json
{
  "serviceId": "507f1f77bcf86cd799439011",
  "milestones": [
    {
      "sequence": 1,
      "title": "Design & Planning",
      "description": "Complete design and planning phase",
      "amount": 50000,
      "startDate": "2024-01-15",
      "tentativeCompletionDate": "2024-02-04",
      "estimatedDuration": 20,
      "completionPercentage": 10,
      "qualityChecks": [
        "Design approved by client",
        "Material samples approved"
      ]
    },
    {
      "sequence": 2,
      "title": "Execution Phase 1",
      "description": "Start implementation",
      "amount": 150000,
      "startDate": "2024-02-04",
      "tentativeCompletionDate": "2024-02-24",
      "estimatedDuration": 20,
      "completionPercentage": 30,
      "qualityChecks": [
        "Quality check 1",
        "Quality check 2"
      ]
    }
  ]
}
```

**Required Fields:**
- `serviceId` (string): MongoDB ObjectId of the service
- `milestones` (array): Array of milestone objects

**Milestone Object Fields:**
- `sequence` (number): Milestone order
- `title` (string): Milestone title
- `description` (string): Detailed description
- `amount` (number): Milestone payment amount
- `startDate` (date): Start date
- `tentativeCompletionDate` (date): Expected completion date
- `estimatedDuration` (number): Duration in days
- `completionPercentage` (number): Overall project completion %
- `qualityChecks` (array): Quality check items

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "projectId": "507f1f77bcf86cd799439010",
      "serviceId": "507f1f77bcf86cd799439011",
      "sequence": 1,
      "title": "Design & Planning",
      "description": "Complete design and planning phase",
      "amount": 50000,
      "status": "PENDING",
      "startDate": "2024-01-15T00:00:00.000Z",
      "tentativeCompletionDate": "2024-02-04T00:00:00.000Z",
      "createdAt": "2024-01-10T10:00:00.000Z",
      "updatedAt": "2024-01-10T10:00:00.000Z"
    }
  ],
  "message": "Successfully created 2 milestones"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:8006/api/milestones/project/507f1f77bcf86cd799439010 \
  -H "Content-Type: application/json" \
  -d '{
    "serviceId": "507f1f77bcf86cd799439011",
    "milestones": [
      {
        "sequence": 1,
        "title": "Design Phase",
        "description": "Complete design",
        "amount": 50000,
        "startDate": "2024-01-15",
        "tentativeCompletionDate": "2024-02-04",
        "estimatedDuration": 20,
        "completionPercentage": 10,
        "qualityChecks": ["Design approved"]
      }
    ]
  }'
```

---

## 3. Get Milestones by Project ID

**Endpoint:** `GET /api/milestones/project/:projectId`

**Description:** Retrieve all milestones for a specific project.

**Path Parameters:**
- `projectId` (string): Unique project identifier

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "projectId": "507f1f77bcf86cd799439010",
      "serviceId": "507f1f77bcf86cd799439011",
      "sequence": 1,
      "title": "Design & Planning",
      "description": "Complete design and planning phase",
      "amount": 50000,
      "status": "PENDING",
      "startDate": "2024-01-15T00:00:00.000Z",
      "tentativeCompletionDate": "2024-02-04T00:00:00.000Z",
      "completionPercentage": 10,
      "qualityChecks": ["Design approved by client"],
      "createdAt": "2024-01-10T10:00:00.000Z",
      "updatedAt": "2024-01-10T10:00:00.000Z"
    }
  ],
  "message": "Milestones retrieved successfully"
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:8006/api/milestones/project/507f1f77bcf86cd799439010
```

---

## 4. Get Milestone by ID

**Endpoint:** `GET /api/milestones/:id`

**Description:** Retrieve a specific milestone by its ID.

**Path Parameters:**
- `id` (string): Unique milestone identifier

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "projectId": "507f1f77bcf86cd799439010",
    "serviceId": "507f1f77bcf86cd799439011",
    "sequence": 1,
    "title": "Design & Planning",
    "description": "Complete design and planning phase",
    "amount": 50000,
    "status": "PENDING",
    "startDate": "2024-01-15T00:00:00.000Z",
    "tentativeCompletionDate": "2024-02-04T00:00:00.000Z",
    "createdAt": "2024-01-10T10:00:00.000Z",
    "updatedAt": "2024-01-10T10:00:00.000Z"
  },
  "message": "Milestone retrieved successfully"
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:8006/api/milestones/507f1f77bcf86cd799439012
```

---

## 5. Update Milestone

**Endpoint:** `PUT /api/milestones/:id`

**Description:** Update an existing milestone.

**Path Parameters:**
- `id` (string): Unique milestone identifier

**Request Body:**
```json
{
  "title": "Updated Design & Planning Phase",
  "description": "Updated description with new requirements",
  "amount": 55000,
  "tentativeCompletionDate": "2024-02-10",
  "qualityChecks": [
    "Design approved by client",
    "Material samples approved",
    "Budget finalized"
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "projectId": "507f1f77bcf86cd799439010",
    "serviceId": "507f1f77bcf86cd799439011",
    "sequence": 1,
    "title": "Updated Design & Planning Phase",
    "description": "Updated description with new requirements",
    "amount": 55000,
    "status": "PENDING",
    "tentativeCompletionDate": "2024-02-10T00:00:00.000Z",
    "updatedAt": "2024-01-11T10:00:00.000Z"
  },
  "message": "Milestone updated successfully"
}
```

**cURL Example:**
```bash
curl -X PUT http://localhost:8006/api/milestones/507f1f77bcf86cd799439012 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Design Phase",
    "amount": 55000
  }'
```

---

## 6. Update Milestone Status

**Endpoint:** `PATCH /api/milestones/:id/status`

**Description:** Update the status of a milestone.

**Path Parameters:**
- `id` (string): Unique milestone identifier

**Request Body:**
```json
{
  "status": "in_progress"
}
```

**Valid Status Values:**
- `pending` - Initial state
- `in_progress` - Work started
- `vendor_completed` - Vendor completed work
- `customer_approved` - Customer approved the work
- `payment_initiated` - Payment process started
- `payment_completed` - Payment received
- `disputed` - Dispute raised

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "projectId": "507f1f77bcf86cd799439010",
    "status": "in_progress",
    "updatedAt": "2024-01-12T10:00:00.000Z"
  },
  "message": "Milestone status updated successfully"
}
```

**cURL Example:**
```bash
curl -X PATCH http://localhost:8006/api/milestones/507f1f77bcf86cd799439012/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in_progress"
  }'
```

---

## 7. Delete Milestone

**Endpoint:** `DELETE /api/milestones/:id`

**Description:** Delete a milestone.

**Path Parameters:**
- `id` (string): Unique milestone identifier

**Response:**
```json
{
  "success": true,
  "message": "Milestone deleted successfully"
}
```

**cURL Example:**
```bash
curl -X DELETE http://localhost:8006/api/milestones/507f1f77bcf86cd799439012
```

---

## Example Scenarios

### Scenario 1: Generate Milestones for Solar Rooftop Project

```bash
curl -X POST http://localhost:8006/api/milestones/generate \
  -H "Content-Type: application/json" \
  -d '{
    "serviceName": "Solar Rooftop",
    "totalBudget": 800000,
    "duration": 90,
    "projectDetails": "5kW solar rooftop installation for residential property",
    "location": "Pune, Maharashtra",
    "requirements": "Net metering, subsidy application, 25-year warranty",
    "area": "500 sq ft rooftop"
  }'
```

### Scenario 2: Generate Milestones for Residential Construction

```bash
curl -X POST http://localhost:8006/api/milestones/generate \
  -H "Content-Type: application/json" \
  -d '{
    "serviceName": "Residential Construction",
    "totalBudget": 3500000,
    "duration": 180,
    "projectDetails": "Complete turnkey construction of 3BHK villa",
    "location": "Bangalore, Karnataka",
    "area": "2000 sq ft",
    "requirements": "NBC compliance, earthquake resistant design, modern amenities"
  }'
```

### Scenario 3: Generate Milestones for Home Automation

```bash
curl -X POST http://localhost:8006/api/milestones/generate \
  -H "Content-Type: application/json" \
  -d '{
    "serviceName": "Home Automation",
    "totalBudget": 400000,
    "duration": 45,
    "projectDetails": "Complete smart home automation for 3BHK apartment",
    "location": "Mumbai, Maharashtra",
    "requirements": "Smart lighting, climate control, security system, voice control integration"
  }'
```

### Scenario 4: Generate Milestones for Commercial Interiors

```bash
curl -X POST http://localhost:8006/api/milestones/generate \
  -H "Content-Type: application/json" \
  -d '{
    "serviceName": "Commercial Interiors",
    "totalBudget": 2500000,
    "duration": 90,
    "projectDetails": "Complete office interior fitout for 5000 sq ft space",
    "location": "Bangalore, Karnataka",
    "area": "5000 sq ft",
    "requirements": "Workstations for 50 employees, meeting rooms, pantry, server room"
  }'
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Missing required fields: totalBudget, duration"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Milestone not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "An error occurred while generating milestones",
  "error": "Error message details"
}
```

---

## Authentication Setup Required

Before using the AI milestone generation feature, authenticate with Google Cloud:

```bash
# Login to Google Cloud
gcloud auth application-default login

# Set your project ID
gcloud config set project YOUR_PROJECT_ID
```

This enables the ChatVertexAI integration with Google Gemini.

---

## Notes

1. **AI Generation**: The `/generate` endpoint uses Google Gemini AI to create context-aware milestones
2. **Indian Context**: All AI agents include Indian regulations, standards (IS codes, NBC), and practices
3. **Quality Checks**: Each milestone includes relevant quality verification points
4. **Budget Distribution**: AI automatically distributes budget based on industry standards
5. **Date Calculation**: Dates are automatically calculated based on duration and sequence
6. **Service-Specific**: Each service type has a specialized AI agent with domain knowledge
