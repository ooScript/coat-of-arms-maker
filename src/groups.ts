/**
 * Pure symbol-group operations and non-destructive raster tint edits for the Layers panel and canvas gestures.
 * Inputs are portable designs and selected IDs; outputs preserve member names,
 * Unicode-safe group suffixes, mode-aware drawing bounds and immutable snapshots for one-step undo. See src/README.md.
 */
import { illustrations } from './catalog';
import { chargeBounds } from './achievement';
import { isUpload } from './uploads';
import { clamp, distinguishLayers, nameKey, nameLimit, newLayer, type Design, type Layer } from './model';

export function memberIds(design: Design, id: string): string[] {
  const active = design.layers.find((layer) => layer.id === id);
  return active
    ? design.layers
        .filter((layer) => layer.id === id || (!!active.group && layer.group === active.group))
        .map((layer) => layer.id)
    : [];
}
/** Applies one image color to raster members without changing vector fills or group geometry. */
export function setImageTint(design: Design, id: string, tint?: string): Design {
  if (tint !== undefined && !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(tint)) return design;
  const ids = new Set(memberIds(design, id));
  let changed = false;
  const layers = design.layers.map((layer) => {
    if (
      !ids.has(layer.id) ||
      (!illustrations.has(layer.symbol) && !isUpload(layer.symbol)) ||
      (layer.tint === tint && (tint !== undefined || !Object.hasOwn(layer, 'tint')))
    )
      return layer;
    changed = true;
    const copy = { ...layer };
    if (tint === undefined) delete copy.tint;
    else copy.tint = tint;
    return copy;
  });
  return changed ? { ...design, layers } : design;
}

