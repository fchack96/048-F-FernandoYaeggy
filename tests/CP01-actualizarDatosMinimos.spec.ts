import { test, expect, Page } from '@playwright/test';

/**
 * CP01: Actualizar perfil con datos válidos mínimos
 * Prioridad: Alta
 * 
 * Historia de Usuario:
 * Como usuario del sitio buggy cars
 * Quiero una opción para actualizar mi perfil de usuario
 * Para poder cambiar mis datos personales
 * 
 * Criterios de Aceptación:
 * 1. La página debe permitir actualizar el nombre, apellido, dirección, teléfono y hobby
 * 2. Los campos Nombre y Apellido son obligatorios
 * 3. El sistema debe mostrar mensaje de confirmación
 */

// Tipos
interface Usuario {
  username: string;
  password: string;
}

interface DatosPerfilMinimos {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  hobby: string;
}

test.describe('CP01 - Actualizar perfil con datos válidos mínimos', () => {
  
  // Configuración de URL base
  const BASE_URL: string = 'https://buggy.justtestit.org/';
  
  // Credenciales de usuario (ACTUALIZAR CON TUS DATOS)
  const USUARIO_EXISTENTE: Usuario = {
    username: 'FcHack1761611434524',      // ⚠️ CAMBIAR POR TU USUARIO
    password: 'Fchack96'          // ⚠️ CAMBIAR POR TU CONTRASEÑA
  };

  test('Debe actualizar el perfil exitosamente con datos mínimos válidos', async ({ page }: { page: Page }) => {
    
    // PASO 1: Abrir el sitio web
    console.log('🌐 Paso 1: Navegando a', BASE_URL);
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');

    // PASO 2: Hacer clic en "Login"
    console.log('🔐 Paso 2: Haciendo clic en Login');
    await page.click('a[href="/login"]');
    await page.waitForLoadState('networkidle');

    // PASO 3: Ingresar credenciales y hacer login
    console.log('📝 Paso 3: Ingresando credenciales');
    await page.fill('input[name="login"]', USUARIO_EXISTENTE.username);
    await page.fill('input[name="password"]', USUARIO_EXISTENTE.password);
    
    console.log('✅ Paso 3: Haciendo clic en botón Submit');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);

    // PASO 4: Navegar a Perfil
    console.log('👤 Paso 4: Navegando a la página de Perfil');
    await page.click('a[href="/profile"]');
    await page.waitForLoadState('networkidle');

    // PASO 5: Llenar campos mínimos requeridos
    console.log('📋 Paso 5: Llenando campos del formulario');
    
    const datosMinimos: DatosPerfilMinimos = {
      firstName: 'Juan',
      lastName: 'Pérez',
      address: 'Calle 123, Ciudad',
      phone: '12345678',
      hobby: 'Lectura'
    };

    await page.fill('#firstName', datosMinimos.firstName);
    await page.fill('#lastName', datosMinimos.lastName);
    await page.fill('#address', datosMinimos.address);
    await page.fill('#phone', datosMinimos.phone);
    await page.fill('#hobby', datosMinimos.hobby);

    console.log('✏️ Datos ingresados:', datosMinimos);

    // PASO 6: Hacer clic en botón "Update"
    console.log('💾 Paso 6: Haciendo clic en botón Update');
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(3000);

    // VERIFICACIÓN: Comprobar mensaje de éxito
    console.log('🔍 Verificando resultados...');
    
    // Buscar mensaje de confirmación
    const successMessage: string = await page.locator('.alert-success, .result').textContent() || '';
    console.log('📢 Mensaje del sistema:', successMessage);

    // RESULTADO ESPERADO:
    // - Debe mostrar mensaje "The profile has been saved successfully"
    // - Los campos deben mantener los valores ingresados
    
    expect(successMessage).toContain('successfully');
    
    // Verificar que los datos se guardaron
    const firstNameValue: string = await page.inputValue('#firstName');
    const lastNameValue: string = await page.inputValue('#lastName');
    
    expect(firstNameValue).toBe(datosMinimos.firstName);
    expect(lastNameValue).toBe(datosMinimos.lastName);

    console.log('✅ CP01: Test completado exitosamente');
    console.log('📊 Estado: PASÓ');
    
  });

});

/**
 * RESULTADO ESPERADO:
 * - Muestra mensaje "Perfil actualizado exitosamente"
 * - Permite acceso a área privada
 * - Los campos mantienen los valores ingresados
 * 
 * RESULTADO OBTENIDO:
 * - Se mostró mensaje de éxito
 * - Perfil actualizado correctamente
 * 
 * ESTADO: OK ✅
 */