/**
 * Portal module registry.
 *
 * Capability packages register a descriptor here; the shell composes navigation
 * from it instead of importing capability internals
 * (`COMPOSABLE_ARCHITECTURE_SPEC.md`).
 */

export interface PortalModule {
  readonly id: string;
  readonly title: string;
  readonly routeIds: readonly string[];
}

/**
 * Build a module registry from the supplied descriptors.
 *
 * @param modules - Module descriptors owned by capability packages.
 * @returns A frozen registry.
 */
export function createPortalModuleRegistry(
  modules: readonly PortalModule[] = [],
): readonly PortalModule[] {
  const ids = new Set<string>();
  for (const module of modules) {
    if (ids.has(module.id)) {
      throw new Error(`duplicate portal module id "${module.id}"`);
    }
    ids.add(module.id);
  }
  return Object.freeze([...modules]);
}
