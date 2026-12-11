import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/lang";

interface GalleryProps {
  title: string;
  images: string[];
}

const PREVIEW_COUNT = 4;

export default function Gallery({ title, images }: GalleryProps) {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const show = (index: number) => {
    setOpen(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) =>
      setOpen((i) =>
        i === null ? i : (i + delta + images.length) % images.length,
      ),
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setOpen(null);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [step]);

  if (images.length === 0) return null;
  const hidden = images.length - PREVIEW_COUNT;

  return (
    <>
      <ul className="gallery-strip" aria-label={`${t("screenshots")} ${title}`}>
        {images.slice(0, PREVIEW_COUNT).map((src, i) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => show(i)}
              className="gallery-thumb"
            >
              <img
                src={src}
                alt={`${title}, ${t("screenshot")} ${i + 1}`}
                loading="lazy"
              />
              {i === PREVIEW_COUNT - 1 && hidden > 0 && (
                <span className="gallery-more">
                  +{hidden} {t("more")}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={`${t("screenshots")} ${title}`}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {open !== null && (
          <figure>
            <img
              src={images[open]}
              alt={`${title}, ${t("screenshot")} ${open + 1}`}
            />
            <figcaption>
              <span>
                {title}, {open + 1} {t("of")} {images.length}
              </span>
              <span className="lightbox-controls">
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label={t("previous")}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label={t("next")}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
                <button type="button" onClick={close} aria-label={t("close")}>
                  <X size={20} />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
