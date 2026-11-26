// Museum of the Year 3000 — a make.fun bounty entry.
//
// The task: one line. Not one paragraph, not a tasteful little essay —
// a single line of text, printed to stdout, that reads like the plaque
// beside an exhibit in a museum one thousand years from now, when the
// curators of the year 3000 look back at us the way we look back at
// people who treated headaches by drilling holes in their skulls.
//
// The joke this entry is built around: the group chat. Forty-seven
// people, all typing "lol" at the same instant, and not one of them
// laughing. It is the most honest artifact our century produced, and
// the year 3000 will absolutely put it behind glass.
//
// Gate rules this program holds itself to:
//   - exactly one line of output (a single trailing newline is fine),
//   - the line stays comfortably short — a plaque, not a pamphlet,
//   - the output is deterministic: same line, every run, forever.

// ---------------------------------------------------------------------------
// Exhibit data
// ---------------------------------------------------------------------------

/** The wing of the museum this artifact lives in. */
const WING = "Hall of Everyday Rituals";

/** Catalogue number assigned by the (very patient) archivists of 3000. */
const EXHIBIT_NUMBER = 214;

/** What the artifact is called on its little brass plate. */
const ARTIFACT_NAME = "Group Chat";

/** The year the artifact was recovered from, give or take a backup cycle. */
const ARTIFACT_YEAR = 2025;

/** How many humans were sealed inside the artifact when it was found. */
const OCCUPANTS = 47;

/** The sacred word every occupant typed at the exact same moment. */
const SACRED_WORD = "lol";

// ---------------------------------------------------------------------------
// Plaque construction
// ---------------------------------------------------------------------------

/**
 * Formats the catalogue header of the plaque, the part a visitor reads
 * before deciding whether the exhibit is worth their remaining lifespan.
 *
 * Example: Exhibit 214 — "Group Chat" (2025):
 */
function catalogueHeader(): string {
  return `Exhibit ${EXHIBIT_NUMBER} — "${ARTIFACT_NAME}" (${ARTIFACT_YEAR}):`;
}

/**
 * The field notes of the archaeologist who opened the artifact and
 * immediately understood our entire civilisation.
 */
function fieldNotes(): string {
  return (
    `${OCCUPANTS} humans typed "${SACRED_WORD}" at the exact same moment; ` +
    `not one of them was laughing.`
  );
}

/**
 * The warning every museum puts on the glass and every visitor ignores.
 * In this case the warning is also the punchline, which is efficient.
 */
function glassWarning(): string {
  return "Please do not tap the glass — they're still in there.";
}

/**
 * Assembles the full plaque line from its three parts, joined by single
 * spaces so the engravers of 3000 only have to carve it once.
 */
function buildPlaqueLine(): string {
  return [catalogueHeader(), fieldNotes(), glassWarning()].join(" ");
}

// ---------------------------------------------------------------------------
// Gate validation — the plaque must obey the entry rules before it prints
// ---------------------------------------------------------------------------

/** A plaque is short. If it needs a second breath, it is a lecture. */
const MAX_LINE_LENGTH = 200;

/** The one unforgivable sin: a second line sneaking into the output. */
const FORBIDDEN_LINE_BREAKS = ["\n", "\r"];

/**
 * Checks a candidate line against the entry gate.
 *
 * Returns a list of problems; an empty list means the line may be shown
 * to the public of the year 3000 without embarrassing our century.
 */
function validatePlaqueLine(line: string): string[] {
  const problems: string[] = [];

  if (line.length === 0) {
    problems.push("the plaque is blank — the void exhibit is down the hall");
  }
  if (line.length > MAX_LINE_LENGTH) {
    problems.push(
      `the plaque is ${line.length} characters; the gate allows at most ${MAX_LINE_LENGTH}`,
    );
  }
  for (const breakChar of FORBIDDEN_LINE_BREAKS) {
    if (line.includes(breakChar)) {
      problems.push("the plaque contains a line break; one line means one line");
    }
  }
  if (line.trim() !== line) {
    problems.push("the plaque has stray whitespace at its edges; curators notice");
  }
  if (!line.includes(ARTIFACT_NAME)) {
    problems.push(`the plaque never names the artifact ("${ARTIFACT_NAME}")`);
  }

  return problems;
}

// ---------------------------------------------------------------------------
// Main — hang the plaque on the wall
// ---------------------------------------------------------------------------

/**
 * Builds the plaque, inspects it against the gate, and prints it.
 *
 * If validation ever failed, the program would rather close the museum
 * for the day (exit non-zero, print nothing to stdout) than hang a
 * non-compliant plaque. It will not fail: the line above is fixed,
 * short, single, and — the occupants insist — still not laughing.
 */
function main(): void {
  const line = buildPlaqueLine();
  const problems = validatePlaqueLine(line);

  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`Museum closed today: ${problem}`);
    }
    process.exit(1);
  }

  console.log(line);
}

main();
