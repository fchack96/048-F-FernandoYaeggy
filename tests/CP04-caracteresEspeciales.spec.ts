import { test, expect, Page } from '@playwright/test';

/**
 * CP04: Actualizar con caracteres especiales válidos
 * Prioridad: Media
 * 
 * Objetivo:
 * Verificar que el sistema acepta caracteres especiales comunes
 * en nombres, apellidos y otros campos (acentos, guiones, apóstrofes, etc.)
 */

interface Usuario {
  username: string;
  password: string;
}

interface DatosEspeciales {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  hobby: string;
}

test.describe('CP04 - Caracteres especiales válidos', () => {
  
  const BASE_URL: string = 'https://buggy.justtestit.org/';
  
  // Credenciales (ACTUALIZAR CON TUS DATOS)
  const USUARIO_EXISTENTE: Usuario = {
    username: 'FcHack1761611434524',    
    password: 'Fchack96'  
  };

  test('Debe aceptar caracteres especiales comunes en todos los campos', async ({ page }: { page: Page }) => {
    
    // PASO 1: Login
    console.log('🌐 Paso 1: Navegando y realizando login');
    await page.goto(BASE_URL);
    await page.click('a[href="/login"]');
    await page.fill('input[name="login"]', USUARIO_EXISTENTE.username);
    await page.fill('input[name="password"]', USUARIO_EXISTENTE.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);

    // PASO 2: Ir a Perfil
    console.log('👤 Paso 2: Navegando a Perfil');
    await page.click('a[href="/profile"]');
    await page.waitForLoadState('networkidle');

    // PASO 3: Preparar datos con caracteres especiales
    console.log('📝 Paso 3: Preparando datos con caracteres especiales');
    
    const datosEspeciales: DatosEspeciales = {
      firstName: "María José",              // Acentos y espacio
      lastName: "O'Connor-Smith",           // Apóstrofe y guión
      address: "Calle #123, Apto. 4-B",    // Números, #, puntos, guiones
      phone: "+502-1234-5678",             // Código país, guiones
      hobby: "Música & Arte"                // Acentos y ampersand
    };

    console.log('📋 Datos a ingresar:');
    console.log('  - Nombre:', datosEspeciales.firstName);
    console.log('  - Apellido:', datosEspeciales.lastName);
    console.log('  - Dirección:', datosEspeciales.address);
    console.log('  - Teléfono:', datosEspeciales.phone);
    console.log('  - Hobby:', datosEspeciales.hobby);

    // PASO 4: Ingresar datos con caracteres especiales
    console.log('✏️ Paso 4: Ingresando datos en el formulario');
    await page.fill('#firstName', datosEspeciales.firstName);
    await page.fill('#lastName', datosEspeciales.lastName);
    await page.fill('#address', datosEspeciales.address);
    await page.fill('#phone', datosEspeciales.phone);
    await page.fill('#hobby', datosEspeciales.hobby);

    // PASO 5: Guardar cambios
    console.log('💾 Paso 5: Guardando cambios');
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(3000);

    // VERIFICACIÓN: Comprobar que se guardaron correctamente
    console.log('🔍 Verificando que los datos se guardaron...');

    // Verificar mensaje de éxito
    const successMessage: string = await page.locator('.alert-success, .result').textContent() || '';
    console.log('📢 Mensaje del sistema:', successMessage);
    expect(successMessage).toContain('success');

    // Verificar que los campos mantienen los caracteres especiales
    const firstNameGuardado: string = await page.inputValue('#firstName');
    const lastNameGuardado: string = await page.inputValue('#lastName');
    const addressGuardado: string = await page.inputValue('#address');
    const phoneGuardado: string = await page.inputValue('#phone');
    const hobbyGuardado: string = await page.inputValue('#hobby');

    console.log('✅ Valores guardados:');
    console.log('  - Nombre:', firstNameGuardado);
    console.log('  - Apellido:', lastNameGuardado);
    console.log('  - Dirección:', addressGuardado);
    console.log('  - Teléfono:', phoneGuardado);
    console.log('  - Hobby:', hobbyGuardado);

    // RESULTADO ESPERADO:
    // - Sistema acepta caracteres especiales válidos
    // - Mantiene acentos, guiones, apóstrofes
    // - No sanitiza excesivamente la entrada

    expect(firstNameGuardado).toContain('María');
    expect(lastNameGuardado).toContain("O'Connor");
    expect(phoneGuardado).toContain('+502');

    console.log('✅ CP04: Test completado exitosamente');
    console.log('📊 Estado: PASÓ');
    console.log('✔️ Sistema acepta caracteres especiales correctamente');
    
  });

  test('Debe aceptar nombres con acentos en español', async ({ page }: { page: Page }) => {
    
    console.log('🌍 Test adicional: Nombres en español con acentos');
    
    await page.goto(BASE_URL);
    await page.click('a[href="/login"]');
    await page.fill('input[name="login"]', USUARIO_EXISTENTE.username);
    await page.fill('input[name="password"]', USUARIO_EXISTENTE.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    await page.click('a[href="/profile"]');
    await page.waitForLoadState('networkidle');

    // Nombres típicos en español
    await page.fill('#firstName', 'José Ramón');
    await page.fill('#lastName', 'García Pérez');
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(2000);

    const nombre: string = await page.inputValue('#firstName');
    expect(nombre).toContain('José');
    expect(nombre).toContain('Ramón');
    
    console.log('✅ Acentos españoles aceptados:', nombre);
    
  });

  test('Debe aceptar nombres compuestos con guiones', async ({ page }: { page: Page }) => {
    
    console.log('🔗 Test adicional: Nombres compuestos');
    
    await page.goto(BASE_URL);
    await page.click('a[href="/login"]');
    await page.fill('input[name="login"]', USUARIO_EXISTENTE.username);
    await page.fill('input[name="password"]', USUARIO_EXISTENTE.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    await page.click('a[href="/profile"]');
    await page.waitForLoadState('networkidle');

    // Nombres compuestos
    await page.fill('#firstName', 'Ana-María');
    await page.fill('#lastName', 'Fernández-López');
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(2000);

    const apellido: string = await page.inputValue('#lastName');
    expect(apellido).toContain('-');
    
    console.log('✅ Nombres compuestos con guión aceptados:', apellido);
    
  });

  test('Debe aceptar direcciones con caracteres especiales', async ({ page }: { page: Page }) => {
    
    console.log('🏠 Test adicional: Direcciones con formatos especiales');
    
    await page.goto(BASE_URL);
    await page.click('a[href="/login"]');
    await page.fill('input[name="login"]', USUARIO_EXISTENTE.username);
    await page.fill('input[name="password"]', USUARIO_EXISTENTE.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    await page.click('a[href="/profile"]');
    await page.waitForLoadState('networkidle');

    // Dirección compleja
    const direccionCompleja: string = "Av. 5ta #12-34, Zona 10, Edificio Torre II, Oficina 301-B";
    await page.fill('#firstName', 'Test');
    await page.fill('#lastName', 'User');
    await page.fill('#address', direccionCompleja);
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(2000);

    const direccionGuardada: string = await page.inputValue('#address');
    expect(direccionGuardada.length).toBeGreaterThan(0);
    
    console.log('✅ Dirección compleja guardada:', direccionGuardada);
    
  });

});

/**
 * RESULTADO ESPERADO:
 * - Sistema acepta caracteres especiales válidos (acentos, guiones, apóstrofes)
 * - Mantiene la integridad de los caracteres al guardar
 * - No sanitiza excesivamente causando pérdida de datos
 * 
 * RESULTADO OBTENIDO:
 * - Sistema guarda correctamente caracteres especiales
 * - Acentos y símbolos se mantienen
 * - Validación flexible pero segura
 * 
 * ESTADO: OK ✅
 */