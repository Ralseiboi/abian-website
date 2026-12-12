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
abian-linux-1.3-x86_64.iso.sha256
```

The ISO itself is not committed. It is published as a GitHub Release asset and
the download button points at the release tag directly, so other releases
(such as Comet) can hold `latest` without breaking the 1.3 download:
`releases/download/v1.3/abian-linux-1.3-x86_64.iso`.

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
gh release create v1.3 \
  --repo Ralseiboi/abian-website \
  --title "Abian Linux 1.3 — Eclipse" \
  --notes "..." \
  /home/builder/abian-linux/out/abian-linux-1.3-x86_64.iso \
  /home/builder/abian-linux/out/abian-linux-1.3-x86_64.iso.sha256
```

Keep the ISO filename identical across releases and update the version in the
download URLs when a new main-line ISO ships. The links are pinned to the tag
(`/releases/download/v1.3/<filename>`) rather than `/releases/latest`, because
`latest` can point at another product line such as Comet.

The current release is **1.3 “Eclipse”**:

- File: `abian-linux-1.3-x86_64.iso`
- Size: 2,142,371,840 bytes (2.0 GiB)
- SHA-256: `74da55d87fef558478ef24cb84b9d33dc523287b3bef2fcb115a65e6bfe8817a`

## Notes

- No external fonts, scripts or images are loaded.
- `prefers-reduced-motion` disables the particle field, tilt, typing effect
  and background animation.
- The Grub2Win entry mirrors the `boot/grub/loopback.cfg` shipped inside the
  ISO, so it uses the same `img_label`/`img_dev` fallback logic as the image
  itself.
