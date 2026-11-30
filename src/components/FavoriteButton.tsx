import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { isFavorite, onActivityChange, toggleFavorite } from '../activity';

interface Props {
  username: string | null | undefined;
  id: string;
  title: string;
  /** 'overlay' sits on a picture; 'button' is a normal outlined button with a label. */
  variant?: 'overlay' | 'button';
  arabic?: boolean;
  className?: string;
}

/** Adds or removes a story from the person's favourites. */
export function FavoriteButton({ username, id, title, variant = 'overlay', arabic = false, className = '' }: Props) {
  const [fav, setFav] = useState(() => isFavorite(username, id));
  const [pop, setPop] = useState(0);
  useEffect(() => onActivityChange(() => setFav(isFavorite(username, id))), [username, id]);
  const label = fav
    ? arabic ? `إزالة «${title}» من المفضّلة` : `Remove “${title}” from favourites`
    : arabic ? `أضف «${title}» إلى المفضّلة` : `Add “${title}” to favourites`;
  const click = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFav(toggleFavorite(username, id));
    setPop((n) => n + 1);
  };
  if (variant === 'button') {
    return (
      <button
        type="button"
        aria-pressed={fav}
        aria-label={label}
        onClick={click}
        className={`btn btn-secondary ${fav ? 'text-rose-600' : ''} ${className}`}
      >
        <Heart key={pop} className={`h-4 w-4 ${fav ? 'fill-current heart-pop' : ''}`} />
        <span>{fav ? (arabic ? 'في المفضّلة' : 'Favourite') : arabic ? 'أضف للمفضّلة' : 'Add to favourites'}</span>
      </button>
    );
  }
  return (
    <button
      type="button"
      aria-pressed={fav}
      aria-label={label}
      title={label}
      onClick={click}
      className={`grid h-9 w-9 place-items-center rounded-full bg-slate-950/55 text-white backdrop-blur-sm transition hover:bg-slate-950/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${className}`}
    >
      <Heart key={pop} className={`h-[18px] w-[18px] ${fav ? 'fill-rose-500 text-rose-500 heart-pop' : ''}`} />
    </button>
  );
}
