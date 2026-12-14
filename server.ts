import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, 'public');
const EXPORTS_DIR = path.resolve(__dirname, 'exports');
const HOSTINGER_ZIP = path.resolve(EXPORTS_DIR, 'firelightfilms-hostinger.zip');
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const app = express();

// Direct download route for the Hostinger static deployment archive
app.get('/firelightfilms-hostinger.zip', (_req: Request, res: Response) => {
  if (fs.existsSync(HOSTINGER_ZIP)) {
    res.setHeader('Cache-Control', 'no-cache');
    res.download(HOSTINGER_ZIP, 'firelightfilms-hostinger.zip');
    return;
  }
  res.status(404).send('Hostinger archive not found');
});

// Hostinger Export & Google Drive Upload page (kept outside /public so it is excluded from the Hostinger zip)
app.get(['/export', '/export/'], (_req: Request, res: Response) => {
  const htmlPath = path.join(EXPORTS_DIR, 'export.html');
  if (fs.existsSync(htmlPath)) {
    res.setHeader('Cache-Control', 'no-cache');
    res.type('text/html; charset=utf-8');
    res.sendFile(htmlPath);
    return;
  }
  res.status(404).send('Export page not found');
});

app.get('/export/export.css', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.type('text/css; charset=utf-8');
  res.sendFile(path.join(EXPORTS_DIR, 'export.css'));
});

app.get('/export/export-app.js', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.type('application/javascript; charset=utf-8');
  res.sendFile(path.join(EXPORTS_DIR, 'export-app.js'));
});

app.get('/api/export/info', (_req: Request, res: Response) => {
  if (!fs.existsSync(HOSTINGER_ZIP)) {
    res.status(404).json({ error: 'Hostinger archive not found' });
    return;
  }
  const stat = fs.statSync(HOSTINGER_ZIP);
  res.json({
    filename: 'firelightfilms-hostinger.zip',
    sizeBytes: stat.size,
    lastModified: stat.mtime.toISOString(),
  });
});

// Stream Hostinger zip directly to the authenticated user's Google Drive via resumable upload
app.post('/api/export/upload-drive', async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization || '';
  const match = /^Bearer\s+([^\s]+)$/i.exec(authHeader);
  if (!match) {
    res.status(401).json({ error: 'Missing Google access token.' });
    return;
  }
  const accessToken = match[1];

  if (!fs.existsSync(HOSTINGER_ZIP)) {
    res.status(404).json({ error: 'Hostinger archive not found on server.' });
    return;
  }

  try {
    const fileBuffer = await fs.promises.readFile(HOSTINGER_ZIP);
    const totalBytes = fileBuffer.byteLength;

    // Step 1: Initiate Google Drive API v3 resumable upload session
    const initRes = await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,webViewLink,size',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json; charset=UTF-8',
          'X-Upload-Content-Type': 'application/zip',
          'X-Upload-Content-Length': String(totalBytes),
        },
        body: JSON.stringify({
          name: 'firelightfilms-hostinger.zip',
          mimeType: 'application/zip',
          description: 'Fire Light Films production static website archive for Hostinger public_html',
        }),
      }
    );

    if (initRes.status === 401 || initRes.status === 403) {
      const errText = await initRes.text().catch(() => '');
      res.status(401).json({ error: `Google Drive authorization failed (${initRes.status}). ${errText}`.trim() });
      return;
    }

    if (!initRes.ok) {
      const errText = await initRes.text().catch(() => '');
      res.status(502).json({ error: `Could not start Google Drive upload (${initRes.status}): ${errText}` });
      return;
    }

    const uploadUrl = initRes.headers.get('location');
    if (!uploadUrl) {
      res.status(502).json({ error: 'Google Drive did not return a resumable upload URL.' });
      return;
    }

    // Step 2: Upload the complete archive bytes directly to Google Drive
    const uploadRes = await fetch(uploadUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/zip',
        'Content-Length': String(totalBytes),
      },
      body: fileBuffer,
    });

    if (!uploadRes.ok) {
      const errText = await uploadRes.text().catch(() => '');
      res.status(502).json({ error: `Google Drive upload failed (${uploadRes.status}): ${errText}` });
      return;
    }

    const uploaded = (await uploadRes.json()) as {
      id?: string;
      name?: string;
      webViewLink?: string;
      size?: string;
    };

    res.json({
      id: uploaded.id,
      name: uploaded.name || 'firelightfilms-hostinger.zip',
      webViewLink:
        uploaded.webViewLink ||
        (uploaded.id ? `https://drive.google.com/file/d/${uploaded.id}/view` : undefined),
      size: uploaded.size || String(totalBytes),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected upload error.';
    res.status(500).json({ error: message });
  }
});

const PAGE_ROUTES: Record<string, string> = {
  '/': path.join(PUBLIC_DIR, 'index.html'),
  '/about': path.join(PUBLIC_DIR, 'about', 'index.html'),
  '/work': path.join(PUBLIC_DIR, 'work', 'index.html'),
  '/services': path.join(PUBLIC_DIR, 'services', 'index.html'),
  '/team': path.join(PUBLIC_DIR, 'team', 'index.html'),
  '/contact': path.join(PUBLIC_DIR, 'contact', 'index.html'),
};

// Serve clean page routes without trailing-slash redirects
app.get(['/', '/about', '/about/', '/work', '/work/', '/services', '/services/', '/team', '/team/', '/contact', '/contact/'], (req: Request, res: Response) => {
  const normalized = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
  const htmlPath = PAGE_ROUTES[normalized];
  if (htmlPath && fs.existsSync(htmlPath)) {
    res.setHeader('Cache-Control', 'no-cache');
    res.type('text/html; charset=utf-8');
    res.sendFile(htmlPath);
    return;
  }
  res.status(404).send('Page not found');
});

// Serve static assets and scripts with proper caching and MIME types
app.use(
  express.static(PUBLIC_DIR, {
    index: 'index.html',
    redirect: false,
    setHeaders(res, filePath) {
      if (/\.(html|js|css)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'no-cache');
      } else if (/\.(webp|png|jpe?g|svg|woff2?|mp4|webm)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=86400');
      }
      if (/\.webp$/i.test(filePath)) {
        res.setHeader('Content-Type', 'image/webp');
      }
    },
  })
);

// Do not mask missing assets or scripts with HTML fallback
app.use(['/assets', '/scripts'], (_req: Request, res: Response) => {
  res.status(404).json({ error: 'Asset not found' });
});

// Fallback for any other unknown route
app.use((_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Fire Light Films server listening on http://${HOST}:${PORT}`);
});
