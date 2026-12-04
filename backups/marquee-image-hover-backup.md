# Marquee and About image effects backup

This backup records the added effects and the markup to restore the previous About image styling.

## Toggle the marquee

In `src/components/HeroSection.tsx`, set this value to `false` to hide the marquee:

```tsx
const SHOW_NAIL_MARQUEE = true;
```

The marquee JSX is rendered only when `SHOW_NAIL_MARQUEE` is `true`.

## Marquee styles

The following styles are in `src/index.css`:

```css
.nail-marquee {
  overflow: hidden;
  padding: .8rem 0;
  border-top: 1px solid hsl(var(--gold) / .2);
  border-bottom: 1px solid hsl(var(--gold) / .2);
  background: hsl(var(--card));
  color: hsl(var(--gold));
}

.nail-marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 36s linear infinite;
}

.nail-marquee span {
  padding: 0 1.25rem;
  font-family: "Playfair Display", serif;
  font-size: 1rem;
  font-style: italic;
  letter-spacing: .03em;
}

.nail-marquee span::after {
  margin-left: 2.5rem;
  color: hsl(var(--gold-light));
  content: "✳";
}

@keyframes marquee {
  to { transform: translateX(-50%); }
}
```

## About image frame and hover styles

The current image markup in `src/components/AboutSection.tsx` is:

```tsx
<div className="about-image-frame">
  <img src={galleryBridal} alt="Bridal nail art by Stella Nail Studio" className="w-full h-[500px] object-cover" />
</div>
```

The related styles in `src/index.css` are:

```css
.about-image-frame {
  position: relative;
  isolation: isolate;
  transform: perspective(1000px) rotateY(-4deg);
}

.about-image-frame img {
  display: block;
  border-radius: 1rem;
  box-shadow: 16px 18px 0 hsl(var(--gold) / .14), 0 28px 55px hsl(0 0% 0% / .35);
  transition: transform .6s cubic-bezier(.2, .7, .2, 1);
}

.about-image-frame:hover img {
  transform: scale(1.04);
}

.about-image-frame::after {
  position: absolute;
  inset: 10px -12px -12px 10px;
  z-index: -1;
  border: 1px solid hsl(var(--gold) / .35);
  border-radius: 1rem;
  content: "";
}

@media (max-width: 680px) {
  .about-image-frame {
    margin: 0 .75rem 1rem;
  }
}
```

## Restore the previous About image markup

Replace the `about-image-frame` markup above with:

```tsx
<div className="rounded-2xl overflow-hidden shadow-2xl">
  <img
    src={galleryBridal}
    alt="Bridal nail art by Stella Nail Studio"
    className="w-full h-[500px] object-cover hover:scale-110 duration-300"
  />
</div>
```

To completely remove either effect, remove its corresponding JSX and CSS from the source files. When removing the marquee, also remove the `nail-marquee-track` reduced-motion rule from `src/index.css`.
