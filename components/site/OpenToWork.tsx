import { ArrowUpRightIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { track } from "~/lib/analytics";
import {
  hasSeenOpenToWork,
  markOpenToWorkSeen,
  shouldShowOpenToWork,
} from "~/lib/open-to-work";
import { SITE } from "~/lib/site";
import { cn } from "~/lib/utils";

/** Let the page settle and the visitor get their bearings first. */
const OPEN_DELAY_MS = 2500;

const PHOTO = "/zakiego.webp";

/** A dialog that steals focus mid-typing loses the NIK they were entering. */
const isTyping = () => {
  const el = document.activeElement;
  return (
    el instanceof HTMLInputElement ||
    el instanceof HTMLTextAreaElement ||
    (el instanceof HTMLElement && el.isContentEditable)
  );
};

/**
 * A NIK result is what the visitor came for, so the dialog never covers one.
 * A `?nik=` link reads on its own, so it counts too.
 */
const isShowingResult = () =>
  new URLSearchParams(window.location.search).has("nik") ||
  document.getElementById("result-heading") !== null;

const getStore = () => {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
};

/**
 * A friendly hello from Zaki, shown once per visitor: open to work, with a
 * link to the resume. Once closed, Zaki's photo stays in the bottom-right
 * corner, on later visits too, and opens the dialog again.
 */
export const OpenToWork = () => {
  const [open, setOpen] = useState(false);
  /** "enter" right after closing the dialog; "static" on later page views. */
  const [bubble, setBubble] = useState<"hidden" | "enter" | "static">("hidden");
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const store = getStore();
    if (hasSeenOpenToWork(store)) {
      setBubble("static");
      return;
    }
    if (!shouldShowOpenToWork(store)) return;

    // Load the photo now, so the dialog doesn't open on the "Z" fallback.
    new Image().src = PHOTO;

    let timer: ReturnType<typeof setTimeout>;
    const onVisible = () => {
      if (document.hidden) return;
      document.removeEventListener("visibilitychange", onVisible);
      tryOpen();
    };
    const tryOpen = () => {
      // A background tab would mark it seen with nobody looking.
      if (document.hidden) {
        document.addEventListener("visibilitychange", onVisible);
        return;
      }
      // Wait out the typing, then try again a moment later.
      if (isTyping()) {
        timer = setTimeout(tryOpen, 1000);
        return;
      }
      // Skip this page view; the flag stays unset, so the next one tries again.
      if (isShowingResult()) return;
      // Mark it before it shows, so a reload mid-dialog doesn't repeat it.
      if (!markOpenToWorkSeen(getStore())) return;
      setOpen(true);
      track("open-to-work-view");
    };
    timer = setTimeout(tryOpen, OPEN_DELAY_MS);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setBubble("enter");
  };

  return (
    <>
      {bubble !== "hidden" && !open && (
        <Button
          variant="outline"
          aria-label="Kenalan dengan Zaki"
          onClick={() => {
            setOpen(true);
            track("open-to-work-reopen");
          }}
          className={cn(
            "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 size-11 rounded-full p-0.5 shadow-lg shadow-black/10 sm:bottom-6 sm:right-6",
            // Arrives just after the dialog finishes closing.
            bubble === "enter" && "animate-rise-in [animation-delay:150ms]",
          )}
        >
          <Avatar className="size-full">
            <AvatarImage src={PHOTO} alt="" className="object-cover" />
            <AvatarFallback>Z</AvatarFallback>
          </Avatar>
          <span
            aria-hidden="true"
            className="absolute -left-1.5 -top-1.5 origin-[70%_70%] animate-wave-idle text-sm leading-none"
          >
            👋
          </span>
        </Button>
      )}
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          ref={contentRef}
          showCloseButton={false}
          // Focus the dialog itself rather than a button, so screen readers
          // announce it and no focus ring greets the visitor.
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            contentRef.current?.focus();
          }}
          className="max-w-sm gap-5"
        >
          <Avatar className="mx-auto size-16 border">
            <AvatarImage src={PHOTO} alt="" className="object-cover" />
            <AvatarFallback delayMs={600}>Z</AvatarFallback>
          </Avatar>
          <DialogHeader className="text-center sm:text-center">
            <DialogTitle className="flex items-center justify-center gap-2 text-lg">
              Hi, aku Zaki
              {/* The native emoji, so Apple devices show Apple's wave. */}
              <span
                aria-hidden="true"
                className="inline-block origin-[70%_70%] animate-wave font-normal"
              >
                👋
              </span>
            </DialogTitle>
            <DialogDescription className="text-balance leading-relaxed">
              Aku lagi{" "}
              <span className="relative inline-block whitespace-nowrap font-medium text-foreground">
                open to work
                {/* A zigzag underline that draws itself in once. */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 96 6"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-1 w-full animate-draw-x overflow-visible"
                >
                  <polyline
                    points="0,5 6,1 12,5 18,1 24,5 30,1 36,5 42,1 48,5 54,1 60,5 66,1 72,5 78,1 84,5 90,1 96,5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>
              . Kalau tim kamu butuh orang buat bikin web, aku siap bantu. Yuk
              ngobrol, siapa tahu cocok
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:justify-center sm:gap-0">
            <DialogClose asChild>
              <Button variant="ghost" size="md">
                Nanti aja
              </Button>
            </DialogClose>
            <Button size="md" asChild>
              <a
                href={SITE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="resume-click"
                data-umami-event-location="open-to-work"
              >
                Kenalan yuk
                <ArrowUpRightIcon aria-hidden="true" />
              </a>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
