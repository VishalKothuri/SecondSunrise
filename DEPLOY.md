# Deployment Guide

This project is ready for deployment on Vercel.

## Environment Variables

The following environment variables are required for the application to function correctly. You must add these in your Vercel project settings under **Settings > Environment Variables**.

| Variable Reference | Description |
| ------------------ | ----------- |
| `NEXT_PUBLIC_SUPABASE_URL` | The URL of your Supabase project. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | The anonymous public key for your Supabase project. |
| `SUPABASE_SERVICE_ROLE_KEY` | The service role key for Supabase (keep this secret!). |

## Deployment Steps

1.  **Push to GitHub/GitLab/Bitbucket**: Ensure your code is pushed to a remote repository.
2.  **Import to Vercel**:
    *   Go to your [Vercel Dashboard](https://vercel.com/dashboard).
    *   Click "Add New..." and select "Project".
    *   Import your repository.
3.  **Configure Project**:
    *   Vercel should automatically detect **Next.js**.
    *   **IMPORTANT**: Expand the "Environment Variables" section and add the variables listed above. Coping them from your local `.env` file is the easiest way.
4.  **Deploy**: Click "Deploy".

## Troubleshooting

*   **Build Failures**: Check the "Build Logs" in Vercel. Common issues relate to missing dependencies or strict type checking (though this project is configured to be lenient).
*   **Runtime Errors**: Check "Runtime Logs" or the browser console.
