import Image from "next/image";
import { WORKSTREAM } from "@/data/profile";

/** A still from the talk that opens it on YouTube. */
export function TalkVideo() {
  return (
    <a className="talk-frame" href={WORKSTREAM.talk}>
      <Image
        src={`https://i.ytimg.com/vi/${WORKSTREAM.talkId}/maxresdefault.jpg`}
        alt="Abiola on camera next to a slide that asks what connects every kind of work"
        width={1280}
        height={720}
        sizes="(min-width: 900px) 560px, 92vw"
      />
      <span className="talk-play">Watch the talk on YouTube</span>
    </a>
  );
}
