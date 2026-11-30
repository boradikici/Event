# Julie's Jazz Shared Calendar (December 2026)

Deploy as a Vercel project. This app stores calendar metadata and images in Vercel Blob. It is a small shared calendar; anyone with the link can upload or delete, so the link should not be posted publicly if you want to restrict editing.

## Setup
1. Create a Vercel Blob store and connect it to this Vercel project.
2. Ensure `BLOB_READ_WRITE_TOKEN` is added to the project's Environment Variables by the Blob store integration (not manually copied from a public webhook key).
3. Deploy the project from its root directory.
4. If deployment fails, check the build logs and confirm Blob storage is connected and the token is present.

This uses public image URLs and a public shared calendar. No Google Sheets, login, or separate database.
