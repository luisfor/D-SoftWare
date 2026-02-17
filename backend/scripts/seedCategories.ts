import 'dotenv/config';
import { sequelize } from '../src/models';
import Category from '../src/models/Category';

const seedCategories = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected...');

        const categories = [
            { name: 'Infraestructura', slug: 'infraestructura', description: 'Todo sobre servidores, redes y hardware.' },
            { name: 'Desarrollo Web', slug: 'desarrollo-web', description: 'Frontend, Backend, Frameworks y lenguajes.' },
            { name: 'Inteligencia Artificial', slug: 'inteligencia-artificial', description: 'Machine Learning, LLMs y automatización.' },
            { name: 'Ciberseguridad', slug: 'ciberseguridad', description: 'Protección de datos, hacking ético y seguridad.' },
            { name: 'Consultoría', slug: 'consultoria', description: 'Estrategia tecnológica y gestión de proyectos.' },
            { name: 'General', slug: 'general', description: 'Temas varios.' }
        ];

        for (const cat of categories) {
            await Category.findOrCreate({
                where: { slug: cat.slug },
                defaults: cat
            });
        }

        console.log('✅ Categories seeded successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding categories:', error);
        process.exit(1);
    }
};

seedCategories();
