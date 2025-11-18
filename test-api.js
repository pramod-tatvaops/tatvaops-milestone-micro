const axios = require('axios');

async function testMilestoneGeneration() {
  try {
    console.log('Testing Milestone Generation API...\n');
    
    const response = await axios.post('http://localhost:8006/api/milestones/generate', {
      serviceName: 'Painting',
      totalBudget: 100000,
      duration: 15,
      projectDetails: 'Exterior and interior painting for 3BHK apartment',
      area: '1500 sq ft',
      requirements: 'Weather-proof paint for exterior, premium finish for interior'
    });

    console.log('✅ SUCCESS!');
    console.log('Status:', response.status);
    console.log('\nResponse Data:');
    console.log(JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.error('❌ ERROR:', error.response?.data || error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

testMilestoneGeneration();
