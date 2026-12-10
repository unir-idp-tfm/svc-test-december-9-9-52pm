# test-december-9-9-52pm

test diciembre 9:52pm

| | |
|---|---|
| **Propietario** | `user:default/moia94` |
| **Ciclo de vida** | `experimental` |
| **Repositorio** | [unir-idp-tfm/svc-test-december-9-9-52pm](https://github.com/unir-idp-tfm/svc-test-december-9-9-52pm) |
| **Imagen** | `ghcr.io/unir-idp-tfm/svc-test-december-9-9-52pm` |
| **URL** | <https://test-december-9-9-52pm.idp-tfm.duckdns.org> |

Aplicación web en **Next.js** (App Router y TypeScript) generada desde el
*golden path* del portal. Incluye desde el primer commit:

- Código de partida con un endpoint de salud en `/api/health`.
- `Dockerfile` multietapa con salida *standalone* y usuario sin privilegios.
- Integración continua en GitHub Actions: lint, tipos, build, imagen en GHCR
  y actualización del repositorio GitOps.
- Manifiestos de Kubernetes y *Application* de Argo CD en
  [`idp-gitops`](https://github.com/unir-idp-tfm/idp-gitops/tree/main/apps/test-december-9-9-52pm).
- Registro en el catálogo y esta documentación en TechDocs.
