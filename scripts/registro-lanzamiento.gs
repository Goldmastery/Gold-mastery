/**
 * Guarda en una hoja de Google los registros de limitlessgoldmastery.com/acceso-gratis/
 *
 * Este archivo se pega en Google, no se ejecuta en GitHub:
 *  1. Crea una hoja de cálculo nueva en Google Sheets.
 *  2. Extensiones > Apps Script. Borra lo que haya, pega todo este archivo y guarda.
 *  3. Implementar > Nueva implementación > tipo "Aplicación web".
 *     Ejecutar como: Yo. Quién tiene acceso: Cualquier persona.
 *  4. Autoriza y copia la dirección que termina en /exec.
 *  5. Esa dirección va en registroUrl, dentro de acceso-gratis/index.html.
 *
 * La hoja sigue siendo privada: esta dirección solo permite escribir, nunca leer.
 */
const HOJA = 'Registros';
const COLUMNAS = [
  // [título en la hoja, clave que envía la página, largo máximo]
  ['Nombre', 'nombre', 100],
  ['WhatsApp', 'whatsapp', 25],
  ['Correo', 'correo', 150],
  ['Situación', 'situacion', 100],
  ['Experiencia', 'experiencia', 100],
  ['Qué lo ha frenado', 'freno', 100],
  ['Otro freno', 'freno_detalle', 200],
  ['Usa broker', 'broker', 100],
  ['Cuál broker', 'broker_detalle', 200],
  ['Qué quiere en la llamada', 'llamada', 1000]
];

function doPost(e) {
  const candado = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.sitio) return responder({ ok: true }); // bot: se ignora
    if (!/^[0-9a-f]{32}$/.test(d.id) || !d.nombre || !d.whatsapp || !d.correo || d.permiso !== true) {
      return responder({ ok: false, error: 'datos incompletos' });
    }

    candado.waitLock(20000);
    const hoja = abrirHoja();
    const valores = COLUMNAS.map(([, clave, max]) => String(d[clave] || '').slice(0, max));
    const estado = d.completo === true ? 'Completo' : 'Solo datos';

    // La página envía dos veces: al dejar los datos y al terminar las preguntas.
    // El id hace que la segunda vez se complete la misma fila.
    const ultima = hoja.getLastRow();
    const encontrada = ultima > 1
      ? hoja.getRange(2, 1, ultima - 1, 1).createTextFinder(d.id).matchEntireCell(true).findNext()
      : null;
    const fila = encontrada ? encontrada.getRow() : ultima + 1;
    const fecha = encontrada
      ? hoja.getRange(fila, 2).getDisplayValue()
      : Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd HH:mm');

    const rango = hoja.getRange(fila, 1, 1, COLUMNAS.length + 4);
    rango.setNumberFormat('@'); // todo como texto: conserva el + y evita fórmulas
    rango.setValues([[d.id, fecha, estado, 'Sí'].concat(valores.map(sinFormula))]);
    SpreadsheetApp.flush();
    return responder({ ok: true });
  } catch (err) {
    console.error(err);
    return responder({ ok: false, error: 'no se pudo guardar' });
  } finally {
    candado.releaseLock();
  }
}

function abrirHoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(HOJA);
  if (!hoja) {
    hoja = libro.insertSheet(HOJA);
    hoja.appendRow(['Id', 'Fecha', 'Estado', 'Autoriza contacto'].concat(COLUMNAS.map(c => c[0])));
    hoja.setFrozenRows(1);
    hoja.hideColumns(1);
  }
  return hoja;
}

// Un texto que empiece por = podría ejecutarse como fórmula al exportar la hoja
function sinFormula(v) {
  return /^[=@\t\r]/.test(v) ? "'" + v : v;
}

function responder(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
