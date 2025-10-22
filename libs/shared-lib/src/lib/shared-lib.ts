export function sharedLib(): string {
  return 'shared-lib';
}

export function greet(name: string): string {
  return `Hello, ${name}!`;
}

export interface User {
  id: string;
  name: string;
  email: string;
}