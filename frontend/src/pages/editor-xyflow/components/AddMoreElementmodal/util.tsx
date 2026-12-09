import JSZip from 'jszip';

export const MIME_BY_EXT = new Map<string, string>([
    ['png', 'image/png'],
    ['jpg', 'image/jpeg'],
    ['jpeg', 'image/jpeg'],
    ['pag', 'application/pag'],
    ['ttf', 'font/ttf'],
]);

export const isSkippableZipPath = (path: string) => {
    const base = path.split('/').pop() || '';
    return (
      !base ||
      path.startsWith('__MACOSX/') ||
      path.includes('/__MACOSX/') ||
      base.startsWith('.')
    );
};

export const getExt = (name: string) => {
    const dot = name.lastIndexOf('.');
    return dot >= 0 ? name.slice(dot + 1).toLowerCase() : '';
};

export const isZipFile = (file: File) => {
    return file.type === 'application/zip' ||
    file.type === 'application/x-zip-compressed' ||
    getExt(file.name) === 'zip';
}

export const mergeFiles = (prev: File[], next: File[]) => {
    const map = new Map(prev.map((file) => [file.name, file]));
    next.forEach((file) => {
      map.set(file.name, file);
    });
    return Array.from(map.values());
  };

/** 合并文件时给新进来的重新猜，老的保留用户已经改过的选择 */
export const mergeTargets = (
    prevTargets: Record<string, string>,
    nextFiles: File[],
    mergedFiles: File[],
    guessTarget: (filename: string) => string | undefined,
) => {
    const nextNames = new Set(nextFiles.map((file) => file.name));
    const next: Record<string, string> = {};
    mergedFiles.forEach((file) => {
      if (nextNames.has(file.name)) {
        const guessed = guessTarget(file.name);
        if (guessed) next[file.name] = guessed;
        return;
      }
      if (prevTargets[file.name]) next[file.name] = prevTargets[file.name];
    });
    return next;
  };
export const extractFromZip = async (file: File, ASSET_EXT: Set<string>) => {
    const zip = await JSZip.loadAsync(file);
    const assets: File[] = [];
    for (const [path, entry] of Object.entries(zip.files)) {
      if (!entry || entry.dir || isSkippableZipPath(path)) continue;
      const name = path.split('/').pop() || '';
      if (!ASSET_EXT.has(getExt(name))) continue;
      const blob = await entry.async('blob');
      assets.push(
        new File([blob], name, { type: MIME_BY_EXT.get(getExt(name)) ?? '' }),
      );
    }
    return assets;
  };