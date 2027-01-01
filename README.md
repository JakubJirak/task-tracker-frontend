# Task Tracker – web

Osobní task tracker, který umí sledovat i celé projekty: úkoly, události, školní termíny,
projekty s podprojekty a vlastní barevné tagy. Tohle je webové rozhraní ve Vue 3, TypeScriptu
a Tailwindu. Běží na [tasktracker.jirak.dev](https://tasktracker.jirak.dev).

![Dashboard s úkoly, událostmi a školou](src/assets/landing/dashboard.webp)

| Část | Repozitář |
| --- | --- |
| Web | tento repozitář |
| API (Laravel) | [task-tracker-backend](https://github.com/JakubJirak/task-tracker-backend) |
| Mobilní aplikace (Expo) | [task-tracker-mobile](https://github.com/JakubJirak/task-tracker-mobile) |

## Vlastní deploy

Potřebujete server s Dockerem a doménu, která na něj míří. Web i API běží na stejné doméně.

1. Nejdřív spusťte API podle
   [návodu v backendu](https://github.com/JakubJirak/task-tracker-backend#vlastní-deploy).
   Poběží na `127.0.0.1:8080`.

2. Sestavte a spusťte web:

   ```sh
   git clone https://github.com/JakubJirak/task-tracker-frontend.git
   cd task-tracker-frontend
   docker build -t task-tracker-frontend .
   docker run -d --name task-tracker-frontend --restart unless-stopped \
     -p 127.0.0.1:8081:80 task-tracker-frontend
   ```

3. Před obojí dejte reverzní proxy s HTTPS. Cesty `/api` a `/sanctum` patří backendu, zbytek
   webu. Třeba v [Caddy](https://caddyserver.com), které si certifikát vyřídí samo:

   ```caddyfile
   tasks.example.com {
     @api path /api/* /sanctum/*
     reverse_proxy @api 127.0.0.1:8080
     reverse_proxy 127.0.0.1:8081
   }
   ```

4. Otevřete svoji doménu a zaregistrujte se.

Návod pro Dokploy je v [DEPLOYMENT.md](DEPLOYMENT.md).

## Lokální vývoj

Potřebujete [Bun](https://bun.sh) a [backend spuštěný lokálně](https://github.com/JakubJirak/task-tracker-backend#lokální-vývoj).

```sh
bun install
cp .env.example .env
bun dev
```

Web poběží na `http://localhost:5173`. Další příkazy: `bun run type-check`, `bun lint`,
`bun run build`. Klient v `src/client` se generuje z `api.json` příkazem `bun run openapi-ts`.
