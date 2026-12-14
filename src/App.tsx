/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Contact from './pages/Contact';

export default function App() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '';
  if (path === '/contact' || path.startsWith('/contact/')) {
    return <Contact />;
  }
  return <div />;
}
