// Inventario reproducible. La clasificación de pureza se revisó manualmente.
// Cuenta implementaciones, incluidas funciones flecha y callbacks; no firmas.
const ts = require('typescript');
const fs = require('fs');
const path = require('path');
const raiz = path.resolve(__dirname, '..', 'src');
const filas = [];
function recorrer(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const archivo = path.join(dir, e.name);
    if (e.isDirectory()) return recorrer(archivo);
    if (!archivo.endsWith('.ts')) return;
    const ruta = path.relative(raiz, archivo).replace(/\\/g, '/');
    const fuente = ts.createSourceFile(archivo, fs.readFileSync(archivo, 'utf8'), ts.ScriptTarget.Latest, true);
    function visitar(n) {
      if ((ts.isFunctionDeclaration(n) && n.body) || ts.isArrowFunction(n) || ts.isFunctionExpression(n) || (ts.isMethodDeclaration(n) && n.body) || ts.isConstructorDeclaration(n)) {
        const nombre = ts.isConstructorDeclaration(n) ? 'constructor' : (n.name ? n.name.getText(fuente) : 'callback/flecha');
        const linea = fuente.getLineAndCharacterOfPosition(n.getStart(fuente)).line + 1;
        let pura = ruta.startsWith('dominio/');
        if (ruta === 'infraestructura/exportadorProlog.ts') pura = nombre !== 'exportarHechos';
        if (ruta === 'infraestructura/repositorioArchivo.ts') pura = !['constructor','cargar','guardar'].includes(nombre);
        if (ruta === 'infraestructura/repositorioMemoria.ts') pura = ts.isArrowFunction(n);
        if (ruta === 'aplicacion/gestorTareas.ts') pura = ts.isArrowFunction(n);
        if (ruta === 'ui/vistaTareas.ts') pura = ['formatTask','formatDetalles'].includes(nombre);
        if (ruta === 'ui/entrada.ts') pura = ts.isArrowFunction(n) && n.getText(fuente).includes('trim().toLowerCase()');
        filas.push({ruta,linea,nombre,pura});
      }
      ts.forEachChild(n, visitar);
    }
    visitar(fuente);
  });
}
recorrer(raiz);
filas.forEach(f => console.log(`${f.pura ? 'PURA' : 'NO PURA'} | ${f.ruta}:${f.linea} | ${f.nombre}`));
const puras = filas.filter(f=>f.pura).length;
console.log(`\n${puras}/${filas.length} implementaciones puras: ${(puras * 100 / filas.length).toFixed(1)}%.`);
console.log('Incluye callbacks. No es una prueba automática de pureza ni un acuerdo sobre cómo contará el docente.');
