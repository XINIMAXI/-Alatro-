import { useEffect, useCallback } from 'react';
import gameHtml from './game/felt-joker.html?raw';

export default function App() {
  const handleDownload = useCallback(() => {
    const blob = new Blob([gameHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'felt-joker.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === 'FELT_JOKER_EXPORT_HTML') {
        handleDownload();
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [handleDownload]);

  return (
    <iframe
      title="Felt Joker"
      srcDoc={gameHtml}
      sandbox="allow-scripts allow-same-origin allow-downloads"
      className="fixed inset-0 h-screen w-screen border-0 bg-[#0b241d]"
    />
  );
}
