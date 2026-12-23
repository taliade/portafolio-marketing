# TaliCode — Sitio Web (`talicode.com` / `www.talidecode.com`)
**Talia A. Rodrigues** · Buenos Aires, AR  
taliaraodrigues@gmail.com · https://github.com/taliade/talicode

## Dominio
- Producción: **talicode.com** (`www.talidecode.com`)

## Arquitectura
```text
talicode-main/
├── index.html                  ← Página principal (home) — enlaza a pages/portafolio/index.html
├── pages/
│   ├── portafolio/
│   │   ├── index.html          ← Portafolio de Sistemas de Contenido, Visual y Automatización
│   │   ├── styles.css
│   │   ├── script.js
│   │   └── assets/             ← Videos, carruseles y capturas de casos de estudio
│   ├── servicios.html          ← Servicios + botón "Portafolio" -> portafolio/index.html
│   ├── contacto.html           ← Formulario + contacto
│   ├── ebook.html
│   ├── funnels.html
│   ├── comunidad.html
│   └── producto-bootcamp.html
├── style/
├── js/
├── assets/
└── README.md
```

## Cómo usar
1. Abrí la carpeta en VS Code.
2. Instalá la extensión **Live Server** para previsualizar.
3. En `index.html` y `pages/servicios.html`, el botón de **Portafolio** redirige a `pages/portafolio/index.html`.
