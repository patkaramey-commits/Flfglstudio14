import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../firebase-applet-config.json';

const SCOPES = ['https://www.googleapis.com/auth/drive.file'];

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of SCOPES) {
  provider.addScope(scope);
}

// In-memory access token cache (never persisted to localStorage or sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

const signInBtn = document.getElementById('google-signin-btn') as HTMLButtonElement | null;
const uploadBtn = document.getElementById('upload-drive-btn') as HTMLButtonElement | null;
const downloadBtn = document.getElementById('download-local-btn') as HTMLButtonElement | null;
const signOutBtn = document.getElementById('export-signout-btn') as HTMLButtonElement | null;
const userBar = document.getElementById('export-user-bar') as HTMLElement | null;
const userNameEl = document.getElementById('export-user-name') as HTMLElement | null;
const userEmailEl = document.getElementById('export-user-email') as HTMLElement | null;
const statusEl = document.getElementById('export-status') as HTMLElement | null;
const filenameEl = document.getElementById('export-filename') as HTMLElement | null;
const sizeEl = document.getElementById('export-size') as HTMLElement | null;

const confirmDialog = document.getElementById('confirm-upload-dialog') as HTMLDialogElement | null;
const confirmDesc = document.getElementById('confirm-upload-desc') as HTMLElement | null;
const cancelUploadBtn = document.getElementById('cancel-upload-btn') as HTMLButtonElement | null;
const confirmUploadBtn = document.getElementById('confirm-upload-btn') as HTMLButtonElement | null;

let archiveMeta = {
  filename: 'firelightfilms-hostinger.zip',
  sizeLabel: '57.5 MB',
};

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function setStatus(
  message: string,
  variant: 'info' | 'success' | 'error' = 'info',
  driveLink?: string
) {
  if (!statusEl) return;
  statusEl.hidden = false;
  statusEl.className = 'export-status';
  if (variant === 'success') statusEl.classList.add('is-success');
  if (variant === 'error') statusEl.classList.add('is-error');
  statusEl.textContent = '';

  const textSpan = document.createElement('span');
  textSpan.textContent = message;
  statusEl.appendChild(textSpan);

  if (driveLink && /^https:\/\/drive\.google\.com\//i.test(driveLink)) {
    statusEl.appendChild(document.createTextNode(' '));
    const link = document.createElement('a');
    link.href = driveLink;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Open in Google Drive';
    statusEl.appendChild(link);
  }
}

function updateAuthUI(user: User | null, hasToken: boolean) {
  const signedIn = Boolean(user && hasToken);
  if (signInBtn) signInBtn.hidden = signedIn;
  if (uploadBtn) uploadBtn.hidden = !signedIn;
  if (userBar) userBar.hidden = !signedIn;
  if (signedIn && user) {
    if (userNameEl) userNameEl.textContent = user.displayName || 'Signed in with Google';
    if (userEmailEl) userEmailEl.textContent = user.email || '';
  }
}

// Initialize auth state listener & clear cached token when user signs out
onAuthStateChanged(auth, (user) => {
  if (user) {
    if (cachedAccessToken) {
      updateAuthUI(user, true);
    } else if (!isSigningIn) {
      cachedAccessToken = null;
      updateAuthUI(null, false);
    }
  } else {
    cachedAccessToken = null;
    updateAuthUI(null, false);
  }
});

// Fetch live archive info
async function loadArchiveInfo() {
  try {
    const res = await fetch('/api/export/info');
    if (!res.ok) return;
    const data = (await res.json()) as { filename?: string; sizeBytes?: number };
    if (data.filename) {
      archiveMeta.filename = data.filename;
      if (filenameEl) filenameEl.textContent = data.filename;
    }
    if (typeof data.sizeBytes === 'number' && data.sizeBytes > 0) {
      archiveMeta.sizeLabel = formatBytes(data.sizeBytes);
      if (sizeEl) sizeEl.textContent = archiveMeta.sizeLabel;
    }
  } catch {
    // Keep default labels if offline
  }
}
void loadArchiveInfo();

