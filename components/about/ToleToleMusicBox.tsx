"use client";

import { type FocusEvent, useEffect, useReducer } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

import {
  DANCE_INTERVAL_MS,
  IDLE_INTERVAL_MS,
  INITIAL_ANIMATION_STATE,
  SPRITE_SHEET,
  getCurrentFrame,
  getNextAnimationState,
  shouldDance,
} from "./tole-tole-animation.mjs";

type MusicBoxState = {
  isHovered: boolean;
  isFocusWithin: boolean;
  animationState: {
    sequence: string;
    frameIndex: number;
  };
};

type MusicBoxAction =
  | { type: "hover"; value: boolean }
  | { type: "focus"; value: boolean }
  | { type: "tick" };

const INITIAL_MUSIC_BOX_STATE: MusicBoxState = {
  isHovered: false,
  isFocusWithin: false,
  animationState: INITIAL_ANIMATION_STATE,
};

function getIsActive(state: MusicBoxState) {
  return shouldDance(state.isHovered || state.isFocusWithin, false);
}

function musicBoxReducer(
  state: MusicBoxState,
  action: MusicBoxAction,
): MusicBoxState {
  if (action.type === "tick") {
    return {
      ...state,
      animationState: getNextAnimationState(
        state.animationState,
        getIsActive(state),
      ),
    };
  }

  const wasActive = getIsActive(state);
  const nextState = (() => {
    switch (action.type) {
      case "hover":
        return { ...state, isHovered: action.value };
      case "focus":
        return { ...state, isFocusWithin: action.value };
    }
  })();
  const isActive = getIsActive(nextState);

  if (wasActive === isActive) return nextState;

  return {
    ...nextState,
    animationState: getNextAnimationState(state.animationState, isActive),
  };
}

export default function ToleToleMusicBox() {
  const [state, dispatch] = useReducer(
    musicBoxReducer,
    INITIAL_MUSIC_BOX_STATE,
  );
  const prefersReducedMotion = usePrefersReducedMotion();
  const { animationState } = state;
  const isActive = getIsActive(state);
  const renderedAnimationState = prefersReducedMotion
    ? INITIAL_ANIMATION_STATE
    : animationState;
  const activeFrame = getCurrentFrame(renderedAnimationState);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval =
      animationState.sequence === "dance"
        ? DANCE_INTERVAL_MS
        : IDLE_INTERVAL_MS;
    const timer = window.setInterval(() => {
      dispatch({ type: "tick" });
    }, interval);

    return () => window.clearInterval(timer);
  }, [animationState.sequence, isActive, prefersReducedMotion]);

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const nextFocusedElement = event.relatedTarget;

    if (
      !(nextFocusedElement instanceof Node) ||
      !event.currentTarget.contains(nextFocusedElement)
    ) {
      dispatch({ type: "focus", value: false });
    }
  }

  function handleFocus(event: FocusEvent<HTMLDivElement>) {
    const focusedElement = event.target;

    if (
      focusedElement instanceof HTMLElement &&
      focusedElement.matches(":focus-visible")
    ) {
      dispatch({ type: "focus", value: true });
    }
  }

  return (
    <div
      className="w-52 shrink-0 self-center text-center select-none"
      data-active={isActive}
      onBlurCapture={handleBlur}
      onFocusCapture={handleFocus}
      onPointerEnter={() => dispatch({ type: "hover", value: true })}
      onPointerLeave={() => dispatch({ type: "hover", value: false })}
    >
      <div
        aria-label="A full-body Tole Tole cat that meows and dances in playful accessories"
        className="focus-visible:ring-ring relative z-10 mx-auto aspect-square w-48 cursor-default rounded-md contain-[paint] focus-visible:ring-2 focus-visible:outline-none"
        data-accessory={activeFrame.accessory ?? "none"}
        data-expression={activeFrame.expression ?? "playful"}
        data-frame={activeFrame.id}
        data-state={animationState.sequence}
        role="img"
        tabIndex={0}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-size-[500%_100%] bg-no-repeat transition-transform duration-300 ease-in-out will-change-transform motion-reduce:transition-none"
          style={{
            backgroundImage: `url("${SPRITE_SHEET}")`,
            backgroundPosition: activeFrame.backgroundPosition,
            transform: activeFrame.transform,
            transformOrigin: "50% 94%",
          }}
        />
      </div>

      <p className="text-muted-foreground mt-2 text-xs">
        <span className="font-architects-daughter border-b-2 border-dotted text-[13.2px] font-bold tracking-[0.9px]">
          Keonk Fact
        </span>{" "}
        <br />
        Tole-tole is my fav cat btw
      </p>
    </div>
  );
}
