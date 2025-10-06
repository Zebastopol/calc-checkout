# Desafío — Calculando el total

Proyecto de práctica para manipular el DOM con **querySelector**, **innerHTML** y eventos **onclick**.

## ¿Qué hace?
Una tarjeta de producto que permite **incrementar/decrementar** la cantidad y **calcula el total** a pagar en función del **precio base**.

## Estructura
```
caliculando-total/
  ├── index.html     # Marca y controles (usa onclick())
  ├── styles.css     # Estilos (mobile-first)
  └── app.js         # Lógica: querySelector, innerHTML, cálculo del total
```

## Cómo usar
1. Descarga el `.zip` y extrae los archivos.
2. Abre `index.html` con tu navegador.
3. Presiona `+` o `−` para cambiar la cantidad. El **Total a pagar** se actualiza de inmediato.

## Relación con los requerimientos

1. **Evento de JavaScript para clic**  
   Los botones `+` y `−` definen `onclick="increment()"` y `onclick="decrement()"` en el HTML.  
2. **querySelector() e innerHTML()**  
   En `app.js`, usamos `document.querySelector` y `getElementById` para obtener nodos y `innerHTML` para escribir el precio, cantidad y total.  
3. **Lógica del total**  
   `total = precioBase * cantidad`. Se recalcula cada vez que cambia la cantidad.  
4. **Botones + y − funcionando**  
   `increment()` suma 1, `decrement()` resta 1 sin permitir valores negativos (deshabilita el botón − en 0).

## Sugerencias de práctica
- Cambiar `precioBase` en `app.js` y observar  resultado.
- Hacer que el mínimo sea 1 en lugar de 0 (pista: inicia `cantidad: 1` y no permitir bajar de 1, así la carta por defecto empeiza con 1 ítem).
- Agregar por ejemplo un **descuento** del 10% si `cantidad >= 10`.
- Reemplazar los `onclick` del HTML por `addEventListener` en JS.

