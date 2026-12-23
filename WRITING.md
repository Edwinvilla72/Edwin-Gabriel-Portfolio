# Writing and hosting

## Local preview

Use Node 22.18+ with built-in SQLite and TypeScript stripping. Install dependencies with `npm ci` in both backend and frontend. Run `npm start` in backend and `npm run dev` in frontend. Open http://localhost:5173/blog. For a different frontend origin set SITE_ORIGIN to the exact scheme, hostname and port before starting the backend. The frontend dev and preview proxy uses http://127.0.0.1:4388 unless EG_API is set.

The React blog lists published entries newest first, with local text, category and tag filters. The original /blog/{personal,professional}/slug paths work. The reader uses DOMPurify and highlight.js. The first API start or `npm run migrate` imports all four historical entries from frontend/src/components/blog/blogEntries.ts inside a single transaction. SQLite user_version prevents a repeat import even if articles are later removed. The original “Febrary” label stays intact with February used for sorting. Keep that source file available to Node. The original arrays no longer power the public reader.

## One administrator

In backend, run `npm run setup` in a private terminal using the same account and BLOG_DATA_DIR as the service. Enter a unique password twice at the hidden prompts. There is no default login, reset endpoint or registration. Store the password in a password manager. Only one account can be initialized.

Open /studio and sign in. Use New article, enter the title, check the slug, choose the category and add an excerpt under Article settings. Write in TipTap, using the toolbar or Markdown shortcuts. Open Images and cover to upload a still JPEG, PNG or WebP (up to 6 MiB and 25 megapixels). Choose the cover or insert into the text and describe it. Save draft explicitly, then Preview and Publish. On the dashboard edit, unpublish to draft, or delete. Reuse existing images from the same panel. Published paths stay fixed, including after unpublishing. Save changes on a published entry updates the live article immediately. Scheduling is omitted.

The API uses Express, Helmet, express-rate-limit, cookie parsing, Argon2id and opaque eight-hour sessions stored by token digest. Writes require a matching Origin and a session CSRF header after login. Login throttling applies to the loopback proxy as a whole. Logout revokes the current session. Production requires HTTPS, HttpOnly, Secure and SameSite Strict cookies. Zod validates fields and sanitize-html restricts article markup. Sharp decodes, resizes and re-encodes uploads without camera metadata. Unpublished media requires authentication unless also referenced by a published article. Referenced images cannot be deleted. Previously published images may already have been copied by readers.

## Hosting checklist for approval

The existing deployment uses an external script. Review it before release. Serve only frontend/dist over HTTPS. Keep backend, its dependencies, the seed file, config, lab, source tree and database outside the document root. Use an unprivileged service account with a private directory (0700, umask 0077). SQLite stores articles, login data, sessions and WebP bytes together, which allows one consistent backup for a single writer. The default directory is ~/.edwin-writing. Example /etc/edwin-writing.env for a dedicated host follows.

```ini
NODE_ENV=production
SITE_ORIGIN=https://edwingabriel.com
BLOG_DATA_DIR=/var/lib/edwin-writing
PORT=4388
```

Choose the actual canonical domain and redirect aliases there. Run npm ci --omit=dev in backend. Load the same environment for setup, migration and backups. Example systemd service for a release under /opt/portfolio follows.

```ini
[Unit]
Description=Edwin writing service
After=network.target
[Service]
User=edwin-writing
WorkingDirectory=/opt/portfolio/backend
EnvironmentFile=/etc/edwin-writing.env
StateDirectory=edwin-writing
StateDirectoryMode=0700
UMask=0077
ExecStart=/usr/bin/node server.mjs
Restart=on-failure
NoNewPrivileges=true
[Install]
WantedBy=multi-user.target
```

Enable proxy, proxy_http, rewrite and headers in Apache. In the HTTPS virtual host, keep API requests out of the SPA fallback. Never expose port 4388 externally. Adapt these paths to the host.

```apache
DocumentRoot /opt/portfolio/frontend/dist
ProxyRequests Off
ProxyPass /api/ http://127.0.0.1:4388/api/
ProxyPassReverse /api/ http://127.0.0.1:4388/api/
Header always set X-Content-Type-Options "nosniff"
Header always set X-Frame-Options "DENY"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
<Directory /opt/portfolio/frontend/dist>
    Options -Indexes -MultiViews
    Require all granted
    RewriteEngine On
    RewriteRule ^(lab|3d|prototype)(/|$) - [R=404,L,NC]
    RewriteCond %{REQUEST_URI} !^/api/
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule ^ index.html [END]
</Directory>
```

Review Apache configuration with apachectl configtest. Verify the HTTPS origin, API responses, direct article URLs and login before release. Use journalctl -u edwin-writing for startup and error logs. Keep cookies, headers and bodies out of logs. Restart the service after a backend release. Never replace the data directory with a checkout.

## Recovery

Run `npm run backup` in backend under the service account with the service environment. It uses SQLite online backup and prints the snapshot path. Copy the snapshot, service unit and configuration to encrypted storage off the host. Restrict access like the live account. Back up before releases and regularly thereafter.

To restore, stop the service and retain the entire current directory including WAL files. Restore a verified snapshot as writing.sqlite in a fresh private directory with the same ownership. Restore configuration, point BLOG_DATA_DIR there, and use the SQLite CLI on the restored database to run `PRAGMA integrity_check;`, `PRAGMA foreign_key_check;` and `DELETE FROM sessions;`. Expect ok, no foreign key errors and no remaining sessions. Run the migration command, restart and check article counts, images and sign-in. Rehearse recovery on a separate private copy.

## Local 3D preview

Run `npm run lab` from frontend and open http://127.0.0.1:5193. The separate Vite root keeps the earlier Three.js ring, camera and picking approach with lit primitives, responsive framing, arrow keys, buttons, swipe and reduced motion. Rendering stops when the ring settles. The old WiiMenu source remains for reference. Put a local GLB or glTF with companion files in frontend/lab/public/models. Set the matching object's asset to /models/name.glb in lab/scene.ts, overriding the shared empty default, then adjust position, rotation in radians and scale. Check origin and dimensions against the plinth. The normal build excludes the lab and rejects Three.js, model or WiiMenu imports. Keep the preview loopback-only.

## Verification

Run `npm test` in backend. In frontend run `npm run typecheck`, `npm run build` and `npm test`. Playwright uses the built site and an isolated in-memory service with an ephemeral password. No live account is needed.
