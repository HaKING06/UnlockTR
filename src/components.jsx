import React, { useEffect, useState } from "react";
import { Gamepad2 } from "lucide-react";

export function Cover({ game, detail = false, onSize }) {
  if (game.is_adult || !game.cover_image_url)
    return (
      <div className={"cover" + (detail ? " detail-cover" : "")}>
        <div className="cover-fallback">
          <Gamepad2 aria-hidden="true" size={36} />
        </div>
      </div>
    );
  return (
    <GameCover
      key={game.cover_image_url}
      game={game}
      detail={detail}
      onSize={onSize}
    />
  );
}

function GameCover({ game, detail, onSize }) {
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!failed || attempt >= 2) return;
    const timer = setTimeout(
      () => {
        setAttempt((v) => v + 1);
        setFailed(false);
      },
      2000 * (attempt + 1),
    );
    return () => clearTimeout(timer);
  }, [failed, attempt]);
  const imageUrl = new URL(game.cover_image_url, window.location.origin);
  if (attempt) imageUrl.searchParams.set("utr_retry", String(attempt));
  return (
    <div className={"cover" + (detail ? " detail-cover" : "")}>
      {!failed ? (
        <img
          src={imageUrl.href}
          alt={game.title}
          loading={detail ? "eager" : "lazy"}
          fetchPriority={detail ? "high" : "auto"}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={(e) =>
            onSize?.({
              width: e.currentTarget.naturalWidth,
              height: e.currentTarget.naturalHeight,
            })
          }
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="cover-fallback">
          <img
            src="/brand/mark.webp?v=0.11.6"
            alt="UTR"
            width="110"
            height="55"
          />
          <span>UTRZONE</span>
        </div>
      )}
    </div>
  );
}
