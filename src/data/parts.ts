export type SaberPart = {
  id: string;
  name: string;
  image: string;
  finish: string;
};

function parsePart(path: string, image: string): SaberPart {
  const filename = path.split("/").pop() ?? "";
  const match = filename.match(/^(.+?)-(.+?)--(.+?)\.png$/);

  if (!match) {
    throw new Error(`Invalid part filename: ${filename}`);
  }

  const [, id, name, finish] = match;

  return {
    id: `${id}-${name}-${finish}`,
    name,
    finish,
    image,
  };
}

function loadParts(glob: Record<string, string>): SaberPart[] {
  return Object.entries(glob)
    .map(([path, image]) => parsePart(path, image))
    .sort((a, b) => a.id.localeCompare(b.id));
}

export const emitter = loadParts(
  import.meta.glob("../img/parts/emitter/*/*.png", {
    eager: true,
    query: "?url",
    import: "default",
  }) as Record<string, string>
);

export const switches = loadParts(
  import.meta.glob("../img/parts/switches/*/*.png", {
    eager: true,
    query: "?url",
    import: "default",
  }) as Record<string, string>
);

export const body = loadParts(
  import.meta.glob("../img/parts/body/*/*.png", {
    eager: true,
    query: "?url",
    import: "default",
  }) as Record<string, string>
);

export const pommel = loadParts(
  import.meta.glob("../img/parts/pommel/*/*.png", {
    eager: true,
    query: "?url",
    import: "default",
  }) as Record<string, string>
);