import { handleUpload } from '@vercel/blob/client';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const body = req.body;
    const result = await handleUpload({ body, request: req, token: process.env.BLOB_READ_WRITE_TOKEN,
      onBeforeGenerateToken: async (pathname) => ({
        allowedContentTypes: ['image/jpeg','image/png','image/webp','image/gif'],
        maximumSizeInBytes: 8 * 1024 * 1024,
        addRandomSuffix: true,
      }),
      onUploadCompleted: async () => {},
    });
    return res.status(200).json(result);
  } catch (error) { console.error(error); return res.status(400).json({ error: error.message || 'Upload token error' }); }
}
