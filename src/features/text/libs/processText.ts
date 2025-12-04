export const processSpoilers = (content: string): string => {
  return content
    .replace(/\|\|([^|]+?)\|\|/g, '<span class="spoiler">$1</span>')
    .replace(/\|\|([^|]+)/g, "$1");
};
export const processContent = (content: string): string => {
  let processed = processSpoilers(content);

  processed = processed.replace(/^(\s*)-/gm, "$1- ");

  if (processed.match(/^\s{2,}/m)) {
    processed = "```\n" + processed + "\n```";
  }

  return processed;
};
