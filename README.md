# Acta — Landing page

Landing page do produto Acta, construída com React, TypeScript e Vite.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Docker

```bash
docker build -t acta-frontend .
docker run --rm -p 8080:80 acta-frontend
```

Os formulários e métodos de pagamento são placeholders de interface, preparados para ligação futura ao backend Django e respectivos provedores.
