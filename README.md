# Balanza Abierta

Una app para tu balanza Bluetooth que puedes cambiar a tu gusto con ChatGPT, Claude, Codex o la IA que uses.

- Guarda tu peso, tu historial y tu meta en tu propio teléfono.
- Sin cuenta, sin anuncios y sin pagos.
- Toda la app está en un solo archivo: `index.html`.

## Qué funciona en cada equipo

| Equipo | Leer la balanza por Bluetooth | Anotar a mano, historial y gráfico |
|---|---|---|
| Android con Chrome | Sí, si la balanza usa el estándar Bluetooth o ya tiene conector | Sí |
| Computador con Chrome o Edge | Igual que en Android | Sí |
| iPhone y iPad | No, el navegador no lo permite | Sí |

### Balanzas

| Balanza | Estado |
|---|---|
| Estándar Bluetooth (servicios 181D y 181B) | Conector incluido, comprobado con mensajes de prueba |
| Otras marcas | Se agregan con la IA a partir del registro de Ajustes |

## Usarla

Abre https://southiagopontes.github.io/balanza-abierta/ en tu teléfono y elige **Agregar a pantalla de inicio**.

### Tener tu propia dirección

Para usar tu versión con Bluetooth necesitas una dirección `https`. La forma gratuita es GitHub Pages:

1. Crea una copia de este proyecto con **Fork**.
2. En tu copia entra a **Settings > Pages**, elige la rama `main` y guarda.
3. Abre en tu teléfono la dirección que aparece.

Para anotar a mano basta con abrir `index.html`.

## Hacerla tuya con una IA

1. Sube `index.html` a tu IA.
2. En la app abre **Mi app** y copia una instrucción. Hay para cambiar nombre y colores, agregar una meta con fecha, anotar medidas y preparar un resumen.
3. Pide el cambio, abre el archivo que te devuelva y reemplaza el tuyo.

### Si tu balanza se conecta y no muestra el peso

1. En **Hoy** toca **Leer de la balanza**, elígela y súbete.
2. Anota el número exacto que muestra la pantalla.
3. En **Mi app** abre **Enseñarle a leer mi balanza**. La instrucción ya incluye lo que envió tu balanza.
4. Repite con dos pesos distintos. Con dos números la IA comprueba mejor su respuesta.

Algunas balanzas no se conectan: solo anuncian el peso al aire. En Chrome para Android eso exige activar `chrome://flags/#enable-experimental-web-platform-features`.

## Comprobar que todo sigue bien

Con Node instalado:

```
node --test
```

## Privacidad

Los datos quedan en el navegador de tu teléfono y la app no los envía a ningún lugar. Si pegas tu registro o tu planilla en una IA, ese servicio sí los recibe.

No es un dispositivo médico.

Licencia MIT.
