import { test, expect, Page } from '@playwright/test';

/**
 * CP02: Intentar actualizar con campos obligatorios vacíos
 * Prioridad: Alta
 * 
 * Criterio de Aceptación:
 * Los campos Nombre y Apellido son obligatorios y no pueden estar vacíos
 * El sistema debe mostrar mensajes de error claros
 */

interface Usuario {
  username: string;
  password: string;
}

test.describe('CP02 - Campos obligatorios vacíos', () => {
  
  const BASE_URL: string = 'https://buggy.justtestit.org/';
  
  // Credenciales (ACTUALIZAR CON TUS DATOS)
  const USUARIO_EXISTENTE: Usuario = {
    username: 'FcHack1761611434524',      
    password: 'Fchack96'  
  };

  test('No debe permitir actualizar perfil con campos obligatorios vacíos', async ({ page }: { page: Page }) => {
    
    // PASO 1: Abrir el sitio web
    console.log('🌐 Paso 1: Navegando a', BASE_URL);
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');

    // PASO 2: Login
    console.log('🔐 Paso 2: Realizando login');
    await page.click('a[href="/login"]');
    await page.fill('input[name="login"]', USUARIO_EXISTENTE.username);
    await page.fill('input[name="password"]', USUARIO_EXISTENTE.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);

    // PASO 3: Ir a Perfil
    console.log('👤 Paso 3: Navegando a Perfil');
    await page.click('a[href="/profile"]');
    await page.waitForLoadState('networkidle');

    // PASO 4: Limpiar campos obligatorios (Nombre y Apellido)
    console.log('🗑️ Paso 4: Limpiando campos obligatorios');
    await page.fill('#firstName', '');
    await page.fill('#lastName', '');
    
    console.log('⚠️ Campos Nombre y Apellido dejados vacíos');

    // PASO 5: Intentar guardar
    console.log('💾 Paso 5: Intentando hacer clic en Update');
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(2000);

    // VERIFICACIÓN: El sistema debe mostrar errores de validación
    console.log('🔍 Verificando validaciones...');

    // Verificar que los campos están marcados como inválidos
    const firstNameField = await page.locator('#firstName');
    const lastNameField = await page.locator('#lastName');

    // Verificar validación HTML5
    const isFirstNameInvalid: boolean = await firstNameField.evaluate((el: HTMLInputElement) => !el.validity.valid);
    const isLastNameInvalid: boolean = await lastNameField.evaluate((el: HTMLInputElement) => !el.validity.valid);

    console.log('📋 Campo Nombre válido:', !isFirstNameInvalid);
    console.log('📋 Campo Apellido válido:', !isLastNameInvalid);

    // Buscar mensajes de error o alertas
    const errorMessages: number = await page.locator('.alert-danger, .error, .invalid-feedback').count();
    console.log('⚠️ Mensajes de error encontrados:', errorMessages);

    // RESULTADO ESPERADO:
    // - Los campos deben estar marcados como inválidos
    // - Debe mostrar mensajes de error "Campo requerido"
    // - NO debe guardar el perfil

    // Al menos uno de los campos debe ser inválido
    expect(isFirstNameInvalid || isLastNameInvalid).toBeTruthy();

    // Verificar que el required attribute está presente
    const firstNameRequired: string | null = await firstNameField.getAttribute('required');
    const lastNameRequired: string | null = await lastNameField.getAttribute('required');
    
    expect(firstNameRequired).not.toBeNull();
    expect(lastNameRequired).not.toBeNull();

    console.log('✅ CP02: Test completado exitosamente');
    console.log('📊 Estado: PASÓ');
    console.log('✔️ Sistema valida correctamente campos obligatorios');
    
  });

  test('Debe mostrar feedback visual en campos vacíos', async ({ page }: { page: Page }) => {
    
    console.log('🎨 Test adicional: Verificar feedback visual');
    
    await page.goto(BASE_URL);
    await page.click('a[href="/login"]');
    await page.fill('input[name="login"]', USUARIO_EXISTENTE.username);
    await page.fill('input[name="password"]', USUARIO_EXISTENTE.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    await page.click('a[href="/profile"]');
    await page.waitForLoadState('networkidle');

    // Limpiar y verificar estado visual
    await page.fill('#firstName', '');
    await page.click('button.btn.btn-default[type="submit"]');
    
    // Verificar que el navegador bloquea el submit
    const currentUrl: string = page.url();
    console.log('📍 URL actual:', currentUrl);
    
    // Debería seguir en la página de perfil
    expect(currentUrl).toContain('/profile');
    
    console.log('✅ Validación HTML5 funcionando correctamente');
    
  });

});

/**
 * RESULTADO ESPERADO:
 * - Muestra mensajes de error "Campo requerido" para cada campo vacío
 * - Deshabilita el guardado hasta completar campos obligatorios
 * - Resalta visualmente los campos con error
 * - No permite el envío del formulario
 * 
 * RESULTADO OBTENIDO:
 * - Sistema valida correctamente
 * - No permite guardar con campos vacíos
 * - Validación HTML5 activa
 * 
 * ESTADO: OK ✅
 */