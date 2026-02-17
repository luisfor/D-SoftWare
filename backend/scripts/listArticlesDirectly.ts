import Article from '../src/models/Article';
import sequelize from '../src/config/database';

async function listArticles() {
    try {
        await sequelize.authenticate();
        console.log('DB Connection OK.');

        const articles = await Article.findAll();
        console.log(`Found ${articles.length} articles.`);

        articles.forEach(a => {
            console.log(`- ID: ${a.id} | Titulo: ${a.title} | Slug: ${a.slug} | CategoryId: ${a.categoryId}`);
        });

    } catch (error) {
        console.error('Error fetching articles:', error);
    } finally {
        await sequelize.close();
    }
}

listArticles();
