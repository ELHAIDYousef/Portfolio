const DRIVE_ID = /^[A-Za-z0-9_-]{20,80}$/;

/** A Drive file id is a long run of letters, digits, "-" or "_". Anything else is refused. */
export function isValidDriveId(id: string): boolean {
  return DRIVE_ID.test(id);
}

/** Embeddable player URL for a shared Drive video. Call only with a valid id. */
export function driveEmbedUrl(id: string): string {
  return `https://drive.google.com/file/d/${id}/preview`;
}
