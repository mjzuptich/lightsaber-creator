export type PartType = "emitter" | "switches" | "body" | "pommel";

export type SaberPart = {
  id: string;
  name: string;
  image: string;
  finish: string;
  partType: PartType;
};

export type SelectedSaberPart = {
  name: string;
  finish: string;
  partType: PartType;
};

export type SelectedSaberParts = Record<PartType, SelectedSaberPart>;

function parsePart(path: string, image: string): SaberPart {
  const filename = path.split("/").pop() ?? "";
  const match = filename.match(/^(.+?)-(.+?)--(.+?)\.png$/);
  const partType = path.split("/").slice(-3, -2)[0];

  if (!match) {
    throw new Error(`Invalid part filename: ${filename}`);
  }

  const [, id, name, finish] = match;
  
  return {
    id: `${id}-${name}-${finish}`,
    name,
    finish,
    image,
    partType: partType as PartType,
  };
}

function loadParts(glob: Record<string, string>): SaberPart[] {
  return Object.entries(glob)
    .map(([path, image]) => parsePart(path, image))
    .sort((a, b) => a.id.localeCompare(b.id));
}

export const saberParts = {
  emitter: loadParts(
    import.meta.glob("../img/parts/emitter/*/*.png", {
      eager: true,
      query: "?url",
      import: "default",
    }) as Record<string, string>
  ),
  switches: loadParts(
    import.meta.glob("../img/parts/switches/*/*.png", {
      eager: true,
      query: "?url",
      import: "default",
    }) as Record<string, string>
  ),
  body: loadParts(
    import.meta.glob("../img/parts/body/*/*.png", {
      eager: true,
      query: "?url",
      import: "default",
    }) as Record<string, string>
  ),
  pommel: loadParts(
    import.meta.glob("../img/parts/pommel/*/*.png", {
      eager: true,
      query: "?url",
      import: "default",
    }) as Record<string, string>
  ),
};