import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

async function testEndpoints() {
    try {
        console.log('Testing /api/categories...');
        const categories = await axios.get(`${API_URL}/categories`);
        console.log('Categories:', categories.status, categories.data);

        console.log('Testing /api/articles/1... (assuming ID 1 exists)');
        try {
            const article = await axios.get(`${API_URL}/articles/1`);
            console.log('Article 1:', article.status, article.data?.title);
        } catch (e: any) {
            console.error('Article 1 failed:', e.message, e.response?.data);
        }

    } catch (error: any) {
        console.error('Test failed:', error.message);
    }
}

testEndpoints();
