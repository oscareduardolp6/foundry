# Publicación

`main` se publica en GitHub Pages. El código llega ahí por dos puertas:

1. **PR.** [ci.yml](../.github/workflows/ci.yml) corre formato, lint (incluida la arquitectura), tipos, tests con cobertura, backlog y build. El trabajo `ci-ok` resume el resultado.
2. **Deploy.** [deploy.yml](../.github/workflows/deploy.yml) repite esas verificaciones sobre `main` y solo publica si pasan. Si algo falla, sigue en línea la versión anterior.

`npm run check` corre lo mismo en local.

## Configurar un repo nuevo

GitHub no copia la configuración al usar una plantilla. Se hace una vez por repo, con `gh` y desde su carpeta.

Activar Pages (mientras tanto, el deploy se salta):

```bash
gh api -X POST "repos/{owner}/{repo}/pages" -f build_type=workflow
```

Exigir PR y `ci-ok` para entrar a `main`:

```bash
gh api -X POST "repos/{owner}/{repo}/rulesets" --input .github/ruleset-main.json
```

Pages y las reglas de rama requieren que el repo sea público o un plan de pago.
