# ESTADO · landing Boss.Technology

Archivo local de traspaso entre sesiones. No está en el repo; no hacer commit.

## Hecho
- **Repo:** `BossTechnology/landing`. La rama de producción es `claude/determined-pascal-x6yjw8`, último commit `a2313de` (Resend). Henry (`hdgarzon`) ya tiene permiso de escritura.
- **Vercel actual:** equipo BOSS (`bosstechnology`), proyecto `landing` (`prj_3jUG9q0ZXp20pTkIeavvvlKsdenW`). La carpeta local está enlazada en `.vercel/`.
- **Variables en Vercel:** `GA_MEASUREMENT_ID=G-XWTM5GS90W`, `RESEND_API_KEY`, `CONTACT_TO=g@boss.technology`.
- **Google Analytics** activo. **Search Console** verificado y sitemap enviado.
- **Formulario** envía con Resend y está probado en producción (llegan los dos correos).
- **Dominios:** `boss.technology` es el principal y `www` redirige con 308.
- **DNS de boss.technology:** está en Vercel (ns1/ns2.vercel-dns.com), en el equipo BOSS. Registros agregados:
  - MX `@` → `1 smtp.google.com` (Google Workspace)
  - TXT `@` → `v=spf1 include:_spf.google.com ~all`
  - TXT `resend._domainkey` → DKIM de Resend (clave `p=MIGf…QIDAQAB`)
  - CNAME `send` → `send.forge.rmta.net`
  - CNAME `rsend` → `rsend-sae1.forge.rmta.net`
  - TXT `_dmarc` → `v=DMARC1; p=none;`

## Pendiente (sin urgencia)
- DKIM de Google Workspace (`google._domainkey`): sacarlo de admin.google.com.
- TXT de verificación de Search Console (se perdió al mover el DNS desde Wix).
- Activar Resend Forge si boss.technology aparece en el aviso de "legacy infrastructure".

## Siguiente paso: cambio de Vercel (pedido el 8-dic por Gonzalo Velasco)
Gonzalo envió estos valores:
- `216.198.79.1`: IP de Vercel para un registro A en el apex.
- `vc-domain-verify=boss.technology,63ac4c84edc0647174c3`: TXT de verificación. Normalmente va en `_vercel.boss.technology`.

Interpretación: el dominio pasa a un proyecto en **otra** cuenta o equipo de Vercel, y esa cuenta pide demostrar que el dominio es nuestro.

Antes de tocar nada, confirmar con Gonzalo:
1. ¿Qué cuenta o equipo y qué proyecto nuevo? ¿El sitio que sirve es el mismo repo?
2. ¿El DNS sigue en el equipo BOSS (solo se agrega el TXT `_vercel`) o se cambian los nameservers?
3. Las variables (GA, RESEND_API_KEY, CONTACT_TO) tienen que existir en el proyecto nuevo, o el formulario y GA dejan de funcionar.

HECHO 8-dic: se agregó el TXT `_vercel` → `vc-domain-verify=boss.technology,63ac4c84edc0647174c3` y responde en Vercel DNS.
HECHO 9-dic: segundo TXT en `_vercel` → `vc-domain-verify=www.boss.technology,1c58a722f194d0050bd9`.
- En el proyecto nuevo (boss-website) la redirección ya está bien: www → 308 → boss.technology.
- PENDIENTE: el aviso "DNS Change Required" del apex pide un A `@ 216.198.79.1`. No se agregó porque el DNS ya está en Vercel (ALIAS).
  Lo que realmente falta es quitar `boss.technology` y `www` del proyecto `landing` del equipo BOSS (solo del proyecto, NUNCA del equipo) para que pasen al proyecto nuevo.
- Antes de eso, `RESEND_API_KEY` del proyecto nuevo marcaba "Needs Attention": confirmar que se resolvió.

HECHO 9-dic: Henry quitó los dominios del proyecto `landing`. El sitio ya lo sirve el proyecto nuevo (boss-website).
- Funciona: home 200, www → 308, sitemap, MX y DKIM de Resend intactos.
- BLOQUEADO / PENDIENTE: GA no está activo en el sitio nuevo. El `<script src="/prod/prod.js">` sale sin `data-ga`.
  Kevin tiene que volver a desplegar con `GA_MEASUREMENT_ID` (en el screenshot estaba en Production y Preview).
- PENDIENTE: el envío real del formulario no está probado en el proyecto nuevo. Mandar una prueba a g@boss.technology.

Plan propuesto a Gonzalo, para no migrar todo:
- La zona DNS se queda en el equipo BOSS.
- Se agrega solo el TXT `_vercel` con el valor `vc-domain-verify`.
- La cuenta nueva agrega `boss.technology` y `www` a su proyecto.
- El registro A no hace falta porque el ALIAS ya apunta a Vercel.
- NO quitar el dominio del equipo BOSS: eso borra la zona.

Riesgos:
- Si se cambian nameservers o se borra el dominio del equipo BOSS, se pierden los registros MX, Resend y DMARC de arriba, y se cae el correo de la empresa como ya pasó al salir de Wix. Hay que copiarlos antes.
- Mientras el DNS siga en Vercel, el registro A `216.198.79.1` no hace falta: Vercel resuelve el apex solo con el registro ALIAS.

NOTA 9-dic: en boss-website el panel muestra "DNS Change Required" en apex y www.
- Es solo un aviso: la zona DNS vive en BOSS (ALIAS por defecto) y su cuenta no la ve. El sitio funciona.
- No agregar el A 216.198.79.1 (chocaría con el ALIAS).
- VIGILAR: el certificado `*.boss.technology` vence el 15-feb-2027. Antes de esa fecha, confirmar que se renovó:
  `echo | openssl s_client -connect boss.technology:443 -servername boss.technology 2>/dev/null | openssl x509 -noout -enddate`
