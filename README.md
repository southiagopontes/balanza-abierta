# Balanza Abierta

Una app para tu balanza Bluetooth en Android, Windows y Mac, que puedes cambiar a tu gusto con ChatGPT, Claude, Codex o la IA que uses.

- Guarda tu peso, tu historial y tu meta en tu propio equipo.
- Sin cuenta, sin anuncios y sin pagos.
- Toda la app está en un solo archivo: `index.html`.

## Qué funciona en cada equipo

| Equipo | Leer la balanza por Bluetooth | Anotar a mano, historial y gráfico |
|---|---|---|
| Android con Chrome | Sí, si la balanza usa el estándar Bluetooth o ya tiene conector | Sí |
| Windows con Chrome o Edge | Igual que en Android | Sí |
| Mac con Chrome o Edge | Igual que en Android; Safari no lee Bluetooth | Sí |
| iPhone y iPad | No, el navegador no lo permite | Sí |

### Balanzas

| Balanza | Estado |
|---|---|
| Estándar Bluetooth (servicios 181D y 181B) | Conector incluido, comprobado con mensajes de prueba |
| Otras marcas | Se agregan con la IA a partir del registro de Ajustes |

## Usarla

Abre https://southiagopontes.github.io/balanza-abierta/ y toca **Instalar**. Queda con su ícono, abre en su propia ventana y funciona sin internet.

| Equipo | Cómo instalarla |
|---|---|
| Android | En Chrome, botón **Instalar** de la app o menú **⋮ > Agregar a la pantalla principal** |
| Windows | En Chrome o Edge, botón **Instalar** de la app o el ícono de instalar en la barra de direcciones |
| Mac | En Chrome o Edge, igual que en Windows. La primera vez, macOS pide permiso para usar Bluetooth |

Es la misma app en los tres: si la cambias una vez, cambia en todos. Cada equipo guarda sus propios pesos; para pasarlos usa **Descargar planilla** y **Cargar planilla**.

### Tener tu propia dirección

Para usar tu versión con Bluetooth necesitas una dirección `https`. La forma gratuita es GitHub Pages:

1. Crea una copia de este proyecto con **Fork**.
2. En tu copia entra a **Settings > Pages**, elige la rama `main` y guarda.
3. Abre en tu equipo la dirección que aparece.

Para anotar a mano basta con abrir `index.html`.

## Hacerla tuya con una IA

1. Sube `index.html` a tu IA.
2. En la app abre **Mi app** y copia una instrucción. Hay para cambiar nombre y colores, agregar una meta con fecha, anotar medidas, preparar un resumen y hacer un instalador para Windows o Mac.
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

Los datos quedan en el navegador de tu equipo y la app no los envía a ningún lugar. Si pegas tu registro o tu planilla en una IA, ese servicio sí los recibe.

No es un dispositivo médico.

Licencia MIT.
