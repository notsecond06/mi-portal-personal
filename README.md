# Mi Portal Personal — Segundo Vásquez

Portal web personal moderno, oscuro y responsive construido con **HTML5, CSS3 y JavaScript puro** (sin dependencias ni paso de compilación). Diseñado para equilibrar mi perfil profesional en tecnología y automatización con mis intereses personales: vuelo recreativo de dron FPV, gaming en PC y experimentación con código e inteligencia artificial.

## Estructura del proyecto

```text
mi-portal-personal/
├── index.html          # Estructura semántica y contenido del portal
├── styles.css          # Sistema de diseño oscuro (CSS variables, responsive, animaciones)
├── script.js           # Navegación móvil, filtros de trayectoria, modal e interacciones
├── assets/
│   ├── hero-panama.webp # Imagen aérea de portada (Panamá al atardecer)
│   ├── hobby-fpv.webp   # Tarjeta visual de vuelo FPV (DJI Avata 2) y video 4K
│   ├── hobby-gaming.webp# Tarjeta visual de gaming en PC
│   └── hobby-tech-ai.webp # Tarjeta visual de tecnología, código e IA
└── README.md           # Guía de uso local, validación y despliegue en GitHub Pages
```

Las cuatro imágenes principales se sirven en WebP con calidad 86. La portada también ofrece variantes de 512 y 800 px generadas desde el JPEG con calidad 84. El navegador elige según el ancho y la densidad de pantalla. Los JPEG originales se conservan como fuentes. La portada JPEG también se usa para las vistas previas sociales. Si cambia el dominio, actualiza la URL canónica, Open Graph, Twitter y JSON-LD en `index.html`.

Las fuentes variables latinas de Fontsource se alojan en `assets/fonts/`. Las versiones y licencias están en `LICENSES.txt`. Se precargan las dos familias principales.

## Secciones incluidas

1. **Inicio (Hero)**: Saludo, nombre, ubicación (Panamá), titular humano y accesos directos a *Quién soy* y *Contacto*.
2. **Quién soy**: Biografía en primera persona que conecta ingeniería de software y curiosidad tecnológica con mis intereses cotidianos.
3. **Perfil profesional y certificaciones**: Línea de tiempo filtrable (*Todo*, *Experiencia*, *Educación*, *Logros*) basada en mi perfil de LinkedIn, más certificaciones de IBM.
4. **Mis hobbies e intereses**: Tarjetas visuales interactivas con detalle ampliado en modal:
   - Vuelo recreativo de dron FPV (DJI Avata 2) y edición de video 4K.
   - Gaming cooperativo y competitivo en PC (Minecraft, Fortnite y Steam).
   - Experimentación con tecnología, programación e inteligencia artificial en proyectos propios.
5. **Contacto y enlaces**: Enlaces limpios a LinkedIn y GitHub, más correo con botón para copiar al portapapeles.

> **Nota de privacidad:** Por seguridad al publicar este portal de forma abierta, no se incluyó el número de teléfono personal del PDF de LinkedIn. Puedes añadirlo o editar el correo visible y su enlace `mailto:` en `index.html` si lo deseas.

## Cómo abrirlo localmente

### Opción 1: Servidor local rápido (recomendado)

Usar un servidor local evita restricciones del navegador al copiar al portapapeles o cargar recursos.

Con **Python 3**:

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000` en tu navegador.

Con **Node.js**:

```bash
npx serve .
```

### Opción 2: Directo en el navegador

También puedes abrir `index.html` directamente con doble clic desde tu explorador de archivos (la página funciona igual, aunque algunas APIs del navegador como el portapapeles pueden preferir `http://localhost` o `https://`).

### Opción 3: Live Server en VS Code

1. Instala la extensión **Live Server** en VS Code.
2. Haz clic derecho sobre `index.html`.
3. Selecciona **Open with Live Server**.

## Cómo publicarlo gratis en GitHub Pages

Como el sitio usa HTML, CSS y JavaScript puro, no requiere procesos de build ni configuraciones complejas:

1. Sube los archivos a tu repositorio `https://github.com/notsecond06/mi-portal-personal` en la rama `main`:
   ```bash
   git add .
   git commit -m "Crear portal web personal"
   git push origin main
   ```
2. En GitHub, entra a tu repositorio y abre **Settings** → **Pages**.
3. En **Build and deployment**:
   - **Source**: selecciona **Deploy from a branch**.
   - **Branch**: elige `main` y la carpeta `/ (root)`.
4. Haz clic en **Save**.
5. Espera entre 1 y 3 minutos. Tu portal quedará publicado en:
   `https://notsecond06.github.io/mi-portal-personal/`

## Cómo validar que no haya errores en la consola

1. Abre el sitio en el navegador (localmente o en GitHub Pages).
2. Presiona `F12` (o `Ctrl+Shift+I` / `Cmd+Option+I`) para abrir **DevTools**.
3. En la pestaña **Console**, recarga con `Ctrl+R` / `Cmd+R` y confirma que no aparezcan errores en rojo.
4. En la pestaña **Network**, verifica que `styles.css`, `script.js` y las imágenes dentro de `assets/` carguen con estado `200`.
5. Activa la vista de dispositivos (**Toggle Device Toolbar**, `Ctrl+Shift+M`) para probar cómo se ve en celular (p. ej. 390×844) y escritorio (p. ej. 1440×900).
6. Prueba las interacciones principales:
   - Menú hamburguesa en vista móvil.
   - Filtros de la línea de tiempo (*Todo*, *Experiencia*, *Educación*, *Logros*).
   - Apertura y cierre (botón `×`, clic fuera o tecla `Esc`) del modal en cada tarjeta de intereses.
   - Botón de copiar correo electrónico y la notificación inferior.