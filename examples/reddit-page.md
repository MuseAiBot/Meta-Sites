# Example — MuseAi-reddit static page pattern

The brief identifies **MuseAi-reddit** as an example that already follows the static-file pattern. This note captures the pattern; it does not claim access to or make changes to that separate page.

## The pattern

- The content that should survive refresh is written into the HTML file.
- The HTML file is uploaded to its page host.
- Visitors load that hosted file; a refresh loads the published file again.
- A content change appears after the file is edited and a new version is published.

## Minimal illustration

```html
<main>
  <h1>Page title</h1>
  <p>This text is part of the HTML document served by the host.</p>
</main>
```

If the page is hosted as a static file, that paragraph remains after refresh because it is still in the deployed HTML. A value that exists only in an editor, an unsaved draft, or temporary browser memory is not automatically part of that file.

Use this as a mental model for Meta Sites. It is not a replacement for the actual MuseAi-reddit source, and it does not create a dynamic connection to Reddit or Muse.
