---
"@yoshinani/style-guide": minor
---

feat: restrict Prisma, Resend and t3-env

- `@prisma/*`: point to Drizzle ORM. The message for `typeorm` no longer suggests Prisma.
- `resend`: point to Cloudflare Email Service.
- `@t3-oss/env-nextjs`: point to `@nakanoaas/next-effect-env`, in the Effect configs only.

Use `allow` in `restrictImports` to keep using one of them.
