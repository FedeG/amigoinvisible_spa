# Amigo Invisible 🎄

SPA de React + Vite + Tailwind para sortear el Amigo Invisible de Navidad.
Sin usuarios ni contraseñas: cada persona toca su nombre, confirma, y ve a quién le toca regalarle.

**Sitio publicado:** https://fedeg.github.io/amigoinvisible_spa/

## Cómo funciona

1. En la pantalla principal se listan todos los participantes (con un buscador).
2. Cada persona toca su nombre.
3. Se le pregunta si está segura de ver a quién tiene que regalarle.
4. Si confirma, ve el nombre de la persona a la que le tiene que regalar.
5. El navegador recuerda quién ya abrió su regalo: si intenta abrir el de otra persona, aparece un aviso de "no hagas trampa".

## Estructura del proyecto

```
amigo_invisible/
├── src/
│   ├── App.jsx                  # pantalla principal y flujo
│   ├── main.jsx                 # entrada de React
│   ├── index.css                # Tailwind + animaciones
│   ├── components/
│   │   ├── ParticipantCard.jsx  # botón con el nombre
│   │   ├── ConfirmDialog.jsx    # "¿estás seguro/a?"
│   │   ├── RevealDialog.jsx     # muestra a quién regalarle
│   │   └── CheatDialog.jsx      # aviso antitrampa
│   └── data/
│       └── assignments.json     # participantes (grupos) + asignaciones
├── scripts/
│   └── validate-assignments.mjs # validación del JSON
├── shuffle.py                   # sortea el amigo invisible por grupo
├── .github/workflows/deploy.yml # deploy automático a GitHub Pages
└── ...
```

## Dónde poner tu lista

Toda la configuración está en un único archivo JSON:

```
src/data/assignments.json
```

`participants` es un objeto donde cada clave es el nombre de un grupo y el valor es la lista de integrantes:

```json
{
  "title": "Amigo Invisible",
  "participants": {
    "Alvarez": ["Anush", "Ivonne", "Daniel", "Gustavo"],
    "Gonzalez": ["Graciela", "Federico", "Jorge", "Candela", "Lujan", "Rocio", "Johanna", "Mercedes"]
  },
  "assignments": {
    "Anush": "Daniel",
    "Daniel": "Ivonne"
  }
}
```

- `title`: el título que se muestra arriba (opcional).
- `participants`: los grupos y sus integrantes. Cada grupo sortea su Amigo Invisible por separado (nadie regala a alguien de otro grupo).
- `assignments`: quién regala a quién, en formato plano `{quienRegala: quienRecibe}`. **No hace falta armarlo a mano: lo genera el script de sorteo.**

## Sortear (shuffle)

El script `shuffle.py` lee los grupos de `participants`, sortea un Amigo Invisible válido **dentro de cada grupo** y actualiza `assignments` en el mismo JSON.

Desde la raíz del proyecto:

```bash
python3 shuffle.py
```

Reglas que respeta el sorteo:

- Nadie se regala a sí mismo.
- Cada persona recibe exactamente un regalo (no se repite nadie).
- Los regalos quedan dentro del mismo grupo.
- Arma un único ciclo por grupo (salvo grupos de 2, que se regalan entre sí).

Cada vez que corras `python3 shuffle.py` se vuelve a sortear y se pisa `assignments`.

## Validar la lista

```bash
npm run validate
```

Verifica que el JSON sea consistente: que no haya nombres repetidos entre grupos, que nadie se regale a sí mismo, que nadie reciba dos regalos y que los regalos no crucen de grupo.

## Desarrollo

Requisitos: Node 22 (ver `.nvmrc`) y Python 3.

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # build de producción en dist/
npm run preview   # servir el build de producción
```

## Deploy en GitHub Pages

El sitio se publica automáticamente en:

**https://fedeg.github.io/amigoinvisible_spa/**

Cada push a `main` dispara el workflow `.github/workflows/deploy.yml`, que instala dependencias, compila el proyecto y lo publica en GitHub Pages.

Configuración (una sola vez): en el repo, **Settings → Pages → Build and deployment → Source** debe estar en **GitHub Actions**.
