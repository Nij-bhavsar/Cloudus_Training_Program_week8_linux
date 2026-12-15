# AUTH-NOTES

## Authentication vs Authorisation
- **Authentication** checks who you are (for example, logging in with email and password).
- **Authorisation** checks what you are allowed to do (for example, only an admin can delete users).
- Authentication happens first, then authorisation.

## Sessions vs Tokens
- **Session:** the server stores the login data and gives the browser a session ID (usually in a cookie).
  - Advantage: the server can end a session instantly (logout or ban).
- **Token (e.g. JWT):** a signed token that carries the user's info, and the client sends it with every request.
  - Advantage: the server stores nothing, so it scales easily across many servers and APIs.

## Why We Hash Passwords
- Hashing turns a password into a one-way string that cannot be reversed.
- If the database leaks, attackers get hashes, not real passwords.
- Use a slow hash with salt (such as bcrypt or Argon2), not plain MD5 or SHA-256.
