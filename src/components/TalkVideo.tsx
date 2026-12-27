"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { WORKSTREAM } from "@/data/profile";

/** Shows a still from the talk. YouTube's player only loads once it is asked for. */
export function TalkVideo() {
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) frame.current?.focus();
  }, [playing]);

  return (
    <div className="talk-frame">
      {playing ? (
        <iframe
          ref={frame}
          src={`https://www.youtube-nocookie.com/embed/${WORKSTREAM.talkId}?autoplay=1`}
          title={`Talk: ${WORKSTREAM.talkTitle}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)}>
          <Image
            src={`https://i.ytimg.com/vi/${WORKSTREAM.talkId}/maxresdefault.jpg`}
            alt="Abiola on camera next to a slide that asks what connects every kind of work"
            width={1280}
            height={720}
            sizes="(min-width: 900px) 560px, 92vw"
          />
          <span className="talk-play">Play the talk</span>
        </button>
      )}
    </div>
  );
}
