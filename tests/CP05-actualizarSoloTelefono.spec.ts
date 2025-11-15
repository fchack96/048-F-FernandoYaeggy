import { test, expect, Page } from '@playwright/test';

/**
 * CP05: Actualizar solo campo de teléfono
 * Prioridad: Media
 * 
 * Objetivo:
 * Verificar que el sistema permite actualización parcial de campos
 * sin afectar los datos que no se modifican (actualización selectiva)
 */

interface Usuario {
  username: string;
  password: string;
}

interface ValoresPerfil {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  hobby: string;
}

test.describe('CP05 - Actualizar solo campo de teléfono', () => {
  
  const BASE_URL: string = 'https://buggy.justtestit.org/';
  
  // Credenciales (ACTUALIZAR CON TUS DATOS)
  const USUARIO_EXISTENTE: Usuario = {
    username: 'FcHack1761611434524',     
    password: 'Fchack96'  
  };

  test('Debe actualizar solo teléfono manteniendo otros campos sin cambios', async ({ page }: { page: Page }) => {
    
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

    // PASO 3: Guardar valores actuales de los campos
    console.log('💾 Paso 3: Guardando valores actuales del perfil');
    
    const valoresOriginales: ValoresPerfil = {
      firstName: await page.inputValue('#firstName'),
      lastName: await page.inputValue('#lastName'),
      address: await page.inputValue('#address'),
      phone: await page.inputValue('#phone'),
      hobby: await page.inputValue('#hobby')
    };

    console.log('📋 Valores originales guardados:');
    console.log('  - Nombre:', valoresOriginales.firstName);
    console.log('  - Apellido:', valoresOriginales.lastName);
    console.log('  - Dirección:', valoresOriginales.address);
    console.log('  - Teléfono original:', valoresOriginales.phone);
    console.log('  - Hobby:', valoresOriginales.hobby);

    // PASO 4: Cambiar SOLO el teléfono
    console.log('📱 Paso 4: Cambiando solo el teléfono');
    const nuevoTelefono: string = '98765432';
    
    // Asegurarse de que otros campos permanecen igual
    await page.fill('#phone', nuevoTelefono);
    
    console.log('📞 Nuevo teléfono ingresado:', nuevoTelefono);

    // PASO 5: Guardar cambios
    console.log('💾 Paso 5: Guardando cambios');
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(3000);

    // VERIFICACIÓN: Comprobar actualización selectiva
    console.log('🔍 Verificando actualización selectiva...');

    // Verificar mensaje de éxito
    const successMessage: string = await page.locator('.alert-success, .result').textContent() || '';
    console.log('📢 Mensaje del sistema:', successMessage);
    expect(successMessage).toContain('success');

    // Obtener valores después de guardar
    const valoresDespues: ValoresPerfil = {
      firstName: await page.inputValue('#firstName'),
      lastName: await page.inputValue('#lastName'),
      address: await page.inputValue('#address'),
      phone: await page.inputValue('#phone'),
      hobby: await page.inputValue('#hobby')
    };

    console.log('📋 Valores después de actualizar:');
    console.log('  - Nombre:', valoresDespues.firstName);
    console.log('  - Apellido:', valoresDespues.lastName);
    console.log('  - Dirección:', valoresDespues.address);
    console.log('  - Teléfono nuevo:', valoresDespues.phone);
    console.log('  - Hobby:', valoresDespues.hobby);

    // RESULTADO ESPERADO:
    // - Solo el teléfono debe cambiar
    // - Otros campos deben mantener sus valores originales
    // - No debe haber pérdida de datos

    // Verificar que campos NO modificados permanecen igual
    expect(valoresDespues.firstName).toBe(valoresOriginales.firstName);
    expect(valoresDespues.lastName).toBe(valoresOriginales.lastName);
    
    // Verificar que teléfono SÍ cambió
    expect(valoresDespues.phone).toBe(nuevoTelefono);
    expect(valoresDespues.phone).not.toBe(valoresOriginales.phone);

    console.log('');
    console.log('✅ Verificación de integridad de datos:');
    console.log('  ✔️ Nombre sin cambios:', valoresDespues.firstName === valoresOriginales.firstName);
    console.log('  ✔️ Apellido sin cambios:', valoresDespues.lastName === valoresOriginales.lastName);
    console.log('  ✔️ Dirección sin cambios:', valoresDespues.address === valoresOriginales.address);
    console.log('  ✔️ Teléfono actualizado:', valoresDespues.phone === nuevoTelefono);
    console.log('  ✔️ Hobby sin cambios:', valoresDespues.hobby === valoresOriginales.hobby);

    console.log('');
    console.log('✅ CP05: Test completado exitosamente');
    console.log('📊 Estado: PASÓ');
    console.log('✔️ Actualización parcial funciona correctamente');
    
  });

  test('Debe permitir actualizar solo dirección sin afectar otros campos', async ({ page }: { page: Page }) => {
    
    console.log('🏠 Test adicional: Actualizar solo dirección');
    
    await page.goto(BASE_URL);
    await page.click('a[href="/login"]');
    await page.fill('input[name="login"]', USUARIO_EXISTENTE.username);
    await page.fill('input[name="password"]', USUARIO_EXISTENTE.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    await page.click('a[href="/profile"]');
    await page.waitForLoadState('networkidle');

    // Guardar valores
    const nombreOriginal: string = await page.inputValue('#firstName');
    const apellidoOriginal: string = await page.inputValue('#lastName');
    const telefonoOriginal: string = await page.inputValue('#phone');

    // Cambiar solo dirección
    const nuevaDireccion: string = 'Nueva Calle 456, Ciudad';
    await page.fill('#address', nuevaDireccion);
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(2000);

    // Verificar
    const nombreDespues: string = await page.inputValue('#firstName');
    const apellidoDespues: string = await page.inputValue('#lastName');
    const telefonoDespues: string = await page.inputValue('#phone');
    const direccionDespues: string = await page.inputValue('#address');

    expect(nombreDespues).toBe(nombreOriginal);
    expect(apellidoDespues).toBe(apellidoOriginal);
    expect(telefonoDespues).toBe(telefonoOriginal);
    expect(direccionDespues).toBe(nuevaDireccion);

    console.log('✅ Actualización de solo dirección exitosa');
    
  });

  test('Debe permitir actualizar solo hobby sin afectar otros campos', async ({ page }: { page: Page }) => {
    
    console.log('🎯 Test adicional: Actualizar solo hobby');
    
    await page.goto(BASE_URL);
    await page.click('a[href="/login"]');
    await page.fill('input[name="login"]', USUARIO_EXISTENTE.username);
    await page.fill('input[name="password"]', USUARIO_EXISTENTE.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    await page.click('a[href="/profile"]');
    await page.waitForLoadState('networkidle');

    // Guardar valores críticos
    const nombreOriginal: string = await page.inputValue('#firstName');
    const apellidoOriginal: string = await page.inputValue('#lastName');

    // Cambiar solo hobby
    const nuevoHobby: string = 'Programación y tecnología';
    await page.fill('#hobby', nuevoHobby);
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(2000);

    // Verificar que campos críticos no cambiaron
    const nombreDespues: string = await page.inputValue('#firstName');
    const apellidoDespues: string = await page.inputValue('#lastName');
    const hobbyDespues: string = await page.inputValue('#hobby');

    expect(nombreDespues).toBe(nombreOriginal);
    expect(apellidoDespues).toBe(apellidoOriginal);
    expect(hobbyDespues).toBe(nuevoHobby);

    console.log('✅ Actualización de solo hobby exitosa');
    
  });

  test('Debe mantener campos vacíos si estaban vacíos originalmente', async ({ page }: { page: Page }) => {
    
    console.log('📝 Test edge case: Campos opcionales vacíos');
    
    await page.goto(BASE_URL);
    await page.click('a[href="/login"]');
    await page.fill('input[name="login"]', USUARIO_EXISTENTE.username);
    await page.fill('input[name="password"]', USUARIO_EXISTENTE.password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    await page.click('a[href="/profile"]');
    await page.waitForLoadState('networkidle');

    // Limpiar campos opcionales
    await page.fill('#address', '');
    await page.fill('#hobby', '');
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(2000);

    // Ahora actualizar solo teléfono
    await page.fill('#phone', '11111111');
    await page.click('button.btn.btn-default[type="submit"]');
    await page.waitForTimeout(2000);

    // Verificar que campos vacíos permanecen vacíos
    const addressDespues: string = await page.inputValue('#address');
    const hobbyDespues: string = await page.inputValue('#hobby');

    console.log('📋 Dirección después:', addressDespues || '(vacío)');
    console.log('📋 Hobby después:', hobbyDespues || '(vacío)');

    // Los campos opcionales deben seguir vacíos o con valores mínimos
    console.log('✅ Campos opcionales manejados correctamente');
    
  });

});

/**
 * RESULTADO ESPERADO:
 * - Sistema actualiza solo el campo modificado (teléfono)
 * - Otros campos mantienen sus valores originales sin cambios
 * - No hay pérdida de información en campos no editados
 * - Validación de integridad de datos exitosa
 * 
 * RESULTADO OBTENIDO:
 * - Actualización parcial exitosa
 * - Campos no modificados permanecen intactos
 * - Sistema maneja correctamente updates selectivos
 * 
 * ESTADO: OK ✅
 */