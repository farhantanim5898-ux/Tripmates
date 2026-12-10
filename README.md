# TripMates.CO website: setup guide

## 1. Add your photos
Put image files in the `images/` folder using EXACTLY these names:
- hero-1.jpg, hero-2.jpg, hero-3.jpg  (home slideshow, wide photos about 1600x900)
- hwangsan.jpg, hwamyeong.jpg, wollae.jpg  (one per location)
Until a file exists, the page shows a dashed box saying "PHOTO HERE" with the file name.
Tip: keep each photo under about 400 KB (resize at squoosh.app).

## 2. Write your text
Search each page for "Add" or "Add here" and replace it with your own text.
Locations: locations.html. Home slideshow text: index.html.

## 3. Add videos
In documentaries.html (and the "Watch" section of index.html), find data-yt="".
Put the YouTube video ID inside the quotes. For https://www.youtube.com/watch?v=AbC123xyz the ID is AbC123xyz.
Also change "Episode 1: Title here" and the description.

## 4. Connect the contact form (Formspree)
1. Go to formspree.io and sign up with farhantanim5898@gmail.com.
2. Click "New form", name it, and copy the form address (it ends with /f/xxxxxxxx).
3. In contact.html replace YOUR_FORM_ID with the code after /f/.
4. Send a test message. Confirm the first email Formspree sends you.

## 5. Add the chatbot
1. Create an account on Chatbase (or Tidio / Botpress).
2. Add your website text or upload your location descriptions as the chatbot's knowledge.
3. Copy the embed code it gives you.
4. Paste it into every page where the comment says "CHATBOT" (just before the line with js/main.js).

## 6. Social links
In each page, find the top bar and replace the # in the YouTube, Instagram and Facebook links.
(You can search for "SOCIAL LINKS".)

## 7. Publish on GitHub Pages
1. Create a free account at github.com and click New repository (name it e.g. tripmates).
2. Click "uploading an existing file", drag in the CONTENTS of this folder
   (index.html, css, js, images, and the other html files), then Commit.
3. Go to Settings > Pages. Under Branch choose "main" and folder "/ (root)", then Save.
4. After a minute your site appears at https://YOUR-USERNAME.github.io/tripmates/
5. Later you can connect your own domain in the same Pages settings.

## Notes
- The language button uses Google Translate: it is automatic, so check important text yourself.
- Korean names are protected from being re-translated.
- Test on your phone before sharing the link.
