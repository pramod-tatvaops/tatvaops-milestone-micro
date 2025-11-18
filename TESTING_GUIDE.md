# Testing Guide for Tatvaops Milestone Micro API

## Quick Start Testing

### 1. **Using Postman Collection** (Recommended)

Import the Postman collection:
```
File: Tatvaops_Milestone_API.postman_collection.json
```

**Steps:**
1. Open Postman
2. Click "Import" → Select the `.postman_collection.json` file
3. You'll see 3 folders:
   - **AI Generation** - Test milestone generation for different services
   - **Milestone CRUD** - Test create, read, update, delete operations
   - **All Services Tests** - Quick tests for all 13 services

### 2. **Using cURL Commands**

#### Test 1: Generate Painting Milestones
```bash
curl -X POST http://localhost:8006/api/milestones/generate \
  -H "Content-Type: application/json" \
  -d '{
    "serviceName": "Painting & Waterproofing",
    "totalBudget": 200000,
    "duration": 30,
    "projectDetails": "Complete painting for 3BHK apartment",
    "area": "1500 sq ft",
    "milestonesCount": 4
  }' | jq
```

#### Test 2: Generate Home Automation Milestones
```bash
curl -X POST http://localhost:8006/api/milestones/generate \
  -H "Content-Type: application/json" \
  -d '{
    "serviceName": "Home Automation",
    "totalBudget": 350000,
    "duration": 40,
    "projectDetails": "Complete smart home automation",
    "area": "1400 sq ft",
    "milestonesCount": 5
  }' | jq
```

#### Test 3: Generate Solar Rooftop Milestones
```bash
curl -X POST http://localhost:8006/api/milestones/generate \
  -H "Content-Type: application/json" \
  -d '{
    "serviceName": "Solar Rooftop Installation",
    "totalBudget": 450000,
    "duration": 45,
    "projectDetails": "5 kW solar rooftop with net metering",
    "area": "500 sq ft roof",
    "milestonesCount": 6
  }' | jq
```

## All 13 Supported Services

Test with these service names:

1. **Painting & Waterproofing**
2. **Home Interiors**
3. **Residential Construction**
4. **Solar Rooftop Installation**
5. **Home Automation**
6. **Electrical**
7. **Plumbing**
8. **Event Management**
9. **Commercial Interiors**
10. **Commercial Construction**
11. **Property Development**
12. **Farm Infrastructure**
13. **Irrigation Automation**

## API Endpoints

### AI-Powered Generation
- **POST** `/api/milestones/generate` - Generate milestones using AI

### CRUD Operations
- **POST** `/api/milestones/project/:projectId` - Create milestones for project
- **GET** `/api/milestones/project/:projectId` - Get all milestones for project
- **GET** `/api/milestones/:id` - Get single milestone
- **PUT** `/api/milestones/:id` - Update milestone
- **PATCH** `/api/milestones/:id/status` - Update status
- **DELETE** `/api/milestones/:id` - Delete milestone

## Request Body Examples

### Generate Milestones (Required Fields)
```json
{
  "serviceName": "Painting & Waterproofing",
  "totalBudget": 200000,
  "duration": 30
}
```

### Generate Milestones (All Fields)
```json
{
  "serviceName": "Home Automation",
  "totalBudget": 350000,
  "duration": 40,
  "projectDetails": "Smart home with lighting, security, climate control",
  "area": "1400 sq ft",
  "milestonesCount": 5,
  "startDate": "2025-11-20"
}
```

### Update Milestone Status
```json
{
  "status": "in_progress"
}
```

**Valid Statuses:**
- `pending`
- `in_progress`
- `vendor_completed`
- `customer_approved`
- `payment_initiated`
- `payment_completed`
- `disputed`

## Response Format

### Successful Generation Response
```json
{
  "success": true,
  "data": [
    {
      "sequence": 1,
      "title": "Site Assessment & Material Procurement",
      "description": "Initial site inspection...",
      "amount": 30000,
      "startDate": "2025-11-17T00:00:00.000Z",
      "tentativeCompletionDate": "2025-11-22T00:00:00.000Z",
      "estimatedDuration": 5,
      "completionPercentage": 25,
      "qualityChecks": [
        {
          "checkName": "Material Quality Verification",
          "description": "Verify paint brands...",
          "criticalityLevel": "high"
        }
      ]
    }
  ],
  "message": "AI-generated milestones retrieved successfully",
  "reasoning": "The 4 milestones are structured to ensure..."
}
```

## Testing Checklist

### ✅ AI Generation Tests
- [ ] Test each of the 13 service types
- [ ] Test with different budget ranges (₹50k to ₹50L)
- [ ] Test with different durations (15 days to 180 days)
- [ ] Test with/without optional fields (area, projectDetails)
- [ ] Verify milestone count matches request
- [ ] Check quality checks are included
- [ ] Verify reasoning is provided

### ✅ CRUD Operation Tests
- [ ] Create milestones for a project
- [ ] Retrieve milestones by project ID
- [ ] Retrieve single milestone by ID
- [ ] Update milestone details
- [ ] Update milestone status (all 7 statuses)
- [ ] Delete milestone
- [ ] Test error cases (invalid IDs, missing fields)

### ✅ Validation Tests
- [ ] Missing required fields (400 error)
- [ ] Invalid service name
- [ ] Negative budget or duration
- [ ] Invalid status values
- [ ] Invalid milestone ID format

## Expected Results

1. **Generation Speed**: 3-8 seconds per request
2. **Budget Distribution**: Total should match input budget
3. **Timeline**: Milestones should cover full duration
4. **Quality Checks**: Each milestone should have 2-4 checks
5. **Indian Context**: References to Indian standards, practices, regulations

## Troubleshooting

### Server not running?
```bash
cd /Users/pramoddewangan/Documents/tatva-project/tatvaops-milestone-micro
npm run dev
```

### Port 8006 in use?
```bash
lsof -ti:8006 | xargs kill -9
npm run dev
```

### Check logs
```bash
tail -f logs/combined.log
tail -f logs/error.log
```

### MongoDB not connected?
Check MongoDB is running:
```bash
mongosh --eval "db.adminCommand('ping')"
```

## Advanced Testing

### Load Testing (Multiple Requests)
```bash
for i in {1..5}; do
  curl -X POST http://localhost:8006/api/milestones/generate \
    -H "Content-Type: application/json" \
    -d '{
      "serviceName": "Painting & Waterproofing",
      "totalBudget": 200000,
      "duration": 30,
      "milestonesCount": 4
    }' &
done
wait
```

### Test API Key Validation (if implemented)
```bash
curl -X POST http://localhost:8006/api/milestones/generate \
  -H "Content-Type: application/json" \
  -H "x-api-key: your-api-key" \
  -d '{ ... }'
```

## Notes

- Make sure `.env.dev` has valid `GEMINI_API_KEY`
- MongoDB should be running on `localhost:27017`
- Server runs on port `8006`
- All responses use Indian Rupees (₹)
- Dates are in ISO 8601 format
