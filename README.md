# Gotei Code - Web Design & Development — Portfolio

Portfolio profesional creado con **TypeScript + React + MUI (Material UI)** y **Vite**, listo para publicarse gratis en **GitHub Pages**.

## Qué incluye
- **Hero** con presentación de `Gotei Code - Web Design & Development` como programador vibecoder y resumen ejecutivo.
- **Servicios 100% personalizados**: análisis de requerimientos, desarrollo web a medida, mantenimiento mensual y correcciones, administración de correos corporativos y backups diarios.
- **Proyectos finalizados**: `cebymlab.com.ar` (Laboratorio CEBYM) y `rutaligera.com` (Ruta Ligera), con vista previa interactiva que lleva directo a cada sitio web.
- **Por qué TypeScript + React + MUI**: explicación clara del significado y beneficios concretos para empresas.
- **Metodología de trabajo**: flujo estructurado (`PO → UX → DBA → Dev → Guardian`) y estándares de calidad y seguridad basados en `web-designer-kit`.
- **Formación académica**: Escuela Da Vinci (Analista en Sistemas, en curso) e IES Santa Fe (Desarrollo de Software, 1 año cursado).
- **Tema claro / oscuro** integrado desde un theme centralizado en MUI.

## Cómo editar tus datos de contacto
Todo el contenido editable (nombre, proyectos, email, GitHub, LinkedIn) está centralizado en:

```text
src/data/portfolio.ts
```

Reemplazá los valores en `CONTACT_LINKS` por tus enlaces reales antes de publicar.

## Cómo ejecutar en local
```bash
npm install
npm run dev
```

Para validar tipos y compilar la versión de producción:
```bash
npm run build
```

## Cómo publicarlo GRATIS en GitHub Pages
1. Creá un repositorio en GitHub (por ejemplo `effix-portfolio` o `tu-usuario.github.io`).
2. Subí este proyecto a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: initial Gotei Code portfolio"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git push -u origin main
   ```
3. En GitHub, entrá a **Settings → Pages**.
4. En **Build and deployment → Source**, seleccioná **GitHub Actions**.
5. Cada vez que hagas `push` a `main`, el workflow `.github/workflows/deploy.yml` compila y publica automáticamente el sitio.

> Nota: `vite.config.ts` usa `base: './'`, así que funciona tanto en `https://TU-USUARIO.github.io/` como en `https://TU-USUARIO.github.io/TU-REPO/` sin cambiar configuración.
