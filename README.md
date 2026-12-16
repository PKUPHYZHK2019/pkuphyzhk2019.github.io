# Hankai Zhang

Academic homepage hosted at https://pkuphyzhk2019.github.io/

Open index.html directly or run `python3 -m http.server 8000` in the site directory. There are no build steps or external dependencies.

- Edit the biography, projects and publications in index.html.
- Each project uses a canvas illustration. To use a photograph or GIF, put the file under media/ and replace that canvas with an img element, for example `<img src="./media/experiment.gif" alt="Description of the experiment">`. The detail view reuses the same file.
- art.js draws original illustrative graphics. They do not represent measured data. site.js controls the gallery, project details and filters.
- style.css contains the responsive layout and motion preferences.

The Melbourne Virus hero uses a 120-frame, silent film of five 264-pixel views side by side, with a still as fallback. All five canvases sample one video at the same playback position. The background paths are decorative. Select a smaller view to focus it or the central view to enlarge the figure.
