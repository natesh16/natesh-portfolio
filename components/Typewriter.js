'use client';

import { useEffect, useState } from 'react';

// Types out each phrase from data/consulting.js, then deletes it and moves on.
// Speed is deliberately close to human typing pace: faster reads as a gimmick.
const TYPE_MS = 62;
const DELETE_MS = 30;
const HOLD_MS = 1700;
const GAP_MS = 320;

export default function Typewriter({ phrases = [] }) {
  // Start with the first phrase fully typed so server-rendered HTML and the
  // no-JS fallback still show a readable headline.
  const [text, setText] = useState(() => phrases[0] || '');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (phrases.length < 2) return;

    const phrase = phrases[index % phrases.length];
    const done = text === phrase;
    const empty = text === '';
    let delay = deleting ? DELETE_MS : TYPE_MS;

    if (!deleting && done) delay = HOLD_MS;
    else if (deleting && empty) delay = GAP_MS;

    const timer = setTimeout(() => {
      if (!deleting && done) {
        setDeleting(true);
        return;
      }

      if (deleting && empty) {
        setDeleting(false);
        setIndex((current) => (current + 1) % phrases.length);
        return;
      }

      setText(
        deleting ? phrase.slice(0, text.length - 1) : phrase.slice(0, text.length + 1),
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases]);

  // Every phrase is rendered in the same grid cell, so the heading always
  // reserves the height of the longest one and never jumps while typing.
  const activePhrase = phrases[index % phrases.length];

  return (
    <span className="type-sizer">
      {phrases.map((phrase) => {
        const active = phrase === activePhrase;
        return (
          <span key={phrase} className={active ? 'type-line is-on' : 'type-line'}>
            {active ? text : phrase}
            {active ? <span className="type-caret" /> : null}
          </span>
        );
      })}
    </span>
  );
}