export function groupName(design: Design, stem = 'Group'): string {
  const used = new Set(design.layers.map((layer) => nameKey(layer.group ?? '')));
  let name = stem.slice(0, nameLimit).replace(/[\uD800-\uDBFF]$/u, ''),
    n = 2;
  while (used.has(nameKey(name))) {
    const suffix = ' ' + n++;
    name = stem.slice(0, nameLimit - suffix.length).replace(/[\uD800-\uDBFF]$/u, '').trimEnd() + suffix;
  }
  return name;
}
export function groupLayers(design: Design, ids: string[]): Design {
  const selected = new Set(ids.flatMap((id) => memberIds(design, id)));
  if (selected.size < 2) return design;
  const group = groupName(design);
  const members = design.layers
    .filter((layer) => selected.has(layer.id))
    .map((layer) => ({ ...layer, group }));
  const top = Math.max(...design.layers.map((layer, i) => (selected.has(layer.id) ? i : -1)));
  return {
    ...design,
    layers: design.layers.flatMap((layer, i) =>
      i === top ? members : selected.has(layer.id) ? [] : [layer],
    ),
  };
}
export function ungroupLayers(design: Design, group: string): Design {
  return {
    ...design,
    layers: design.layers.map((layer) => {
      if (layer.group !== group) return layer;
      const copy = { ...layer };
      delete copy.group;
      return copy;
    }),
  };
}
export function renameGroup(design: Design, group: string, input: string): Design | null {
  const name = input.trim().normalize('NFC');
  if (
    !name ||
    name.length > nameLimit ||
    /[\p{Cc}\u2028\u2029]/u.test(name) ||
    design.layers.some(
      (layer) => layer.group && layer.group !== group && nameKey(layer.group) === nameKey(name),
    )
  )
    return null;
  return {
    ...design,
    layers: design.layers.map((layer) => (layer.group === group ? { ...layer, group: name } : layer)),
  };
}
// An oriented frame fitting every member keeps both handles on the same pivot as
// the rotation/scale transform. The chosen member supplies its local axis.
export function groupFrame(design: Design, active: Layer) {
  if (!active.group) return { ...active, width: active.size, height: active.size };
  const members = design.layers.filter((l) => l.group === active.group);
  const x = members.reduce((s, l) => s + l.x, 0) / members.length;
  const y = members.reduce((s, l) => s + l.y, 0) / members.length;
  const angle = (-active.rotation * Math.PI) / 180;
  let width = 0,
    height = 0;
  for (const l of members) {
    const dx = l.x - x,
      dy = l.y - y;
    const tilt = angle + (l.rotation * Math.PI) / 180;
    const edge = l.size * (Math.abs(Math.cos(tilt)) + Math.abs(Math.sin(tilt)));
    width = Math.max(width, 2 * Math.abs(dx * Math.cos(angle) - dy * Math.sin(angle)) + edge);
    height = Math.max(height, 2 * Math.abs(dx * Math.sin(angle) + dy * Math.cos(angle)) + edge);
  }
  return { ...active, x, y, width, height };
}
export function transformMembers(design: Design, id: string, input: Partial<Layer>): Design {
  const ids = new Set(memberIds(design, id));
  const active = design.layers.find((layer) => layer.id === id);
  if (!active) return design;
  if (
    [input.x, input.y, input.size, input.rotation].some(
      (value) => value !== undefined && !Number.isFinite(value),
    )
  )
    return design;
  const { minX, minY, maxX, maxY } = chargeBounds(design);
  if (ids.size === 1)
    return {
      ...design,
      layers: design.layers.map((layer) =>
        layer.id === id
          ? {
              ...layer,
              ...input,
              x: clamp(input.x ?? layer.x, minX, maxX),
              y: clamp(input.y ?? layer.y, minY, maxY),
              size: clamp(input.size ?? layer.size, 20, 480),
            }
          : layer,
      ),
    };
  const members = design.layers.filter((layer) => ids.has(layer.id));
  const cx = members.reduce((sum, layer) => sum + layer.x, 0) / members.length;
  const cy = members.reduce((sum, layer) => sum + layer.y, 0) / members.length;
  const dx = clamp(
    (input.x ?? active.x) - active.x,
    minX - Math.min(...members.map((l) => l.x)),
    maxX - Math.max(...members.map((l) => l.x)),
  );
  const dy = clamp(
    (input.y ?? active.y) - active.y,
    minY - Math.min(...members.map((l) => l.y)),
    maxY - Math.max(...members.map((l) => l.y)),
  );
  let ratio = (input.size ?? active.size) / active.size;
  let maximum = Math.min(...members.map((l) => 480 / l.size));
  for (const l of members) {
    if (l.x !== cx) maximum = Math.min(maximum, (l.x > cx ? maxX - cx : cx - minX) / Math.abs(l.x - cx));
    if (l.y !== cy) maximum = Math.min(maximum, (l.y > cy ? maxY - cy : cy - minY) / Math.abs(l.y - cy));
  }
  ratio = clamp(ratio, Math.max(...members.map((l) => 20 / l.size)), maximum);
  const degrees = (input.rotation ?? active.rotation) - active.rotation;
  const angle = (degrees * Math.PI) / 180;
  const reflect = input.flip !== undefined && active.flip !== input.flip;
  const layers = design.layers.map((layer) => {
    if (!ids.has(layer.id)) return layer;
    const x = (layer.x - cx) * ratio * (reflect ? -1 : 1),
      y = (layer.y - cy) * ratio;
    return {
      ...layer,
      x: cx + x * Math.cos(angle) - y * Math.sin(angle) + dx,
      y: cy + x * Math.sin(angle) + y * Math.cos(angle) + dy,
      size: clamp(layer.size * ratio, 20, 480),
      rotation: ((reflect ? -layer.rotation : layer.rotation) + degrees) % 360,
      ...(input.color !== undefined ? { color: input.color } : {}),
      ...(input.flip !== undefined ? { flip: layer.flip !== (active.flip !== input.flip) } : {}),
    };
  });
  if (
    layers.some(
      (layer) =>
        ids.has(layer.id) &&
        (layer.x < minX - 0.00001 ||
          layer.x > maxX + 0.00001 ||
          layer.y < minY - 0.00001 ||
          layer.y > maxY + 0.00001),
    )
  )
    return design;
  return {
    ...design,
    layers: layers.map((layer) =>
      ids.has(layer.id) ? { ...layer, x: clamp(layer.x, minX, maxX), y: clamp(layer.y, minY, maxY) } : layer,
    ),
  };
}
export function reorderMembers(design: Design, id: string, offset: number): Design {
  const ids = new Set(memberIds(design, id));
  const units: Layer[][] = [];
  for (const layer of design.layers) {
    const unit = layer.group && units.find((unit) => unit[0].group === layer.group);
    if (unit) unit.push(layer);
    else units.push([layer]);
  }
  const index = units.findIndex((unit) => unit.some((layer) => ids.has(layer.id)));
  const target = index + offset;
  if (index < 0 || target < 0 || target >= units.length) return design;
  [units[index], units[target]] = [units[target], units[index]];
  return { ...design, layers: units.flat() };
}
export function duplicateMembers(design: Design, id: string): { design: Design; selected: string } | null {
  const ids = new Set(memberIds(design, id));
  const members = design.layers.filter((layer) => ids.has(layer.id));
  if (!members.length || design.layers.length + members.length > 64) return null;
  const group = members[0].group ? groupName(design, members[0].group) : undefined;
  const { maxX, maxY } = chargeBounds(design);
  const dx = Math.min(22, maxX - Math.max(...members.map((l) => l.x)));
  const dy = Math.min(22, maxY - Math.max(...members.map((l) => l.y)));
  const copies = members.map((layer) => {
    const copy = {
      ...layer,
      id: newLayer(layer.symbol).id,
      x: layer.x + dx,
      y: layer.y + dy,
      ...(group ? { group } : {}),
    };
    delete copy.ordinal;
    return copy;
  });
  return {
    design: distinguishLayers({ ...design, layers: [...design.layers, ...copies] }),
    selected: copies[0].id,
  };
}
