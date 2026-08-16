SISTER 20TH BIRTHDAY WEBSITE
============================

HOW TO OPEN
1. Open the folder.
2. Double-click index.html.
3. The site works without a server.

HOW TO CUSTOMIZE
- Sister's name: open index.html and replace “Sis” / “Sister” with her name.
- Birth year: replace “EST. 2006” if needed.
- Personal letter: edit the text inside the section with id="letter".
- 20 reasons: edit the `reasons` array at the top of script.js.

HOW TO ADD PHOTOS
Recommended simple method:
1. Put image files in this folder, for example:
   sister-main.jpg
   childhood.jpg
   funny.jpg
   recent.jpg
2. In index.html, replace a photo placeholder such as:
   <div class="photo-placeholder">...</div>
   with:
   <img src="sister-main.jpg" alt="My sister" style="width:100%;height:100%;object-fit:cover;display:block;">

HOW TO ADD MUSIC
- Put an MP3 file in this folder and name it exactly:
  birthday-song.mp3
- The Music button will then play/pause it.

DEPLOY FREE
You can upload this folder to GitHub Pages, Netlify, or Vercel as a static website.
