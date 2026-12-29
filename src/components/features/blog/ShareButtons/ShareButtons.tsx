import { useState } from 'react';
import { Check, Link2, Linkedin, Mail, Share2 } from 'lucide-react';

export interface ShareButtonsProps {
  title: string;
  /** Absolute URL of the page to share. */
  url: string;
}

const buttonClass =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-nature-dark/15 text-nature-dark transition-colors hover:border-nature-accent hover:text-nature-accent';

/**
 * Partage d'un article : feuille de partage native sur mobile,
 * sinon LinkedIn, e-mail et copie du lien.
 */
export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const nativeShare = async () => {
    try {
      await navigator.share({ title, url });
    } catch {
      // Cancelled by the user: nothing to do.
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt('Copiez le lien de cet article :', url);
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const encodedUrl = encodeURIComponent(url);
  const mailto = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n${url}`)}`;

  return (
    <div className="flex items-center gap-3">
      {canNativeShare && (
        <button type="button" onClick={nativeShare} className={buttonClass} aria-label="Partager">
          <Share2 size={18} />
        </button>
      )}
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
        aria-label="Partager sur LinkedIn"
      >
        <Linkedin size={18} />
      </a>
      <a href={mailto} className={buttonClass} aria-label="Partager par e-mail">
        <Mail size={18} />
      </a>
      <button
        type="button"
        onClick={copyLink}
        className={buttonClass}
        aria-label={copied ? 'Lien copié' : "Copier le lien de l'article"}
      >
        {copied ? <Check size={18} className="text-nature-accent" /> : <Link2 size={18} />}
      </button>
      <span role="status" className="text-sm text-nature-muted">
        {copied ? 'Lien copié' : ''}
      </span>
    </div>
  );
}
