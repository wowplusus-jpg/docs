export function assertNever(value: never, context = 'unhandled case'): never {
  throw new Error(`${context}: ${JSON.stringify(value)}`);
}
