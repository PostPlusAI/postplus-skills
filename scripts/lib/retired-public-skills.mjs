// Authoring source; the public repository receives an exact generated projection.
export const RETIRED_PUBLIC_SKILLS = [
  'cartoon-ad', 'street-interview-ad', 'authority-ad', 'commercial-ad',
  'voice-batch-runner', 'audio-generation',
  'postplus-shared', 'social-media-extractor', 'generation-router', 'media-router',
  'editing-decision-engine', 'storyboard-grid-writer', 'creative-qa',
  'slideshow-producer', 'subtitle-packager', 'ugc-flow', 'workflow-creation',
  'sourcing-selection', 'shot-by-shot-analysis', 'social-media-publisher',
  'benchmark-to-brief', 'reference-decode', 'ugc-ad', 'before-after-ad',
  'educational-ad', 'lifestyle-ad', 'street-interview',
  'pinterest-search', 'x-research', 'reddit-search', 'youtube-research',
  'google-trends-research', 'facebook-research', 'instagram-research', 'tiktok-research',
  'ads', 'channel-messaging', 'social', 'seo-geo', 'measurement',
  'media-analysis', 'video-transcription', 'audio-transcription', 'postplus-workspace',
];

const AMBIGUOUS_SINGLE_WORD_RETIRED_SKILLS = new Set([
  'ads',
  'measurement',
  'social',
]);

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
}

function isRetiredSkillReferenced(content, name) {
  const escaped = escapeRegExp(name);
  if (!AMBIGUOUS_SINGLE_WORD_RETIRED_SKILLS.has(name)) {
    return new RegExp(`(?<![a-z0-9-])${escaped}(?![a-z0-9-])`, 'u').test(content);
  }

  return (
    new RegExp(`(?:^|\\n)\\s*name:\\s*['"]?${escaped}['"]?(?=$|\\s)`, 'u').test(content) ||
    new RegExp(`(?<![a-z0-9-])${escaped}\\/SKILL\\.md(?![a-z0-9-])`, 'u').test(content) ||
    new RegExp(`skills\\/(?:[a-z0-9-]+\\/)*(?:\\d\\d-)?${escaped}(?![a-z0-9-])`, 'u').test(content) ||
    new RegExp(`\\[${escaped}\\]\\(`, 'u').test(content) ||
    new RegExp(`--skills?(?:\\s+|=)(?:['"\`]?[a-z0-9-]+['"\`]?\\s*,\\s*)*['"\`]?${escaped}(?![a-z0-9-])`, 'iu').test(content) ||
    new RegExp(`(?:^|[\\s*\`'"(-])skills?:\\s*\\[?\\s*(?:['"\`]?[a-z0-9-]+['"\`]?(?:\\s*,\\s*(?:(?:and|or)\\s+)?|\\s+(?:and|or)\\s+))*['"\`]?${escaped}(?![a-z0-9-])`, 'iu').test(content) ||
    new RegExp(`(?<!postplus\\s)\`${escaped}\``, 'u').test(content) ||
    new RegExp(`(?<![a-z0-9-])['"\`]?${escaped}['"\`]?(?:(?:\\s*,\\s*(?:(?:and|or)\\s+)?|\\s+(?:and|or)\\s+|\\s*\\/\\s*)['"\`]?[a-z0-9-]+['"\`]?)*\\s+skills?\\b`, 'iu').test(content)
  );
}

export function assertNoRetiredPublicSkillReferences(content, source) {
  for (const name of RETIRED_PUBLIC_SKILLS) {
    if (isRetiredSkillReferenced(content, name)) {
      throw new Error(`${source}: retired public skill ${name} is not allowed in membership or references.`);
    }
  }
}
