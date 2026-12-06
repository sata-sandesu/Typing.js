# Typing.js

A lightweight JavaScript library for typing animations. Written in vanilla JavaScript with no dependencies.

## Usage

Download `typing.js` and include it in your HTML.

```html
<script src="./typing.js" defer></script>

<h1 data-typing>Hello, world.</h1>
```

The animation starts automatically when the DOM is ready. Multiple elements can be animated independently. The original `id="typing"` selector is also supported.

## Configuration

```html
<h1 data-typing
    data-typing-speed="100"
    data-typing-delay="500">Hello, world.</h1>
```

| Attribute | Default | Description |
| --- | --- | --- |
| `data-typing` | — | Selects the animation target. |
| `data-typing-speed` | `150` | Time between characters (ms). |
| `data-typing-delay` | `1000` | Delay before typing starts (ms). |

Invalid durations fall back to their defaults. A speed of `0` displays the full text after the initial delay.

## Cursor

A blinking cursor is included by default and continues blinking after typing finishes. No additional CSS is required. Its appearance can be customized:

```css
.typing-cursor {
  font-weight: 300;
  margin-inline-start: 2px;
  user-select: none;
}
```

Set `display: none` on `.typing-cursor` to hide it.

## Notes

- Text is split into grapheme clusters using `Intl.Segmenter` when available, or Unicode code points otherwise.
- Empty elements and elements containing nested HTML are left unchanged.
- Animation runs independently of the reduced-motion preference. Sites that need to disable motion should omit the animation target.
- The cursor remains static if the Web Animations API is unavailable.
- The script makes no network requests and collects no data.

## License

[MIT](LICENSE)
