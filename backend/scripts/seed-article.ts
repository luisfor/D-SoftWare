import dotenv from 'dotenv';
import path from 'path';

// Load env vars
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

async function seedArticle() {
    try {
        // Dynamic imports for models
        const { default: sequelize } = await import('../src/config/database');
        await import('../src/models');
        const { default: Article } = await import('../src/models/Article');
        const { default: User } = await import('../src/models/User');

        console.log('🌱 Seeding Article: Next.js 14...');

        // Verify Author exists
        const adminUser = await User.findOne({ where: { email: 'admin@dsoftware.com' } });
        if (!adminUser) {
            console.error('❌ Admin user not found. Run db:seed first.');
            process.exit(1);
        }

        const title = 'El Futuro del Desarrollo Web con Next.js 14';
        const slug = 'el-futuro-del-desarrollo-web-con-nextjs-14';

        // Expert Content
        const content = `
            <h2>La Revolución de los Server Actions</h2>
            <p>Next.js 14 ha marcado un antes y un después en la historia del desarrollo frontend. Con la introducción estable de los <strong>Server Actions</strong>, la línea entre el cliente y el servidor se ha desdibujado de la manera más elegante posible.</p>
            <p>Ya no necesitamos crear endpoints de API manuales para cada pequeña interacción. Ahora, podemos invocar funciones del servidor directamente desde nuestros componentes de React, simplificando drásticamente la arquitectura de nuestras aplicaciones.</p>

            <h2>Turbopack: Velocidad a la Velocidad de la Luz</h2>
            <p>El tiempo de compilación siempre ha sido el cuello de botella de la productividad. <strong>Turbopack</strong>, el sucesor de Webpack escrito en Rust, promete tiempos de inicio hasta 53% más rápidos.</p>
            <ul>
                <li>Reemplazo de módulos en caliente (HMR) instantáneo.</li>
                <li>Arquitectura optimizada para grandes monorepos.</li>
            </ul>

            <h2>Partial Prerendering (PPR)</h2>
            <p>Quizás la característica más emocionante es el Prerenderizado Parcial. Imagina tener la velocidad inicial de un sitio estático, pero con islas de dinamismo que se cargan en paralelo. Next.js 14 hace esto posible, ofreciendo el mejor <em>Time to First Byte</em> (TTFB) sin sacrificar la interactividad.</p>

            <blockquote>
                "Next.js 14 no es solo una actualización, es un cambio de paradigma en cómo construimos para la web."
            </blockquote>

            <p>En <strong>D-Software</strong>, estamos adoptando estos estándares para asegurar que nuestros clientes no solo tengan una web, sino una experiencia digital de vanguardia.</p>
        `;

        const excerpt = 'Descubre cómo Server Actions, Turbopack y Partial Prerendering están redefiniendo la velocidad y la arquitectura web moderna.';
        const coverImage = 'https://assets.vercel.com/image/upload/v1696886932/nextjs/blog/next-14/twitter-card.png'; // Public Next.js 14 image

        // Check if article exists
        const existing = await Article.findOne({ where: { slug } });

        if (existing) {
            console.log('⚠️ Article already exists. Updating...');
            existing.title = title;
            existing.content = content;
            existing.excerpt = excerpt;
            existing.coverImage = coverImage;
            existing.isActive = true;
            existing.authorId = adminUser.id;
            await existing.save();
        } else {
            await Article.create({
                title,
                slug,
                content,
                excerpt,
                coverImage,
                isActive: true,
                authorId: adminUser.id
            });
        }

        console.log('✅ Article seeded successfully.');
        await sequelize.close();
    } catch (error) {
        console.error('❌ Error seeding article:', error);
        process.exit(1);
    }
}

seedArticle();
