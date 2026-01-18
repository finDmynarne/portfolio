# Setup Guide - Portfolio Admin Dashboard

## Quick Start Checklist

Follow these steps in order to get your portfolio up and running:

### ✅ Step 1: Database Setup (Neon)

1. Go to [neon.tech](https://neon.tech) and create a free account
2. Click "Create Project"
3. Name your project (e.g., "portfolio-db")
4. Copy the connection string that appears
5. In your `.env` file, paste it as `DATABASE_URL`

Example:
\`\`\`env
DATABASE_URL="postgresql://user:pass@ep-cool-name.us-east-2.aws.neon.tech/neondb?sslmode=require"
\`\`\`

### ✅ Step 2: Uploadthing Setup

1. Go to [uploadthing.com](https://uploadthing.com) and sign up
2. Click "Create App"
3. Name your app (e.g., "portfolio")
4. Go to "API Keys" tab
5. Copy the "Secret Key"
6. In your `.env` file, paste it as `UPLOADTHING_TOKEN`

Example:
\`\`\`env
UPLOADTHING_TOKEN="sk_live_..."
\`\`\`

### ✅ Step 3: NextAuth Secret

Generate a secure secret for NextAuth:

**Windows PowerShell:**
\`\`\`powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
\`\`\`

**macOS/Linux:**
\`\`\`bash
openssl rand -base64 32
\`\`\`

Add to `.env`:
\`\`\`env
NEXTAUTH_SECRET="your-generated-secret-here"
NEXTAUTH_URL="http://localhost:3000"
\`\`\`

### ✅ Step 4: Complete .env File

Your `.env` should look like this:

\`\`\`env
# Database
DATABASE_URL="postgresql://user:pass@host/db?sslmode=require"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-32-character-secret"

# Uploadthing
UPLOADTHING_TOKEN="sk_live_your_token_here"
\`\`\`

### ✅ Step 5: Initialize Database

Run these commands in order:

\`\`\`bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push
\`\`\`

You should see:
- ✅ "Your database is now in sync with your Prisma schema"

### ✅ Step 6: Create Admin User

\`\`\`bash
npm run create-admin
\`\`\`

Enter:
- **Email:** your@email.com
- **Password:** (choose a strong password)
- **Name:** Your Name

You should see:
- ✅ "Admin user created successfully!"

### ✅ Step 7: Start Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000)

## Testing Your Setup

### Test 1: Public Homepage
- ✅ Visit http://localhost:3000
- ✅ See the landing page with hero section
- ✅ Scroll to see projects section (will be empty initially)
- ✅ See contact form at the bottom

### Test 2: Admin Login
- ✅ Visit http://localhost:3000/login
- ✅ Enter your admin credentials
- ✅ Click "Sign In"
- ✅ Should redirect to http://localhost:3000/admin

### Test 3: Create a Project
- ✅ In admin dashboard, click "Projects" in sidebar
- ✅ Click "Add Project" button
- ✅ Fill in project details:
  - Title: "My First Project"
  - Description: "A cool project I built"
  - Tags: Add "React", "TypeScript", "Next.js"
  - Check "Featured project"
- ✅ Upload an image (optional)
- ✅ Click "Create Project"
- ✅ Should see success message
- ✅ Project appears in the table

### Test 4: View Project on Homepage
- ✅ Visit http://localhost:3000 (public homepage)
- ✅ Scroll to "Featured Projects" section
- ✅ See your newly created project displayed

### Test 5: Contact Form
- ✅ On homepage, scroll to contact section
- ✅ Fill in the form:
  - Name: "Test User"
  - Email: "test@example.com"
  - Subject: "Test Message"
  - Message: "This is a test message"
- ✅ Click "Send Message"
- ✅ Should see success message

### Test 6: View Messages in Admin
- ✅ Go back to admin dashboard
- ✅ Click "Messages" in sidebar
- ✅ See your test message
- ✅ Click envelope icon to mark as read
- ✅ Try deleting the message

## Common Issues & Solutions

### Issue: "Module '@prisma/client' has no exported member"
**Solution:**
\`\`\`bash
npm run db:generate
\`\`\`

### Issue: "Invalid \`prisma.admin.findUnique()\` invocation"
**Solution:** Database not set up correctly
\`\`\`bash
npm run db:push
\`\`\`

### Issue: "NEXTAUTH_SECRET is not set"
**Solution:** Add NEXTAUTH_SECRET to your .env file

### Issue: Can't login
**Solutions:**
1. Verify admin user was created: \`npm run db:studio\`
2. Check password is correct
3. Clear browser cookies
4. Try creating admin again

### Issue: Images won't upload
**Solutions:**
1. Verify UPLOADTHING_TOKEN is set correctly
2. Check you're logged in as admin
3. Try a smaller image (< 4MB)

## Next Steps

Once everything is working:

1. **Customize the landing page** - Edit `src/app/page.tsx`
2. **Update social links** - Change GitHub/LinkedIn URLs
3. **Add your projects** - Use the admin dashboard
4. **Customize colors** - Edit Tailwind config
5. **Deploy** - Push to GitHub and deploy on Vercel

## Need Help?

- Check the main README.md for detailed documentation
- Review the implementation plan
- Check console for error messages
- Verify all environment variables are set
