# Agenda de Vida

Una agenda personal con forma de juego. Tu personaje vive en una casa en pixel art, camina a cada
habitación (cocina, lavado, pagos, gimnasio, salidas, estudio y tu pieza) y se cambia de look según
lo que va a hacer. Cada tarea completada da puntos; al subir de nivel aparecen objetos nuevos en la
casa, y una escalera al cielo muestra el avance de una meta de ahorro.

![Agenda de Vida](captura.jpg)

## Cómo abrirla

Es un solo archivo. Abre `index.html` en el navegador (no necesita instalar nada ni internet, salvo
para cargar las tipografías de Google Fonts).

## Cómo está hecha

- HTML, CSS y JavaScript sin librerías. Todo el dibujo es SVG en pixel art, hecho con código.
- Los datos se guardan en el propio navegador (`localStorage`). Si se abre dentro de un artefacto de
  Claude, puede guardar la partida en la cuenta (`window.claude`); fuera de ahí lo ignora.
- Respeta «reducir movimiento», tiene modo calmo y sonido opcional (Web Audio).
- Los pagos vencen el último día hábil del mes, con los feriados de Chile.

## Datos de ejemplo

Todo lo que trae al abrirla (tareas, pagos, clientes, nombres) es de ejemplo. Se edita desde el
botón «Editar» de cada lugar.

Proyecto personal de Constanza Flores · 2026.
