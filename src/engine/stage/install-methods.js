// Preserve class-method descriptors while composing the stage subsystems.
export function installStageMethods(StageClass, methods) {
  const descriptors = Object.getOwnPropertyDescriptors(methods);
  for (const descriptor of Object.values(descriptors))
    descriptor.enumerable = false;
  Object.defineProperties(StageClass.prototype, descriptors);
}
