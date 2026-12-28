"use client";

import { SUITE_SCENES } from "./SuiteScenes";

/* The moving picture beside the Product menu. Loaded when the menu opens. */
export default function MenuScene({ id }) {
  const Scene = SUITE_SCENES[id];
  return (
    <div className="mega-scene suites-scene" key={id}>
      <Scene />
    </div>
  );
}
