# Design

The visual system for NIK Reader. Tokens live in `styles/globals.css`; Tailwind maps them in `tailwind.config.js`. UI is built from shadcn/ui components in `components/ui`.

## Direction

- KISS. One plain input, one button, the shortest labels that work. No helper paragraphs, instruction lists or demo buttons in the tools.
- Mono: warm white, near-black and warm grays. No accent color. The primary action is black (white in dark mode); color is only for errors.
- Light by default. The theme menu in the header picks Terang, Gelap or Sistem (next-themes, `.dark` class on `<html>`).

## Color

| Role | Light | Dark |
| --- | --- | --- |
| `--background` | #fafaf9 | #0c0a09 |
| `--card` | white | #1c1917 |
| `--foreground` / `--primary` | #1c1917 | #fafaf9 |
| `--muted-foreground` | #78716c | #a8a29e |
| `--border` | #e7e5e4 | #292524 |
| `--input` | 3:1 against the card | 3:1 against the card |
| `--destructive` | red-600 | red-400 |

## Type

- Public Sans for interface and prose, JetBrains Mono for every NIK and digit. No third family.
- h1 bold, tracking -0.025em, balanced. Body 1rem / 1.75, prose at 65ch.
- All numbers use tabular figures.

## Shape and depth

- Radius scale: 6px (chips, badges), 12px (buttons, inputs, comboboxes, toggles, tabs), 16px (panels).
- Elevation is a 1px border. No shadows on panels or buttons; popovers and menus get one soft shadow. No gradients.

## Components

- Reader: `InputGroup` with the NIK as one mono string, a digit counter and a clear button, then "Baca NIK". The result is one bordered list: label, value, source digits.
- Generator: the NIK as one mono line (unknown digits as a faint dot), "Acak" and "Salin", then region comboboxes (Popover + Command), a gender toggle and a date input.
- Tool panels are a `Card`; the home page puts `Tabs` in the card header.
- FAQ is an `Accordion` with force-mounted answers. Related pages are an `ItemGroup`.
- Open to work: a `Dialog` shown once per visitor, 2.5s after load, never over a NIK result or while typing (`components/site/OpenToWork.tsx`). Photo, "Hi, aku Zaki" with a native 👋 that waves once, one short paragraph, then "Nanti aja" and "Kenalan yuk" (resume).

## Motion

- One curve: cubic-bezier(0.23, 1, 0.32, 1). Press feedback scale 0.97 at 150ms.
- Result rows enter as one quick wave, done under 300ms. Nothing animates on a keystroke.
- Reduced motion: entrances become fades, popovers stop zooming.

## Copy

Bahasa Indonesia at the root, English under `/en`. Sentence case, as short as possible. Controls name their action ("Baca NIK", "Acak", "Salin"; "Read NIK", "Shuffle", "Copy"). In English the tool reads and decodes, it never "checks" or "validates", since it doesn't verify a NIK.

The header carries a language switch: the Languages icon with the other language's code (EN or ID) on desktop, the language's own name in the phone menu. It keeps the current page and its query.

## Assets

- Icons: `scripts/generate-icons.py` (needs Chrome).
- OG cards: `scripts/og/template.html` rendered by `scripts/og/generate.sh` into `public/og/<page>.png`. The card title is the page's h1.

## Decisions

- 2026-12-19, open-to-work popup. Round 1 (explicit "lagi cari kerja"): Dialog, Sudut (corner card), Pita (top strip), Kartu (pitch as NIK-style rows), Pil (chip that expands). Rejected: "JANGAN EKSPLISIT, buat implisit, ada foto juga". Round 2 (implicit, with photo): Sapa, Paraf, Catatan, Kartu, Pita. Rejected the "yang bikin NIK Reader" angle: "GAUSAH YANG BIKIN NIK READER. Coba bikin lebih friendly". Round 3 kept Catatan (modal with a big photo and a personal note), with "Catatan bagus, tapi aku mau lebih friendly, ada animasi, ada icon wave", then "apple emoji" for the wave. Copy written together: "Aku lagi open to work. Kalau tim kamu butuh orang buat bikin web, aku siap bantu. Yuk ngobrol, siapa tahu cocok." The button goes to resume.zakiego.com.
