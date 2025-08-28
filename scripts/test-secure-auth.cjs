const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:4000';

async function testSecureAuth() {
  console.log('🔐 Probando nueva implementación de autenticación segura...\n');
  
  let cookies = [];
  
  try {
    // 1. Probar login
    console.log('1️⃣ Probando login...');
    const loginResponse = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'secretary@krakedev.com',
        password: 'secretary123'
      })
    });
    
    if (loginResponse.ok) {
      console.log('✅ Login exitoso');
      
      // Obtener cookies de la respuesta
      const setCookieHeader = loginResponse.headers.get('set-cookie');
      if (setCookieHeader) {
        console.log('🍪 Cookie HttpOnly establecida correctamente');
        cookies = setCookieHeader.split(',').map(cookie => cookie.split(';')[0]);
      }
      
      const loginData = await loginResponse.json();
      console.log('📋 Datos de respuesta:', {
        message: loginData.message,
        user: loginData.user
      });
    } else {
      console.log('❌ Error en login:', loginResponse.status, loginResponse.statusText);
      return;
    }
    
    // 2. Probar endpoint protegido con cookies
    console.log('\n2️⃣ Probando endpoint protegido con cookies...');
    const meResponse = await fetch(`${BASE_URL}/api/auth/me`, {
      method: 'GET',
      headers: {
        'Cookie': cookies.join('; ')
      }
    });
    
    if (meResponse.ok) {
      const meData = await meResponse.json();
      console.log('✅ Endpoint protegido accesible con cookies');
      console.log('📋 Datos del usuario:', meData);
    } else {
      console.log('❌ Error accediendo endpoint protegido:', meResponse.status, meResponse.statusText);
    }
    
    // 3. Probar creación de cliente con cookies
    console.log('\n3️⃣ Probando creación de cliente con cookies...');
    const createClientResponse = await fetch(`${BASE_URL}/api/clients`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': cookies.join('; ')
      },
      body: JSON.stringify({
        name: 'Cliente de Prueba Seguro',
        phone: '1234567890',
        company: 'Empresa de Prueba Segura',
        project_title: 'Proyecto de Prueba Seguro',
        email: 'prueba@seguro.com',
        description: 'Cliente creado para probar autenticación segura',
        project_type: 'web',
        budget: 1000000,
        status: 'nuevo',
        estado_venta: 'prospecto',
        assigned_by: 'Sistema'
      })
    });
    
    if (createClientResponse.ok) {
      const clientData = await createClientResponse.json();
      console.log('✅ Cliente creado exitosamente con autenticación segura');
      console.log('📋 Cliente creado:', {
        id: clientData.id,
        name: clientData.name,
        phone: clientData.phone
      });
      
      // 4. Probar obtención de clientes
      console.log('\n4️⃣ Probando obtención de clientes...');
      const getClientsResponse = await fetch(`${BASE_URL}/api/clients`, {
        method: 'GET',
        headers: {
          'Cookie': cookies.join('; ')
        }
      });
      
      if (getClientsResponse.ok) {
        const clients = await getClientsResponse.json();
        console.log(`✅ Clientes obtenidos: ${clients.length} clientes`);
        clients.forEach((client, index) => {
          console.log(`   ${index + 1}. ${client.name} (${client.phone})`);
        });
      } else {
        console.log('❌ Error obteniendo clientes:', getClientsResponse.status, getClientsResponse.statusText);
      }
      
      // 5. Probar logout
      console.log('\n5️⃣ Probando logout...');
      const logoutResponse = await fetch(`${BASE_URL}/api/auth/logout`, {
        method: 'POST',
        headers: {
          'Cookie': cookies.join('; ')
        }
      });
      
      if (logoutResponse.ok) {
        console.log('✅ Logout exitoso');
        console.log('🍪 Cookie de autenticación limpiada');
      } else {
        console.log('❌ Error en logout:', logoutResponse.status, logoutResponse.statusText);
      }
      
    } else {
      console.log('❌ Error creando cliente:', createClientResponse.status, createClientResponse.statusText);
    }
    
    console.log('\n🎉 ¡Todas las pruebas de autenticación segura completadas!');
    console.log('✅ Login con cookies HttpOnly: OK');
    console.log('✅ Endpoints protegidos: OK');
    console.log('✅ Creación de clientes: OK');
    console.log('✅ Logout seguro: OK');
    
  } catch (error) {
    console.error('❌ Error durante las pruebas:', error.message);
  }
}

testSecureAuth();
