# Deploy na Dokploy

Frontend a Laravel backend mohou sdílet `https://tasktracker.jirak.dev`. Frontend obslouží `/` a backend potřebuje dostat původní cesty `/api/...` i `/sanctum/...`.

## Dokploy routy

Na obou aplikacích nastav stejný host `tasktracker.jirak.dev`, HTTPS a Let's Encrypt certifikát. Frontendový kontejner poslouchá na portu `80`, backend nastav na jeho interní port.

V Dokploy přidej tyto routy:

| Aplikace | Path | Strip Path | Interní cesta |
| --- | --- | --- | --- |
| Frontend | `/` | vypnuto | `/` |
| Backend | `/api` | vypnuto | `/api` |
| Backend | `/sanctum` | vypnuto | `/sanctum` |

Backend potřebuje obě cesty: Laravel API a auth endpointy jsou pod `/api`, zatímco získání CSRF cookie je na `/sanctum/csrf-cookie`. Prefixy se nesmí odstranit, protože Laravel očekává právě tyto cesty. Pokud používáš další backendové endpointy mimo tyto prefixy, přidej pro ně další routu na backend.

## Proměnné frontendu

Pro deployment na stejné doméně můžeš `VITE_PUBLIC_API_URL` a `VITE_PUBLIC_SERVER_URL` nechat nenastavené. Frontend použije relativní `/api` a origin aktuální stránky pro CSRF cookie. Proměnné Vite se vkládají při buildu, takže změna Dokploy runtime env bez nového buildu už vytvořený frontend nepřepíše.

Pro explicitní nastavení v Dokploy Build Args můžeš použít:

```text
VITE_PUBLIC_API_URL=/api
VITE_PUBLIC_SERVER_URL=https://tasktracker.jirak.dev
```

Nepoužívej v produkci `localhost`: v prohlížeči by označoval počítač návštěvníka.

## Backend a session

V Laravel aplikaci ověř `APP_URL=https://tasktracker.jirak.dev`, `SANCTUM_STATEFUL_DOMAINS=tasktracker.jirak.dev` a bezpečné session cookies pro HTTPS (`SESSION_SECURE_COOKIE=true`). Doména session cookie by měla být `tasktracker.jirak.dev` nebo prázdná, pokud backend nastavuje host-only cookie. Frontend a API jsou na stejném originu, takže prohlížeč nepotřebuje CORS výjimku mezi různými doménami.

Po nasazení ověř v prohlížeči:

- `https://tasktracker.jirak.dev/` načte frontend a přímé obnovení `/dashboard` vrátí SPA.
- `https://tasktracker.jirak.dev/api/health` odpoví podle endpointu `health` v OpenAPI specifikaci tohoto frontendu.
- `https://tasktracker.jirak.dev/sanctum/csrf-cookie` nastaví CSRF cookie.
- Přihlášení a odhlášení funguje přes HTTPS.
