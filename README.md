# Portfolio Admin Dashboard

A modern, full-stack portfolio website with a secure admin dashboard built with Next.js 14, PostgreSQL, and NextAuth.js v5.

## Features

### Public Portfolio
- 🎨 **Modern Landing Page** - Beautiful gradient design with smooth animations
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🖼️ **Project Showcase** - Display your work with images, tags, and links
- 📧 **Contact Form** - Integrated contact form with database storage
- ⚡ **Server-Side Rendering** - Fast page loads with Next.js App Router

### Admin Dashboard
- 🔐 **Secure Authentication** - NextAuth.js v5 with credentials provider
- 📊 **Dashboard Overview** - Statistics and recent activity
- ✏️ **Project Management** - Full CRUD operations for portfolio projects
- 📤 **Image Upload** - Uploadthing integration for project images
- 💬 **Message Management** - View and manage contact form submissions
- 🎯 **Type-Safe** - Full TypeScript support with Prisma

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Database:** PostgreSQL (Neon recommended)
- **ORM:** Prisma
- **Authentication:** NextAuth.js v5
- **UI Components:** Shadcn/UI (Radix UI + Tailwind CSS)
- **Form Handling:** React Hook Form + Zod
- **File Upload:** Uploadthing
- **Styling:** Tailwind CSS v4

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (Neon, Supabase, or local)
- Uploadthing account (free tier available)

## Getting Started

### 1. Clone and Install

\`\`\`bash
# Install dependencies
npm install
\`\`\`

### 2. Environment Setup

Create a \`.env\` file in the root directory:

\`\`\`env
# Database (Get from Neon.tech or your PostgreSQL provider)
DATABASE_URL="postgresql://username:password@host:5432/database?sslmode=require"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"  # Generate with: openssl rand -base64 32

# Uploadthing (Get from uploadthing.com)
UPLOADTHING_TOKEN="your-uploadthing-token"
\`\`\`

#### Getting Your Database URL (Neon)

1. Go to [neon.tech](https://neon.tech) and sign up
2. Create a new project
3. Copy the connection string from the dashboard
4. Paste it as your \`DATABASE_URL\`

#### Getting Uploadthing Token

1. Go to [uploadthing.com](https://uploadthing.com) and sign up
2. Create a new app
3. Copy the token from the dashboard
4. Paste it as your \`UPLOADTHING_TOKEN\`

#### Generate NextAuth Secret

\`\`\`bash
# On macOS/Linux
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
\`\`\`

### 3. Database Setup

\`\`\`bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push
\`\`\`

### 4. Create Admin User

\`\`\`bash
npm run create-admin
\`\`\`

Follow the prompts to create your admin account.

### 5. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to see your portfolio!

## Usage

### Admin Access

1. Navigate to [http://localhost:3000/login](http://localhost:3000/login)
2. Login with your admin credentials
3. Manage projects and view messages from the dashboard

### Managing Projects

- **Add Project:** Click "Add Project" button in the Projects page
- **Upload Images:** Use the image upload button in the project form
- **Edit Project:** Click the edit icon on any project
- **Delete Project:** Click the delete icon (confirmation required)
- **Feature Project:** Check the "Featured project" checkbox to highlight on homepage

### Viewing Messages

- All contact form submissions appear in the Messages page
- Click the envelope icon to mark as read/unread
- Delete unwanted messages with the trash icon

## Available Scripts

\`\`\`bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:push      # Push schema changes to database
npm run db:studio    # Open Prisma Studio (database GUI)
npm run db:generate  # Generate Prisma client

# Admin
npm run create-admin # Create a new admin user
\`\`\`

## Project Structure

\`\`\`
portfolio/
├── src/
│   ├── actions/           # Server Actions
│   │   ├── projects.ts    # Project CRUD operations
│   │   └── messages.ts    # Message operations
│   ├── app/
│   │   ├── admin/         # Admin dashboard pages
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── projects/
│   │   │   └── messages/
│   │   ├── api/
│   │   │   ├── auth/      # NextAuth.js routes
│   │   │   └── uploadthing/
│   │   ├── login/         # Login page
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Landing page
│   ├── components/
│   │   ├── admin/         # Admin components
│   │   ├── ui/            # Shadcn/UI components
│   │   ├── contact-form.tsx
│   │   └── project-card.tsx
│   ├── lib/
│   │   ├── validations/   # Zod schemas
│   │   ├── db.ts          # Prisma client
│   │   ├── auth.ts        # Auth utilities
│   │   └── uploadthing.ts
│   └── auth.config.ts     # NextAuth.js config
├── prisma/
│   └── schema.prisma      # Database schema
├── scripts/
│   └── create-admin.ts    # Admin creation script
└── middleware.ts          # Route protection
\`\`\`

## Customization

### Updating the Landing Page

Edit \`src/app/page.tsx\` to customize:
- Hero section text
- Social media links
- Color scheme
- Layout

### Changing the Admin Theme

Edit \`src/app/admin/layout.tsx\` to modify the admin dashboard appearance.

### Adding More Fields to Projects

1. Update \`prisma/schema.prisma\`
2. Run \`npm run db:push\`
3. Update \`src/lib/validations/project.ts\`
4. Update \`src/components/admin/project-form.tsx\`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

This app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

Make sure to:
1. Set all environment variables
2. Run database migrations
3. Create admin user after deployment

## Troubleshooting

### Prisma Client Errors

If you see "Module '@prisma/client' has no exported member" errors:

\`\`\`bash
npm run db:generate
\`\`\`

### Database Connection Issues

- Verify your \`DATABASE_URL\` is correct
- Check if your database is accessible
- Ensure SSL mode is set correctly

### Authentication Issues

- Verify \`NEXTAUTH_SECRET\` is set
- Check \`NEXTAUTH_URL\` matches your domain
- Clear browser cookies and try again

## Security Notes

- Never commit your \`.env\` file
- Use strong passwords for admin accounts
- Keep dependencies updated
- Enable 2FA on your database provider
- Use environment-specific secrets in production

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
