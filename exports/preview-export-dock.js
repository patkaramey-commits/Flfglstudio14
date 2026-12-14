/* Preview-only Hostinger export dock (never included in firelightfilms-hostinger.zip) */
(() => {
  if (sessionStorage.getItem('flf_hide_export_dock') === '1') return;

  const dock = document.createElement('aside');
  dock.setAttribute('aria-label', 'Hostinger deployment export');
  Object.assign(dock.style, {
    position: 'fixed',
    right: '18px',
    bottom: '84px',
    zIndex: '9999',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 10px',
    borderRadius: '999px',
    background: 'rgba(17, 13, 10, 0.94)',
    border: '1px solid rgba(255, 117, 24, 0.5)',
    boxShadow: '0 14px 36px rgba(0, 0, 0, 0.58)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    fontFamily: "'Manrope', system-ui, sans-serif",
  });

  const dlLink = document.createElement('a');
  dlLink.href = '/firelightfilms-hostinger.zip';
  dlLink.download = 'firelightfilms-hostinger.zip';
  dlLink.textContent = 'Download Hostinger ZIP';
  Object.assign(dlLink.style, {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '8px 14px',
    borderRadius: '999px',
    background: '#ff7518',
    color: '#120905',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  });

  const driveLink = document.createElement('a');
  driveLink.href = '/export/';
  driveLink.textContent = 'Upload to Drive';
  Object.assign(driveLink.style, {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '8px 14px',
    borderRadius: '999px',
    border: '1px solid rgba(244, 233, 215, 0.28)',
    color: '#f4e9d7',
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  });

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Dismiss export bar');
  closeBtn.textContent = '×';
  Object.assign(closeBtn.style, {
    width: '28px',
    height: '28px',
    borderRadius: '999px',
    border: '0',
    background: 'transparent',
    color: 'rgba(244, 233, 215, 0.72)',
    fontSize: '18px',
    lineHeight: '1',
    cursor: 'pointer',
  });
  closeBtn.addEventListener('click', () => {
    sessionStorage.setItem('flf_hide_export_dock', '1');
    dock.remove();
  });

  dock.append(dlLink, driveLink, closeBtn);
  document.body.appendChild(dock);
})();
