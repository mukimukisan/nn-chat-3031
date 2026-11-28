cp /etc/secrets/users.htpasswd ./users.htpasswd 2>/dev/null || true
npx prisma db push
npx prisma generate
node index.js
