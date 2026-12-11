Product video for the home page (src/components/home/DemoVideo.tsx + DemoVideoPlayer.tsx).
One set of four files per language; a language shows in the English/Español switch only when all four exist.

  servienza-30s-wide-en.mp4    servienza-30s-wide-en.jpg     16:9 for tablet/desktop + poster frame
  servienza-30s-phone-en.mp4   servienza-30s-phone-en.jpg    9:16 for phones + poster
  servienza-30s-wide-es.mp4    servienza-30s-wide-es.jpg     Spanish voice-over
  servienza-30s-phone-es.mp4   servienza-30s-phone-es.jpg

Keep each mp4 under ~5 MB (H.264 + AAC, 720p is plenty at this size). Re-export with:
  ffmpeg -i in.mp4 -vcodec libx264 -crf 26 -preset slow -movflags +faststart -acodec aac -b:a 96k out.mp4
Poster frame:
  ffmpeg -ss 1.5 -i out.mp4 -frames:v 1 -q:v 3 poster.jpg
Autoplay is muted (browsers require it); the native controls give sound. First language follows the
viewer's browser language, then their last choice.
