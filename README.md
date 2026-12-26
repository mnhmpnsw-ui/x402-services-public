# This address has moved

`https://saos-x402-door.onrender.com` only forwards now. The services are sold at `https://saos-scan-door.onrender.com`.

- Every request is answered with a 308 redirect to the same path at the new address, so the method and the body are kept.
- `/health` answers by itself. It names the new address and the wallet that payments go to.
- Nothing is sold, stored or signed here. There are no dependencies, settings or secrets.

Run it with `node server.js` (port 3000, or the one in `PORT`). Test it with `node --test`.