async function handleGoogleSignIn() {
  if (!signInBtn) return;
  signInBtn.disabled = true;
  isSigningIn = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Could not obtain Google Drive access token.');
    }
    cachedAccessToken = credential.accessToken;
    updateAuthUI(result.user, true);
    setStatus('Signed in. Click "Upload ZIP to Google Drive" to save your Hostinger archive.', 'info');
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Google sign-in was cancelled or failed.';
    setStatus(msg, 'error');
    updateAuthUI(null, false);
  } finally {
    isSigningIn = false;
    signInBtn.disabled = false;
  }
}

async function handleSignOut() {
  await auth.signOut();
  cachedAccessToken = null;
  updateAuthUI(null, false);
  setStatus('Signed out of Google.', 'info');
}

async function performDriveUpload() {
  if (!cachedAccessToken) {
    updateAuthUI(null, false);
    setStatus('Please sign in with Google first to upload to Google Drive.', 'error');
    return;
  }

  if (uploadBtn) uploadBtn.disabled = true;
  setStatus(`Uploading ${archiveMeta.filename} (${archiveMeta.sizeLabel}) to your Google Drive...`, 'info');

  try {
    const res = await fetch('/api/export/upload-drive', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cachedAccessToken}`,
      },
    });

    const data = (await res.json()) as {
      error?: string;
      name?: string;
      webViewLink?: string;
      size?: string;
    };

    if (res.status === 401) {
      cachedAccessToken = null;
      updateAuthUI(null, false);
      setStatus('Your Google session expired. Please sign in again and retry the upload.', 'error');
      return;
    }

    if (!res.ok) {
      throw new Error(data.error || 'Google Drive upload failed.');
    }

    setStatus(
      `Uploaded ${data.name || archiveMeta.filename} to your Google Drive.`,
      'success',
      data.webViewLink
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Upload failed.';
    setStatus(msg, 'error');
  } finally {
    if (uploadBtn) uploadBtn.disabled = false;
  }
}

async function handleDirectDownload() {
  if (!downloadBtn) return;
  downloadBtn.disabled = true;
  setStatus(`Preparing ${archiveMeta.filename} (${archiveMeta.sizeLabel}) for download...`, 'info');

  try {
    const res = await fetch('/firelightfilms-hostinger.zip');
    if (!res.ok) throw new Error('Could not fetch the Hostinger archive.');

    const total = Number(res.headers.get('Content-Length') || 0);
    if (res.body && total > 0) {
      const reader = res.body.getReader();
      const chunks: Uint8Array[] = [];
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          received += value.byteLength;
          const pct = Math.min(100, Math.round((received / total) * 100));
          setStatus(`Downloading ${archiveMeta.filename}... ${pct}%`, 'info');
        }
      }
      const blob = new Blob(chunks as BlobPart[], { type: 'application/zip' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = archiveMeta.filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } else {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = archiveMeta.filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
    setStatus(`Download started for ${archiveMeta.filename}.`, 'success');
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Direct download failed.';
    setStatus(msg, 'error');
  } finally {
    downloadBtn.disabled = false;
  }
}

signInBtn?.addEventListener('click', () => {
  void handleGoogleSignIn();
});

signOutBtn?.addEventListener('click', () => {
  void handleSignOut();
});

uploadBtn?.addEventListener('click', () => {
  if (!cachedAccessToken) {
    updateAuthUI(null, false);
    setStatus('Please sign in with Google first.', 'error');
    return;
  }
  if (confirmDesc) {
    confirmDesc.textContent = `This will create and upload "${archiveMeta.filename}" (${archiveMeta.sizeLabel}) to your Google Drive root folder.`;
  }
  if (confirmDialog && typeof confirmDialog.showModal === 'function') {
    confirmDialog.showModal();
  }
});

cancelUploadBtn?.addEventListener('click', () => {
  confirmDialog?.close();
});

confirmUploadBtn?.addEventListener('click', () => {
  confirmDialog?.close();
  void performDriveUpload();
});

downloadBtn?.addEventListener('click', () => {
  void handleDirectDownload();
});
