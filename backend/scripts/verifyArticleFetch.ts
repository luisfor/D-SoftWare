import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

async function verifyArticleFetch() {
    try {
        console.log('Listing articles...');
        const listRes = await axios.get(`${API_URL}/articles`);
        const articles = listRes.data;
        console.log(`Found ${articles.length} articles.`);

        if (articles.length > 0) {
            const firstArticle = articles[0];
            const firstId = firstArticle.id;
            console.log(`First Article ID: ${firstId} (Type: ${typeof firstId})`);
            console.log(`First Article Slug: ${firstArticle.slug}`);

            console.log(`Testing fetch by ID Endpoint: ${firstId}...`);
            try {
                // Test NEW explicit ID endpoint
                const detailRes = await axios.get(`${API_URL}/articles/id/${firstId}`);
                console.log('Fetch by ID Endpoint success! Title:', detailRes.data.title);
            } catch (e: any) {
                console.error('Fetch by ID Endpoint failed:', e.message, e.response?.data);
            }

            console.log(`Testing fetch by Slug: ${firstArticle.slug}...`);
            try {
                const slugRes = await axios.get(`${API_URL}/articles/${firstArticle.slug}`);
                console.log('Fetch by Slug success! Title:', slugRes.data.title);
            } catch (e: any) {
                console.error('Fetch by Slug failed:', e.message, e.response?.data);
            }

        } else {
            console.log('No articles found. Creating one...');
            // Create dummy article to test
            try {
                const newArt = await axios.post(`${API_URL}/articles`, {
                    title: 'Test Article ' + Date.now(),
                    content: 'Test content',
                    status: 'published',
                    categoryId: 1 // Assuming 1 exists or is optional? NO, categoryId is verified.
                    // Wait, need auth. Skipping create for now, just logging.
                });
                console.log('Created article:', newArt.data.id);
            } catch (e) {
                console.log('Skipping creation (needs auth)');
            }
        }

    } catch (error: any) {
        console.error('Verification failed:', error.message);
        if (error.response) {
            console.error('Response data:', error.response.data);
        }
    }
}

verifyArticleFetch();
