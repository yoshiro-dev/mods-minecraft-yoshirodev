# Media

`assets/media/<section>/<project>/<images|gifs|videos>/`

- Names: lowercase with hyphens, for example `meteor-impact.gif`.
- Images: WebP or PNG. Videos: MP4 (H.264). Prefer a short MP4 over a heavy GIF.
- Keep each file under 25 MB (GitHub web upload limit). Put long videos on YouTube.
- Always describe images in the alt text.

From a page inside `alien-meteor/` or `modpacks/`:

```markdown
![Meteor falling at night](../assets/media/mods/alien-meteor/gifs/meteor-impact.gif)
```

Videos use HTML, with the path starting at `assets/`:

```html
<video src="assets/media/mods/alien-meteor/videos/demo.mp4" controls aria-label="Meteor demo"></video>
```
