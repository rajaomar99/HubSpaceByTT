Hubspace is a full-stack website built for a coworking space business. It includes a marketing site, a booking flow, a contact form, and an admin dashboard for viewing and managing bookings.

## Tech stack
- Frontend: React + Vite + Tailwind
- Backend: Node.js + Express + MongoDB
- Email: SendGrid

## Local setup
1. Install dependencies in both folders:
   - `cd backend && npm install`
   - `cd frontend && npm install`
2. Create a MongoDB database and copy the connection string.
3. Create environment files:

**backend/.env**
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
SENDGRID_API_KEY=your_sendgrid_key
ADMIN_EMAIL=your_verified_sender@example.com
COOKIE_SECURE=false
COOKIE_SAMESITE=lax
```

**frontend/.env**
```
VITE_BACKEND_URL=http://localhost:5000
```

4. Seed the default admin account (run once):
   - `node backend/scripts/seedAdmin.js`

Default admin credentials:
- Username: `admin`
- Password: `admin1122`

5. Run the apps:
   - `cd backend && npm run dev`
   - `cd frontend && npm run dev`

## Admin authentication
The admin panel uses a secure httpOnly cookie for authentication. The cookie settings are controlled by:
- `COOKIE_SECURE=true|false`
- `COOKIE_SAMESITE=lax|none|strict`

If the frontend and backend are hosted on different domains, set `COOKIE_SAMESITE=none` and `COOKIE_SECURE=true`.

## Email setup (optional)
To enable email sending (contact form and booking notifications), configure SendGrid:

Prerequisites:
1. A custom domain
2. DNS access for the domain
3. A SendGrid account

Steps:
1. Log in to SendGrid.
2. Go to Domain Authentication and follow the setup.
3. Add the CNAME records shown by SendGrid to your domain's DNS.
4. Verify the domain in SendGrid.
5. Create an API key and set `SENDGRID_API_KEY` in backend/.env.
6. Set `ADMIN_EMAIL` to a verified sender on the domain.

## Deployment notes
- Update `FRONTEND_URL` and `VITE_BACKEND_URL` for your hosted URLs.
- Make sure cookies are configured correctly for your hosting setup.
