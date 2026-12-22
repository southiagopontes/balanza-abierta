# Guía para la IA que modifique este proyecto

Quien te lo pide probablemente no programa. Responde en su idioma, haz el cambio completo y explica en pocas líneas cómo probarlo.

## Mapa

Todo está en `index.html`, dividido en bloques numerados:

1. Colores y medidas · 2. Base · 3. Navegación · 4. Ventanilla · 5. Historial · 6. Mi app (estilos)
7. `Motor`: cálculos y Bluetooth, sin tocar la pantalla · 8. Datos · 9. Pantallas · 10. Lectura · 11. Instrucciones para la IA

Es la misma app en Android, Windows y Mac. Desde 64rem de ancho la navegación pasa a la izquierda y Hoy se ve junto a Historial (función `ir`). Prueba cada cambio en ancho 375 y 1280.

`sw.js` permite abrir sin internet. `prueba.test.js` prueba el bloque 7.

## Reglas

- Un solo archivo, sin librerías, sin compilación y sin servidor.
- Los datos no salen del equipo. No agregues cuentas, anuncios ni analítica.
- No cambies la clave `balanza-abierta-v1` ni el formato de `registros` sin convertir los datos existentes.
- Todo cambio de datos pasa por `cambiar()`: parte de lo último guardado y devuelve `false` si no se pudo escribir. Avisa "Guardado" solo si funcionó.
- Escribe texto en la página con `textContent`, nunca con `innerHTML`.
- No inventes medidas. Grasa, agua o músculo se muestran solo si la balanza los envía.
- Conserva el registro a mano: es lo único que funciona en iPhone.
- Colores siempre desde las variables del bloque 1, en claro y oscuro, con contraste de 4,5:1 o más.

## Agregar una balanza

1. Pide el registro de Ajustes y el peso exacto que mostró la pantalla, idealmente de dos pesajes distintos.
2. Busca en los bytes el peso por 10, por 100 y dividido por 0,005, en ambos órdenes de bytes. En los mensajes de anuncio revisa lo mismo.
3. Agrega el conector a `CONECTORES`: `{ nombre, caracteristica: uuid(0xFFF1), leer: v => ({ kg }) }`. Devuelve `null` si el mensaje es corto, parcial o de otro tipo.
4. Suma una prueba en `prueba.test.js` con los bytes reales y ejecuta `node --test`.
5. Si los bytes no alcanzan para estar seguro, dilo y pide otra lectura.
