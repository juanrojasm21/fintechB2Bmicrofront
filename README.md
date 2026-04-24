# Fintech B2B — Microfrontends con Webpack Module Federation

Prototipo de **factoring B2B** migrado de SPA monolítica a arquitectura de **microfrontends** con Webpack 5 Module Federation. Soporta tres perfiles de usuario —Proveedor, Factor y Pagador— con integración DIAN simulada y enfoque mobile-first.

## Arquitectura

El proyecto es un monorepo con cinco paquetes independientes:

| Paquete | Rol | Puerto |
|---------|-----|--------|
| `packages/ui-core` | Design system compartido (`@fintech/ui-core`) | — |
| `mf-core` | Shell / Host — orquesta la composición | 3000 |
| `mf-proveedor` | Remote — perfil Proveedor + asistente de oferta | 3001 |
| `mf-factor` | Remote — perfil Factor (dashboard y asignación) | 3002 |
| `mf-pagador` | Remote — perfil Pagador (notificaciones de pago) | 3003 |

La composición ocurre **en el cliente**: el Shell es el único documento HTML entregado al navegador. Los remotos se descargan y montan dinámicamente vía `React.lazy` + `Suspense` cuando el usuario navega a la ruta correspondiente.

La comunicación entre microfrontends usa exclusivamente **DOM CustomEvents** (`fintech:navigate`, `fintech:invoice:offered`, `fintech:invoice:assigned`), sin importaciones directas entre remotos.

## Stack

- **Webpack 5** + **Module Federation** (Host/Remote)
- **React 18** + **TypeScript**
- **React Router v6** (routing centralizado en el Shell)
- **Patrón Flux** por dominio (`providerStore`, `factorStore`, `payerStore`)
- **TanStack Query v5** (`useMutation` para operaciones asíncronas simuladas)
- **Tailwind CSS** (tokens compartidos desde `packages/ui-core`)
- **Sonner** (toasts), **Lucide React** (iconografía)
- **npm workspaces** (dependencias hoisted en la raíz)

## Requisitos

- **Node.js 18+** (recomendado LTS)
- **npm 7+** (incluido con Node 18)

## Inicio rápido

```bash
npm install        # instala todas las dependencias del monorepo
npm run dev        # levanta los 4 puertos simultáneamente
```

| URL                                        | Aplicación                  |
|--------------------------------------------|-----------------------------|
| <http://localhost:3000>                    | Shell (punto de entrada)    |
| <http://localhost:3001>                    | mf-proveedor (standalone)   |
| <http://localhost:3002>                    | mf-factor (standalone)      |
| <http://localhost:3003>                    | mf-pagador (standalone)     |

Acceder siempre por el Shell (`localhost:3000`). Los puertos 3001–3003 son útiles para desarrollo aislado de cada remoto.

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Levanta los 4 MFEs en paralelo con `concurrently` |
| `npm run build` | Build de producción de todos los paquetes |

Cada paquete también puede arrancarse de forma independiente desde su directorio:

```bash
cd mf-proveedor
npx webpack serve --mode development
```

## Rutas principales

| Ruta | MFE responsable |
|------|-----------------|
| `/` | Shell — página de inicio y selección de rol |
| `/proveedor` | mf-proveedor — oferta de facturas |
| `/proveedor/wizard` | mf-proveedor — asistente paso a paso |
| `/factor` | mf-factor — dashboard y asignación |
| `/pagador` | mf-pagador — notificaciones de cesión y pago |

## Estructura del monorepo

```
fintechB2Bmicrofront/
├── packages/
│   └── ui-core/            # Design system: componentes, tokens, utilidades
├── mf-core/                # Shell/Host — App.tsx, AuthContext, GlobalEventBridge
├── mf-proveedor/           # Remote — ProviderApp, WizardView, providerStore
├── mf-factor/              # Remote — FactorApp, factorStore
├── mf-pagador/             # Remote — PayerApp, payerStore
├── package.json            # Workspaces + scripts raíz
└── tsconfig.json           # Project references
```

## Licencia

Proyecto académico — uso privado.
