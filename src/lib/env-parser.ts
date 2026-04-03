export interface EnvVariable {
  id: string;
  key: string;
  value: string;
  comment?: string;
  isComment?: boolean;
  rawLine?: string;
}

export interface ValidationIssue {
  line: number;
  key?: string;
  message: string;
  severity: "error" | "warning";
}

export interface CompareResult {
  onlyInLeft: EnvVariable[];
  onlyInRight: EnvVariable[];
  different: { key: string; leftValue: string; rightValue: string }[];
  same: { key: string; value: string }[];
}

let idCounter = 0;
function genId(): string {
  return `env_${Date.now()}_${idCounter++}`;
}

export function parseEnv(content: string): EnvVariable[] {
  if (!content.trim()) return [];
  const lines = content.split("\n");
  const vars: EnvVariable[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("#")) {
      vars.push({
        id: genId(),
        key: "",
        value: "",
        comment: trimmed.slice(1).trim(),
        isComment: true,
        rawLine: line,
      });
      continue;
    }

    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) {
      vars.push({
        id: genId(),
        key: trimmed,
        value: "",
        rawLine: line,
      });
      continue;
    }

    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();

    // Handle inline comments
    let inlineComment: string | undefined;
    if (
      !value.startsWith('"') &&
      !value.startsWith("'") &&
      value.includes(" #")
    ) {
      const commentIdx = value.indexOf(" #");
      inlineComment = value.slice(commentIdx + 2).trim();
      value = value.slice(0, commentIdx).trim();
    }

    // Strip quotes
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    vars.push({
      id: genId(),
      key,
      value,
      comment: inlineComment,
      rawLine: line,
    });
  }

  return vars;
}

export function serializeEnv(vars: EnvVariable[]): string {
  return vars
    .map((v) => {
      if (v.isComment) return `# ${v.comment || ""}`;
      const needsQuotes = v.value.includes(" ") || v.value.includes("#") || v.value.includes('"');
      const quotedValue = needsQuotes ? `"${v.value}"` : v.value;
      const comment = v.comment ? ` # ${v.comment}` : "";
      return `${v.key}=${quotedValue}${comment}`;
    })
    .join("\n");
}

export function generateEnvExample(vars: EnvVariable[]): string {
  return vars
    .map((v) => {
      if (v.isComment) return `# ${v.comment || ""}`;
      return `${v.key}=`;
    })
    .join("\n");
}

export function validateEnv(content: string): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const lines = content.split("\n");
  const seenKeys = new Map<string, number>();

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;

    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) {
      issues.push({
        line: lineNum,
        message: `Missing "=" separator`,
        severity: "error",
      });
      return;
    }

    const key = trimmed.slice(0, eqIndex);
    const value = trimmed.slice(eqIndex + 1);

    // Spaces around =
    if (key !== key.trim()) {
      issues.push({
        line: lineNum,
        key: key.trim(),
        message: `Trailing space before "="`,
        severity: "warning",
      });
    }
    if (value.length > 0 && value.startsWith(" ") && !value.startsWith(" #")) {
      issues.push({
        line: lineNum,
        key: key.trim(),
        message: `Leading space after "="`,
        severity: "warning",
      });
    }

    // Duplicate keys
    const cleanKey = key.trim();
    if (seenKeys.has(cleanKey)) {
      issues.push({
        line: lineNum,
        key: cleanKey,
        message: `Duplicate key (first seen on line ${seenKeys.get(cleanKey)})`,
        severity: "error",
      });
    } else {
      seenKeys.set(cleanKey, lineNum);
    }

    // Unmatched quotes
    const trimValue = value.trim();
    if (
      (trimValue.startsWith('"') && !trimValue.endsWith('"')) ||
      (trimValue.startsWith("'") && !trimValue.endsWith("'"))
    ) {
      issues.push({
        line: lineNum,
        key: cleanKey,
        message: `Unmatched quote`,
        severity: "error",
      });
    }

    // Key naming
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(cleanKey)) {
      issues.push({
        line: lineNum,
        key: cleanKey,
        message: `Key contains invalid characters`,
        severity: "warning",
      });
    }
  });

  return issues;
}

export function compareEnvs(
  leftVars: EnvVariable[],
  rightVars: EnvVariable[]
): CompareResult {
  const leftMap = new Map<string, string>();
  const rightMap = new Map<string, string>();

  leftVars.filter((v) => !v.isComment).forEach((v) => leftMap.set(v.key, v.value));
  rightVars.filter((v) => !v.isComment).forEach((v) => rightMap.set(v.key, v.value));

  const onlyInLeft: EnvVariable[] = [];
  const onlyInRight: EnvVariable[] = [];
  const different: { key: string; leftValue: string; rightValue: string }[] = [];
  const same: { key: string; value: string }[] = [];

  leftMap.forEach((value, key) => {
    if (!rightMap.has(key)) {
      onlyInLeft.push({ id: genId(), key, value });
    } else if (rightMap.get(key) !== value) {
      different.push({ key, leftValue: value, rightValue: rightMap.get(key)! });
    } else {
      same.push({ key, value });
    }
  });

  rightMap.forEach((value, key) => {
    if (!leftMap.has(key)) {
      onlyInRight.push({ id: genId(), key, value });
    }
  });

  return { onlyInLeft, onlyInRight, different, same };
}

export function exportAsJson(vars: EnvVariable[]): string {
  const obj: Record<string, string> = {};
  vars.filter((v) => !v.isComment).forEach((v) => (obj[v.key] = v.value));
  return JSON.stringify(obj, null, 2);
}

export function exportAsYaml(vars: EnvVariable[]): string {
  return vars
    .filter((v) => !v.isComment)
    .map((v) => {
      const needsQuote = v.value.includes(":") || v.value.includes("#") || v.value.includes(" ") || v.value === "" || v.value === "true" || v.value === "false";
      return `${v.key}: ${needsQuote ? `"${v.value}"` : v.value}`;
    })
    .join("\n");
}

export function exportAsDockerEnvFile(vars: EnvVariable[]): string {
  return vars
    .filter((v) => !v.isComment)
    .map((v) => `${v.key}=${v.value}`)
    .join("\n");
}
