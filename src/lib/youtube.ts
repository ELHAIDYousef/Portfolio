const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

/** A YouTube id is exactly 11 letters, digits, "-" or "_". Anything else is refused. */
export function isValidYouTubeId(id: string): boolean {
  return YOUTUBE_ID.test(id);
}

/** Embed URL on the no-cookie domain. Call only with a valid id. */
export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}
