"use client";
import { useSyncExternalStore } from "react";
import type { FriendType } from "@/src/lib/blog";
import { ExtendedLink as Link } from "../commons/extendlink";
import { Avatar } from "../friends/avatar";

const SHOWN = 6;
// Where each friend stands around the title on wide screens.
const PLACES = [
  "lg:left-[1%] lg:top-[9%]",
  "lg:left-[42%] lg:top-0",
  "lg:right-[3%] lg:top-[4%]",
  "lg:left-[11%] lg:top-[67%]",
  "lg:left-1/2 lg:bottom-0",
  "lg:right-0 lg:top-[60%]",
];

// One random number per visit. The server can't know it, so it starts from the first friend.
const pick = Math.random();
const subscribe = () => () => {};

export function FriendsAround({ friends }: { friends: FriendType[] }) {
  const random = useSyncExternalStore(subscribe, () => pick, () => 0);
  const start = Math.floor(random * friends.length);
  // Neighbours from a random start, so every friend is shown equally often.
  const shown = Array.from({ length: Math.min(SHOWN, friends.length) }, (_, i) => friends[(start + i) % friends.length]);

  return (
    <ul className="grid w-full max-w-140 grid-cols-3 gap-x-3 gap-y-8 lg:contents">
      {shown.map((friend, i) => (
        <li key={friend._id} className={`min-w-0 lg:absolute lg:w-38 ${PLACES[i]}`}>
          <Link
            href={friend.url}
            className="grid justify-items-center gap-2.5 text-center text-base leading-tight sm:text-lg font-semibold wrap-anywhere decoration-2 underline-offset-4 hover:text-leaf hover:underline active:opacity-70"
          >
            <Avatar name={friend.name} src={friend.avatar} />
            {friend.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
