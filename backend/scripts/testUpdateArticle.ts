import axios from 'axios';
import { z } from 'zod';

const API_URL = 'http://localhost:3001/api';
// Hardcoded token for test (would need real login, but let's try assuming auth disabled or I'll implement login)
// Actually, I need a token.

async function testUpdate() {
    try {
        console.log('Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: 'lcanedo12@gmail.com',
            password: 'securepassword123'
        });
        const token = loginRes.data.token;
        console.log('Login success. Token:', token ? 'Yes' : 'No');

        // Fetch ID 2
        console.log('Fetching Article 2...');
        const art = await axios.get(`${API_URL}/articles/2`);
        console.log('Current ID 2 Title:', art.data.title);

        // Update
        console.log('Updating Article 2...');
        const payload = {
            title: art.data.title + ' Updated',
            content: art.data.content,
            categoryId: art.data.categoryId || 1,
            status: 'published'
        };

        const updateRes = await axios.put(`${API_URL}/articles/2`, payload, {
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log('Update success!', updateRes.data);

    } catch (error: any) {
        console.error('Update failed:', error.message);
        if (error.response) {
            console.log('Status:', error.response.status);
            console.log('Data:', JSON.stringify(error.response.data, null, 2));
        }
    }
}

testUpdate();
