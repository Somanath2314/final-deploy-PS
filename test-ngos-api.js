// Simple test script to verify the NGOs API works
const axios = require('axios');

async function testNGOsAPI() {
  try {
    console.log('Testing NGOs API...');
    
    // Test the GET endpoint
    const response = await axios.get('http://localhost:3000/api/ngos');
    
    console.log('✅ API Response Status:', response.status);
    console.log('✅ Response Data:', JSON.stringify(response.data, null, 2));
    
    if (response.data.success) {
      console.log(`✅ Found ${response.data.ngos.length} NGOs in database`);
      
      // Show details of each NGO
      response.data.ngos.forEach((ngo, index) => {
        console.log(`\nNGO ${index + 1}:`);
        console.log(`  Name: ${ngo.name}`);
        console.log(`  Type: ${ngo.ngoType}`);
        console.log(`  Location: ${ngo.lat}, ${ngo.lng}`);
        console.log(`  Services: ${ngo.services.join(', ')}`);
        console.log(`  Contact: ${ngo.contact}`);
        console.log(`  ID Type: ${typeof ngo.id} (${ngo.id})`);
      });
    } else {
      console.log('❌ API returned success: false');
    }
    
  } catch (error) {
    console.error('❌ Error testing NGOs API:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

// Run the test
testNGOsAPI();
