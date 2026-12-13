export interface Species {
	readonly id: string;
	readonly name: string;
}

export interface ContentPack {
	readonly id: string;
	readonly species: readonly Species[];
}

export class ContentPackError extends Error {
	readonly issues: readonly string[];

	constructor(issues: readonly string[]) {
		super(`Invalid content pack:\n${issues.join("\n")}`);
		this.name = "ContentPackError";
		this.issues = issues;
	}
}

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function loadContentPack(data: unknown): ContentPack {
	const issues: string[] = [];
	const pack = readRecord(data, "pack", ["id", "species"], issues);
	if (pack === undefined) {
		throw new ContentPackError(issues);
	}

	const id = readId(pack.id, "pack.id", issues);
	const species: Species[] = [];
	const rawSpecies = pack.species;
	if (!Array.isArray(rawSpecies)) {
		issues.push("pack.species: expected an array");
	} else {
		const seenIds = new Set<string>();
		rawSpecies.forEach((entry: unknown, index) => {
			const path = `pack.species[${index}]`;
			const record = readRecord(entry, path, ["id", "name"], issues);
			if (record === undefined) {
				return;
			}
			const speciesId = readId(record.id, `${path}.id`, issues);
			const name = readText(record.name, `${path}.name`, issues);
			if (speciesId !== undefined && seenIds.has(speciesId)) {
				issues.push(`${path}.id: duplicate id "${speciesId}"`);
			}
			if (speciesId !== undefined && name !== undefined) {
				seenIds.add(speciesId);
				species.push({ id: speciesId, name });
			}
		});
	}

	if (issues.length > 0 || id === undefined) {
		throw new ContentPackError(issues);
	}
	return { id, species };
}

function readRecord(
	value: unknown,
	path: string,
	allowedKeys: readonly string[],
	issues: string[],
): Record<string, unknown> | undefined {
	if (typeof value !== "object" || value === null || Array.isArray(value)) {
		issues.push(`${path}: expected an object`);
		return undefined;
	}
	for (const key of Object.keys(value)) {
		if (!allowedKeys.includes(key)) {
			issues.push(`${path}.${key}: unknown field`);
		}
	}
	return value as Record<string, unknown>;
}

function readId(
	value: unknown,
	path: string,
	issues: string[],
): string | undefined {
	if (typeof value !== "string" || !ID_PATTERN.test(value)) {
		issues.push(`${path}: expected lowercase kebab-case id`);
		return undefined;
	}
	return value;
}

function readText(
	value: unknown,
	path: string,
	issues: string[],
): string | undefined {
	if (typeof value !== "string" || value.trim() === "") {
		issues.push(`${path}: expected non-empty text`);
		return undefined;
	}
	return value;
}
