"use client";
import { useId, useState } from "react";
import type { FriendType } from "@/src/lib/blog";
import { ExtendedLink as Link } from "../commons/extendlink";
import { Avatar } from "./avatar";
import { host } from "./host";

const COLUMNS = 4;

// One window, a pane for each friend. Picking a pane turns its light on and introduces that friend.
export function FriendsWindow({ friends, hint }: { friends: FriendType[]; hint: string }) {
  const id = useId();
  const [lit, setLit] = useState(0);
  // Panes without a friend yet, so the last row is always whole.
  const empty = (COLUMNS - (friends.length % COLUMNS)) % COLUMNS;

  return (
    <section className="leaf-panel grid items-center gap-x-[clamp(40px,6vw,88px)] gap-y-10 px-[clamp(24px,5vw,72px)] py-[clamp(48px,6vw,80px)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="grid -skew-y-4 grid-cols-4 gap-1.5 sm:gap-2">
        {friends.map((friend, i) => (
          <button
            key={friend._id}
            type="button"
            aria-label={friend.name}
            aria-pressed={i === lit}
            aria-controls={`${id}-${i}`}
            onClick={() => setLit(i)}
            className="grid aspect-square place-items-center rounded-xs bg-[#f0f7ee8c] transition-[background-color,box-shadow] duration-300 hover:bg-[#f0f7eebf] active:bg-[#f0f7eed9] aria-pressed:bg-[#ffedb8] aria-pressed:shadow-[0_0_44px_#ffd76a73] motion-reduce:transition-none [&[aria-pressed=true]>*]:opacity-100"
          >
            <Avatar
              name={friend.name}
              src={friend.avatar}
              className="aspect-square h-auto w-[64%] max-w-20 skew-y-4 rounded-[20%] text-lg opacity-85 transition-opacity duration-300 motion-reduce:transition-none sm:text-2xl"
            />
          </button>
        ))}
        {Array.from({ length: empty }, (_, i) => (
          <span key={i} className="rounded-xs bg-[#f0f7ee3d]" />
        ))}
      </div>
      <div>
        <p>{hint}</p>
        {/* All friends share one place, so the panel keeps its height whoever is shown. */}
        <div className="mt-2.5 grid">
          {friends.map((friend, i) => (
            <div key={friend._id} id={`${id}-${i}`} className={`col-start-1 row-start-1 wrap-anywhere ${i === lit ? "" : "invisible"}`}>
              <h2 className="text-[clamp(2.125rem,4.2vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance">
                <Link
                  href={friend.url}
                  className="inline-block py-1.5 underline decoration-current/45 decoration-2 underline-offset-8 hover:text-leaf hover:decoration-current active:opacity-70"
                >
                  {friend.name}
                </Link>
              </h2>
              <p className="mt-2.5 text-xl text-pretty">{friend.desc}</p>
              <p className="mt-1">{host(friend.url)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
