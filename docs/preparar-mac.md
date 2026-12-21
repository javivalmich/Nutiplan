# Trabajar en el Mac o en el Windows indistintamente

GitHub es la copia de referencia. Ningún ordenador necesita que el otro esté encendido.

## Preparar el Mac (una sola vez)

1. Herramientas: `git` (`xcode-select --install`), Node 24 (el de `.nvmrc`; de nodejs.org o con `nvm install`) y `gh` (cli.github.com).
2. Entrar en GitHub, clonar e instalar:

   ```bash
   gh auth login
   gh auth setup-git
   git clone https://github.com/javivalmich/Nutiplan.git ~/Nutiplan
   cd ~/Nutiplan
   npm ci
   ```

   No copiar la carpeta del Windows ni su `node_modules`: lleva binarios de Windows.
3. Nombre y correo de los commits, los mismos que en el Windows: `git config --global user.name` y `git config --global user.email`.
4. Crear `~/Nutiplan/.env.local` con `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (los valores del `.env.local` del Windows o del panel de Supabase). Nunca se sube.
5. Comprobar: `npm run build`, `npm test` y `npm run dev`. Sin `.env.local`, `pdb.characterization.test.js` no carga («supabaseUrl is required»). `npm run lint` ya da errores antiguos.

## Lo que no está en GitHub

El repositorio es público. Lo privado está en OneDrive, `Nutiplan/para-el-mac/` (copia del 2026-12-21):

| Archivo | Qué es |
|---|---|
| `ramas-privadas.bundle` | Las ramas que se decidió no subir (`scripts/banco/ESTADO.md`) y el stash antiguo |
| `memoria-claude.tar.gz` | La memoria de Claude Code del proyecto |
| `archivos-ignorados.tar.gz` | `analysis/`, `scripts/diag/` y otros archivos que git ignora |
| `fase7-materiales.tar.gz` | Materiales de la Fase 7 (sin `node_modules`) |

Solo hace falta si se va a trabajar con ello. Con OneDrive en el Mac, o descargando la carpeta de onedrive.com, y `P` como ruta de esa carpeta, desde `~/Nutiplan`:

```bash
git fetch "$P/ramas-privadas.bundle" 'refs/heads/*:refs/privado/*' 'refs/stash:refs/privado/stash'
tar -xzf "$P/archivos-ignorados.tar.gz"
tar -xzf "$P/fase7-materiales.tar.gz" -C ~
D=~/.claude/projects/$(pwd | tr '/' '-'); mkdir -p "$D"; tar -xzf "$P/memoria-claude.tar.gz" -C "$D"
```

Las ramas privadas quedan en `refs/privado/`, no como ramas normales, para que un `git push` no las publique. **No se suben a este repositorio.** Si se cambian en un ordenador, hay que rehacer el bundle.

El historial de conversaciones de Claude Code no se pasa: el relevo entre ordenadores es `scripts/banco/ESTADO.md`.

## Cambiar de ordenador

Antes de dejar uno: commit y push de la rama, y `ESTADO.md` al día.

```bash
git status
git push -u origin HEAD
```

Al empezar en el otro:

```bash
git fetch --prune
git switch <rama>
git pull --ff-only
npm ci
```

`npm ci` solo si ha cambiado `package-lock.json`. Si `git pull --ff-only` falla, hay trabajo en los dos lados: parar y mirarlo, sin forzar.
