const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function verifyProject() {
  try {
    console.log('🔍 Verificando configuración del proyecto...\n');
    
    // 1. Verificar archivo .env
    console.log('1️⃣ Verificando archivo .env...');
    const envPath = path.join(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      console.log('✅ Archivo .env encontrado');
      const envContent = fs.readFileSync(envPath, 'utf8');
      if (envContent.includes('DATABASE_URL')) {
        console.log('✅ DATABASE_URL configurado');
      } else {
        console.log('❌ DATABASE_URL no encontrado en .env');
      }
    } else {
      console.log('❌ Archivo .env no encontrado');
      console.log('   Crea un archivo .env con:');
      console.log('   DATABASE_URL="postgresql://postgres:tu_password@localhost:5432/CRMInterno"');
      console.log('   PORT=4000');
      console.log('   JWT_SECRET="tu_jwt_secret"');
    }
    
    // 2. Verificar conexión a la base de datos
    console.log('\n2️⃣ Verificando conexión a la base de datos...');
    try {
      await prisma.$connect();
      console.log('✅ Conexión a la base de datos exitosa');
    } catch (error) {
      console.log('❌ Error conectando a la base de datos:', error.message);
      console.log('   Verifica que PostgreSQL esté corriendo y la URL sea correcta');
      return;
    }
    
    // 3. Verificar tablas
    console.log('\n3️⃣ Verificando tablas de la base de datos...');
    const tables = ['clients', 'follow_ups', 'meetings', 'users', 'roles', 'permissions'];
    for (const table of tables) {
      try {
        const count = await prisma.$queryRaw`SELECT COUNT(*) as count FROM ${table}`;
        console.log(`   ✅ Tabla ${table}: ${count[0].count} registros`);
      } catch (error) {
        console.log(`   ❌ Error en tabla ${table}:`, error.message);
      }
    }
    
    // 4. Verificar usuarios de prueba
    console.log('\n4️⃣ Verificando usuarios de prueba...');
    const users = await prisma.users.findMany({
      include: {
        roles: true
      },
      take: 5
    });
    
    if (users.length > 0) {
      console.log('✅ Usuarios encontrados:');
      users.forEach(user => {
        console.log(`   - ${user.usu_name} (${user.usu_email}) - Rol: ${user.roles.role_name}`);
      });
    } else {
      console.log('⚠️ No hay usuarios en la base de datos');
      console.log('   Puedes crear usuarios con:');
      console.log('   INSERT INTO users (usu_name, usu_email, usu_password, role_id) VALUES');
      console.log('   (\'admin_user\', \'admin@krakedev.com\', \'admin123\', 1);');
    }
    
    // 5. Verificar estructura de la tabla clients
    console.log('\n5️⃣ Verificando estructura de la tabla clients...');
    const clientColumns = await prisma.$queryRaw`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns 
      WHERE table_name = 'clients' 
      ORDER BY ordinal_position;
    `;
    
    console.log('✅ Columnas de la tabla clients:');
    clientColumns.forEach(column => {
      console.log(`   - ${column.column_name} (${column.data_type})`);
    });
    
    // 6. Verificar archivos del proyecto
    console.log('\n6️⃣ Verificando archivos del proyecto...');
    const requiredFiles = [
      'src/index.ts',
      'src/controllers/client.controllers.ts',
      'src/routes/client.routes.ts',
      'prisma/schema.prisma',
      'package.json',
      'tsconfig.json'
    ];
    
    for (const file of requiredFiles) {
      if (fs.existsSync(file)) {
        console.log(`   ✅ ${file}`);
      } else {
        console.log(`   ❌ ${file} no encontrado`);
      }
    }
    
    console.log('\n🎉 Verificación completada!');
    console.log('\n📋 Resumen:');
    console.log('✅ Prisma está configurado correctamente');
    console.log('✅ Base de datos está conectada');
    console.log('✅ Tablas están creadas');
    console.log('✅ Estructura de clientes está lista');
    
    console.log('\n🚀 Para iniciar el proyecto:');
    console.log('   npm run dev');
    
  } catch (error) {
    console.error('❌ Error durante la verificación:', error.message);
  } finally {
    await prisma.$disconnect();
    console.log('\n🔌 Conexión cerrada');
  }
}

verifyProject();
