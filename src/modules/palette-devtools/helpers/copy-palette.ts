export async function copyPalette(
  field: HTMLTextAreaElement,
): Promise<boolean> {
  const doc = field.ownerDocument;
  field.focus();
  field.select();

  try {
    const clipboard = doc.defaultView?.navigator.clipboard;
    if (clipboard) {
      await clipboard.writeText(field.value);
      return true;
    }
  } catch {
    // Embedded devtools may deny the Clipboard API but allow a copy command.
  }

  field.focus();
  field.select();
  try {
    return doc.execCommand("copy");
  } catch {
    return false;
  }
}
