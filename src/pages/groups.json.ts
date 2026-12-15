/**
 * groups.json.ts — Public read-only JSON feed of xchat.directory group listings.
 *
 * Built statically at `https://xchat.directory/groups.json`.
 * Lets developers, AI agents, and community tools consume the public directory
 * with clean attribution back to https://xchat.directory/groups.
 */
import type { APIRoute } from 'astro';
import {
  DIRECTORY_LAST_UPDATED,
  GROUP_DIRECTORY_ALTERNATES,
  GROUP_LISTING_RULES,
  SORTED_GROUP_DIRECTORY,
  countGroupsInCategory,
  getGroupListingTier,
} from '../data/groups';
import { GROUP_CATEGORY_META } from '../data/groupCategoryMeta';

const SITE = 'https://xchat.directory';

export const GET: APIRoute = () => {
  const categories = GROUP_CATEGORY_META.map((meta) => ({
    slug: meta.slug,
    label: meta.label,
    count: countGroupsInCategory(meta.label),
    url: `${SITE}/groups/${meta.slug}`,
  }));

  const groups = SORTED_GROUP_DIRECTORY.map((group) => ({
    slug: group.slug,
    name: group.name,
    description: group.description,
    category: group.category,
    tags: group.tags,
    inviteUrl: group.inviteUrl,
    sourceType: group.sourceType,
    ...(group.sourceUrl ? { sourceUrl: group.sourceUrl } : {}),
    checkKind: group.checkKind ?? 'verified',
    checkedAt: group.verifiedAt,
    tier: getGroupListingTier(group),
    ...(group.members > 0 ? { members: group.members } : {}),
  }));

  const payload = {
    name: 'XChat Hub — Public X Group Links Directory',
    site: SITE,
    directoryUrl: `${SITE}/groups`,
    submitUrl: `${SITE}/list-your-group`,
    comparisonTableUrl: `${SITE}/messaging-app-encryption-comparison`,
    llmsTxtUrl: `${SITE}/llms.txt`,
    lastUpdated: DIRECTORY_LAST_UPDATED,
    totalGroups: groups.length,
    rules: GROUP_LISTING_RULES,
    languages: GROUP_DIRECTORY_ALTERNATES.filter((a) => a.hreflang !== 'x-default'),
    categories,
    groups,
    attribution: 'Data curated by XChat Hub (https://xchat.directory). Unofficial community directory; not affiliated with X Corp.',
  };

  return new Response(JSON.stringify(payload, null, 2) + '\n', {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
