"use client";

import { useEffect, useRef } from "react";
import { play } from "./sounds";
import { useSystem } from "./system";
import { useWindows } from "./windows";

/** Plays a sound when something happens on the desktop. */
export function useSounds() {
  const count = useWindows().windows.length;
  const { notice, overlay } = useSystem();
  const noticeId = notice?.id;
  const locked = overlay === "lock";
  const before = useRef(count);

  useEffect(() => {
    if (count !== before.current) play(count > before.current ? "open" : "close");
    before.current = count;
  }, [count]);

  useEffect(() => {
    if (noticeId) play("notice");
  }, [noticeId]);

  useEffect(() => {
    if (locked) play("lock");
  }, [locked]);
}
