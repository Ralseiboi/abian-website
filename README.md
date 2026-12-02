# Abian Linux — official website

Static, dependency-free site for the Abian Linux project.

## Files

```
index.html
assets/css/style.css
assets/js/app.js
assets/img/abian-mark.svg
assets/img/abian-lockup.svg
abian-linux-1.2-x86_64.iso        (release artefact; symlinked from out/ in the repo)
abian-linux-1.2-x86_64.iso.sha256
```

## Preview

Open `index.html` directly in a browser, or serve the folder:

```sh
python3 -m http.server 8080
```

Then visit <http://localhost:8080>.

## Publishing

Upload the whole folder to any static host. The download button expects the
ISO and its `.sha256` file to sit next to `index.html`; if you host the ISO on
a CDN or object store, change the two download links in the Download section
and the SHA-256 text to match.

The current release is **1.2 “Aurora”**:

- File: `abian-linux-1.2-x86_64.iso`
- Size: 2,138,079,232 bytes (2.0 GiB)
- SHA-256: `c2b144187a2be8129419962c64fff2bdc709bbd3a49ddfc159cad93b6323805b`

## Notes

- No external fonts, scripts or images are loaded.
- `prefers-reduced-motion` disables the particle field, tilt, typing effect
  and background animation.
- The Grub2Win entry mirrors the `boot/grub/loopback.cfg` shipped inside the
  ISO, so it uses the same `img_label`/`img_dev` fallback logic as the image
  itself.
