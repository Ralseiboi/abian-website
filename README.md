# Abian Linux — official website

Static, dependency-free site for the Abian Linux project.

**Live:** <https://ralseiboi.github.io/abian-website/>

## Files

```
index.html
assets/css/style.css
assets/js/app.js
assets/img/abian-mark.svg
assets/img/abian-lockup.svg
abian-linux-1.2-x86_64.iso.sha256
```

The ISO itself is not committed. It is published as a GitHub Release asset and
the download button points at
`releases/latest/download/abian-linux-1.2-x86_64.iso`.

## Preview

Open `index.html` directly in a browser, or serve the folder:

```sh
python3 -m http.server 8080
```

Then visit <http://localhost:8080>.

## Publishing

The site is served by GitHub Pages from the `main` branch root:

```sh
git add -A
git commit -m "Update site"
git push
```

Pages rebuilds automatically in under a minute.

Releases are published separately, so the repository stays small:

```sh
gh release create v1.2 \
  --repo Ralseiboi/abian-website \
  --title "Abian Linux 1.2 — Aurora" \
  --notes "..." \
  /home/builder/abian-linux/out/abian-linux-1.2-x86_64.iso \
  /home/builder/abian-linux/out/abian-linux-1.2-x86_64.iso.sha256
```

Keep the ISO filename identical across releases: the download button uses the
`/releases/latest/download/<filename>` shortcut.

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
