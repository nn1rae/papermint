export function downloadFile(name: string, text: string, type: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Safari on a phone starts the download late, and an address that is already gone breaks it.
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
