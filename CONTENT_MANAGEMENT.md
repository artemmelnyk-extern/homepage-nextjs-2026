# Content Management System - Cabinet

## Overview

Your cabinet now includes a full content management system where you can:
- ✅ View all blogs and portfolio items
- ✅ Upload new markdown files directly through the UI
- ✅ Delete existing content
- ✅ Preview content before deployment

## How to Use

### 1. Start the Development Environment

You need **two terminals** running:

**Terminal 1 - Next.js Dev Server:**
```bash
npm run dev
```

**Terminal 2 - Upload Server:**
```bash
npm run upload-server
```

### 2. Access the Cabinet

1. Open your browser to `http://localhost:3002/cabinet` (or whatever port Next.js uses)
2. Click "Log In" and authenticate with Auth0
3. You'll see the Content Management interface

### 3. Upload New Content

#### Create a Markdown File

**For Blogs** (`my-blog-post.md`):
```markdown
---
title: "My New Blog Post"
date: "2025-11-03"
description: "A brief description of the blog post"
coverImage: "https://example.com/image.jpg"
authorImage: "/avatars/author.jpg"
authorName: "Artem Melnyk"
---

# Your Content Here

This is the content of your blog post. You can use all markdown features:

- Lists
- **Bold** and *italic*
- [Links](https://example.com)
- Images
- Code blocks

## Subheadings

More content...
```

**For Portfolios** (`my-project.md`):
```markdown
---
title: "My Project Name"
date: "2025-11-03"
description: "Brief description of the project"
employmentType: "Full-time"
coverImage: "https://example.com/project-image.jpg"
---

# Project Details

Description of your portfolio item...
```

#### Upload Steps:

1. In the cabinet, select the "Blogs" or "Portfolios" tab
2. Click "Choose file..." and select your `.md` file
3. Click "Upload"
4. The file will be saved to `content/blogs/` or `content/portfolios/`

### 4. Rebuild and Deploy

After uploading new content:

```bash
# Rebuild the site
npm run build

# Deploy via FTP
./depp.sh
```

## File Naming Conventions

- Use kebab-case: `my-blog-post.md`
- The filename becomes the URL slug: `/blogs/my-blog-post`
- Keep filenames descriptive and SEO-friendly

## Frontmatter Requirements

### Blogs
- `title` (required): Post title
- `date` (required): Publication date (YYYY-MM-DD)
- `description` (required): SEO description
- `coverImage` (required): Header image URL
- `authorImage` (required): Author avatar URL
- `authorName` (required): Author name

### Portfolios
- `title` (required): Project name
- `date` (required): Project date (YYYY-MM-DD)
- `description` (required): Project description
- `employmentType` (optional): e.g., "Full-time", "Contract"
- `coverImage` (optional): Project image URL

## Features

### Content List
- View all your blogs/portfolios in a table
- See title, description, and publication date
- Click the eye icon to preview
- Click the trash icon to delete

### Upload Form
- Drag-and-drop or click to select files
- Only `.md` files accepted
- See file size before uploading
- Real-time upload status

### Delete Function
- Confirmation dialog before deletion
- Instant UI update after deletion
- File permanently removed from `content/` folder

## Troubleshooting

### Upload Server Not Running
**Error:** Network error during upload  
**Solution:** Make sure `npm run upload-server` is running in a separate terminal

### Auth0 Not Working
**Error:** Redirect loop or login fails  
**Solution:** Check `.env.local` has correct Auth0 credentials and callback URLs are configured

### File Not Appearing
**Error:** Uploaded file doesn't show in list  
**Solution:** Rebuild the site with `npm run build` - the list is generated at build time

### Port Conflicts
**Error:** Port 3001 already in use  
**Solution:** Kill the process using that port or change PORT in `scripts/upload-server.js`

## Production Deployment

⚠️ **Important:** The upload server is for local development only!

For production, you have two options:

### Option 1: Git-Based Workflow (Recommended)
1. Upload files locally through the cabinet
2. Commit the new markdown files to git
3. Push to your repository
4. GitLab CI will rebuild and deploy automatically

### Option 2: Manual File Management
1. Create markdown files locally
2. Place them in `content/blogs/` or `content/portfolios/`
3. Run `npm run build`
4. Deploy with `./depp.sh`

## Security Notes

- ✅ Cabinet is protected by Auth0 authentication
- ✅ Upload server only runs locally (localhost:3001)
- ✅ Never expose the upload server to the internet
- ✅ `.env.local` is in `.gitignore` (credentials stay private)

## Next Steps

Consider adding:
- Image upload functionality
- Draft/Published status
- Content preview before deployment
- Automated deployment after upload
- Content versioning
