import { useEffect, useState } from 'react';
import { Check, Copy, Download, FileCode2, Film, FolderOpen, Image as ImageIcon, Volume2, X } from 'lucide-react';
import {
  WIDGET_PACKAGES,
  type WidgetPackageFile,
  type WidgetPackageId,
} from '../utils/exportWidgetZip';

interface PackageDrawerProps {
  open: boolean;
  initialPackage: WidgetPackageId;
  onClose: () => void;
  onDownloadZip: (packageId: WidgetPackageId) => void;
  isDownloading: boolean;
}

export function PackageDrawer({
  open,
  initialPackage,
  onClose,
  onDownloadZip,
  isDownloading,
}: PackageDrawerProps) {
  const [activePackageId, setActivePackageId] = useState<WidgetPackageId>(initialPackage);
  const pkg = WIDGET_PACKAGES[activePackageId];
  const [selectedFile, setSelectedFile] = useState<WidgetPackageFile>(pkg.files[0]);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setActivePackageId(initialPackage);
      setSelectedFile(WIDGET_PACKAGES[initialPackage].files[0]);
    }
  }, [open, initialPackage]);

  if (!open) return null;

  const handleSelectPackage = (id: WidgetPackageId) => {
    setActivePackageId(id);
    setSelectedFile(WIDGET_PACKAGES[id].files[0]);
  };

  const handleCopy = async (file: WidgetPackageFile) => {
    if (!file.content) return;
    try {
      await navigator.clipboard.writeText(file.content);
      setCopiedPath(file.path);
      window.setTimeout(() => setCopiedPath(null), 1600);
    } catch {
      // Clipboard write unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/65 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="package-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-[84vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#12161f] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-6 py-4">
          <div className="flex items-center gap-3">
            <FolderOpen className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <div>
              <h2
                id="package-drawer-title"
                className="font-display text-lg font-semibold tracking-tight text-white"
              >
                {pkg.folderName}
              </h2>
              <p className="text-xs text-slate-400">
                Self-contained folder for apps and games · {pkg.files.length} files ready to drop in
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 max-w-full">
            <div className="flex max-w-[54vw] items-center gap-1 overflow-x-auto rounded-lg bg-slate-800/90 p-1">
              {(
                [
                  { id: 'lostConnection', label: 'lost-connection-overlay' },
                  { id: 'pingMeter', label: 'ping-meter-widget' },
                  { id: 'arenaSyncOverlay', label: 'arena-sync-overlay' },
                  { id: 'leaderboardLoading', label: 'leaderboard-loading' },
                  { id: 'answeredWord', label: '0-1-answered' },
                  { id: 'historyWord', label: 'history-word' },
                  { id: 'questionNumber', label: 'question-number' },
                  { id: 'arenaIntro', label: 'arena-intro-video' },
                  { id: 'sgssIntro', label: 'sgss-intro-video' },
                  { id: 'triviaSounds', label: 'trivia-sounds' },
                  { id: 'correctSound', label: 'correct-sound' },
                  { id: 'wrongSound', label: 'wrong-sound' },
                  { id: 'arenaLoading', label: 'arena-loading' },
                  { id: 'zoomControls', label: 'zoom-controls' },
                  { id: 'triviaRumble', label: 'trivia-rumble' },
                  { id: 'triviaChallenge', label: 'trivia-challenge' },
                  { id: 'trivia', label: 'trivia-result' },
                  { id: 'music', label: 'music-pulse' },
                  { id: 'support', label: 'support-dev' },
                  { id: 'sgss', label: 'sgss-songs' },
                  { id: 'volume', label: 'volume-3d' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectPackage(tab.id)}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activePackageId === tab.id
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onDownloadZip(activePackageId)}
              disabled={isDownloading}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {isDownloading ? 'Packaging...' : `Download ${pkg.folderName}.zip`}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close package inspector"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-700/80 bg-slate-800/80 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[290px_1fr]">
          <aside className="overflow-y-auto border-b border-slate-800 bg-[#0e1219] p-3 md:border-r md:border-b-0">
            <div className="mb-2 px-2 text-xs font-medium text-slate-400">Folder contents</div>
            <ul className="space-y-1">
              {pkg.files.map((file) => {
                const isSelected = file.path === selectedFile.path;
                const isImage = file.language === 'image';
                const isAudio = file.language === 'audio';
                const isVideo = file.language === 'video';
                return (
                  <li key={file.path}>
                    <button
                      type="button"
                      onClick={() => setSelectedFile(file)}
                      className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                        isSelected
                          ? 'bg-sky-500/15 text-sky-300'
                          : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                      }`}
                    >
                      {isImage ? (
                        <ImageIcon className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                      ) : isVideo ? (
                        <Film className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                      ) : isAudio ? (
                        <Volume2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      ) : (
                        <FileCode2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      )}
                      <span className="truncate font-mono">{file.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className="flex min-h-0 flex-col bg-[#12161f]">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-3">
              <div className="min-w-0">
                <div className="truncate font-mono text-xs font-medium text-slate-200">
                  {selectedFile.path}
                </div>
                <div className="truncate text-xs text-slate-400">{selectedFile.description}</div>
              </div>

              {selectedFile.content && (
                <button
                  type="button"
                  onClick={() => handleCopy(selectedFile)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0"
                >
                  {copiedPath === selectedFile.path ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy File
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="min-h-0 flex-1 overflow-auto p-5">
              {selectedFile.assetUrl && selectedFile.language === 'video' ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-4">
                  <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-[#060911] shadow-xl">
                    <video
                      key={selectedFile.path}
                      src={selectedFile.assetUrl}
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="max-h-[48vh] w-auto"
                    />
                  </div>
                  <p className="text-xs text-slate-400">
                    Included at <span className="font-mono text-slate-200">{selectedFile.path}</span>{' '}
                    (1280x720 · 30fps).
                  </p>
                </div>
              ) : selectedFile.assetUrl && selectedFile.language === 'audio' ? (
                <div className="flex h-full flex-col items-center justify-center gap-5 p-6">
                  <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border border-slate-700/80 bg-slate-900/90 p-6 shadow-xl">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
                      <Volume2 className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <div className="text-center">
                      <div className="font-mono text-sm font-semibold text-white">
                        {selectedFile.name}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">{selectedFile.description}</div>
                    </div>
                    <audio
                      key={selectedFile.path}
                      src={selectedFile.assetUrl}
                      controls
                      className="w-full"
                    />
                  </div>
                  <p className="text-xs text-slate-400">
                    Included at <span className="font-mono text-slate-200">{selectedFile.path}</span>{' '}
                    (44.1 kHz · 16-bit Stereo PCM · 3.00s).
                  </p>
                </div>
              ) : selectedFile.assetUrl ? (
                <div className="flex h-full flex-col items-center justify-center gap-4">
                  <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-slate-900 shadow-lg">
                    <img
                      src={selectedFile.assetUrl}
                      alt={`${pkg.title} Asset`}
                      referrerPolicy="no-referrer"
                      className="max-h-[48vh] w-auto object-contain"
                    />
                  </div>
                  <p className="text-xs text-slate-400">
                    Included at <span className="font-mono text-slate-200">{selectedFile.path}</span>{' '}
                    for the zero-dependency 2.5D image widget.
                  </p>
                </div>
              ) : (
                <pre className="font-mono text-xs leading-relaxed text-slate-200 whitespace-pre-wrap break-words">
                  <code>{selectedFile.content}</code>
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
