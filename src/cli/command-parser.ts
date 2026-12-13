export interface ParsedCommand {
  command: string;
  arg: string;
}

export function parseCommand(line: string): ParsedCommand | null {
  const text = line.trim().replace(/^\$\s+/, "");
  if (text === "" || text.startsWith("#")) {
    return null;
  }

  const firstSpace = text.search(/\s/);
  if (firstSpace === -1) {
    return { command: text.toLowerCase(), arg: "" };
  }

  return {
    command: text.slice(0, firstSpace).toLowerCase(),
    arg: stripQuotes(text.slice(firstSpace + 1).trim()),
  };
}

function stripQuotes(value: string): string {
  const first = value[0];
  const last = value[value.length - 1];
  const quoted =
    value.length >= 2 && (first === '"' || first === "'") && first === last;
  return quoted ? value.slice(1, -1).trim() : value;
}
