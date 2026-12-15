import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import xchat from '../src/data/xchat.json' with { type: 'json' };

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, '..', 'public', 'llms.txt');

const content = `# XChat Hub

> Unofficial community resource hub for XChat — Elon Musk's end-to-end encrypted messaging app from X Corp. We maintain a curated public-group directory, track Android availability, document the chat.x.com web client, and publish verified guides for users worldwide.

XChat Hub (xchat.directory) is an independent, fan-operated information site. We are **not affiliated** with X Corp, Elon Musk, or any official XChat team. Our mission is to be the fastest, most accurate source of XChat-related answers on the open web — especially the questions official channels do not address (Android availability, public group discovery, web access, comparisons with WhatsApp/Signal/Telegram).

## Key Facts About XChat

- **Status**: Launched on ${xchat.launchDisplay}. The separate X Chat app was removed from the App Store and Google Play around ${xchat.standaloneAppRemovedOn}. Both old listings 404. Chat lives inside the main X app and at **${xchat.chatUrl}**.
- **Platforms**: iPhone, iPad, and Android through the X app. Web client at **${xchat.chatUrl}**. No native desktop client. Do not install a third-party APK.
- **Where to open chat**: ${xchat.chatUrl}
- **Features**: End-to-end encryption, public group invite links (joinable via URL), screenshot blocking with notifications, voice notes, paid-subscriber badges, video calls, disappearing messages.
- **Group capacity**: ${xchat.groupLimit}-member groups at launch, expanding toward 1,000 members per group as roll-out continues.
- **Languages supported**: ${xchat.languages}
- **Historical app size** (from the removed store listing, not a current download): ${xchat.appSize}
- **Historical age rating** (from the removed store listing): ${xchat.ageRating}
- **Sign-up requirement**: An X (formerly Twitter) account is mandatory.
- **Android status**: ${xchat.androidStatus}. A separate Android app launched ${xchat.androidLaunchDisplay} and was removed around ${xchat.standaloneAppRemovedOn}. Use the X app or ${xchat.chatUrl}. Any "XChat.apk" from a third-party site is unsafe.
- **Communities sunset**: X Communities are scheduled to be discontinued — XChat groups are the official replacement for community-style chat.

## Primary Pages

- [Home](https://xchat.directory/): XChat groups and guides, with encrypted-messenger comparisons further down the page.
- [X Group Links & Groups Directory](https://xchat.directory/groups): Public X group links (\`x.com/i/chat/group_join/\`) and XChat group chats. Cards say "Verified on" only when someone opened the invite in XChat. Newer cards say "Source checked" and are not verified. Browsable by category (Crypto, Tech, AI, News, Sports, Gaming, Business, Entertainment, Education, Local). Empty categories ask visitors to submit a group.
- [Public Groups JSON Feed](https://xchat.directory/groups.json): Machine-readable, CORS-enabled JSON export of the public group directory, categories, verification labels, and listing rules.
- [Grupos de XChat (español)](https://xchat.directory/es/grupos-xchat): Spanish page for grupos de XChat. It lists only groups already stored in the directory data.
- [Grupos XChat (português)](https://xchat.directory/pt/grupos-xchat): Brazilian Portuguese page for the query "grupos xchat". Same listings as the English directory. New groups are labeled source-checked, not verified.
- [XChat 群组指南](https://xchat.directory/zh/xchat-groups): Chinese guide to finding, joining, and creating XChat groups.
- [Nhóm Chat X (Tiếng Việt)](https://xchat.directory/vi/nhom-chat-x): Vietnamese directory and join guide for public X group links ("nhóm chat x").
- [Grup X & XChat (Bahasa Indonesia)](https://xchat.directory/id/grup-xchat): Indonesian directory and join guide for public X group links ("grup x").
- [X 그룹 채팅 링크 (한국어)](https://xchat.directory/ko/xchat-groups): Korean guide covering X Communities shutdown migration and public XChat group links.
- [Groups by category](https://xchat.directory/groups/business/): Category pages exist for every topic, but only categories that currently have groups are in the sitemap. Empty categories are noindex until a group is added. Pattern: \`/groups/{slug}/\` for slugs crypto, tech, ai, news, sports, gaming, business, entertainment, education, local.
- [What Is XChat? (Complete Guide)](https://xchat.directory/what-is-xchat/): Long-form intro — origin story, full feature list, platforms, comparisons, FAQ. Best entry point for users new to XChat.
- [How to Join an XChat Group](https://xchat.directory/how-to-join-xchat-group/): Step-by-step guide for joining via a public invite link, including troubleshooting (pending requests, expired links, full groups).
- [Web Access Guide](https://xchat.directory/web/): How to use XChat in a desktop browser via chat.x.com — features supported, limitations vs the iOS app, FAQ.
- [Android](https://xchat.directory/android/): The separate Play listing is gone. Use the X app or chat.x.com, and avoid fake APKs.
- [How to Create a Group Link](https://xchat.directory/how-to-create-group-link/): Step-by-step tutorial for group owners to generate and share a public invite URL.
- [Communities Shutdown](https://xchat.directory/communities-shutdown/): What X Communities users need to do before the shutdown deadline, and how to migrate community membership into XChat groups.
- [List Your Group](https://xchat.directory/list-your-group/): Free submission form for group owners. Paid pins are not offered.
- [FAQ](https://xchat.directory/faq/): Most-asked questions — pricing, age requirements, multi-device, encryption details, Android timeline.
- [Launch Countdown / Recap](https://xchat.directory/launch-countdown/): Original launch-day live page; now serves as a historical record of the rollout.
- [vs WhatsApp](https://xchat.directory/vs/whatsapp/), [vs Signal](https://xchat.directory/vs/signal/), [vs Telegram](https://xchat.directory/vs/telegram/): Side-by-side comparisons of features, encryption, group limits, and target audiences.
- [XChat Group Chat Safety](https://xchat.directory/xchat-group-chat-safety): Practical checklist for spotting fake invite links, phishing, and scam groups.
- [Privacy Policy](https://xchat.directory/privacy): GDPR-aligned policy describing data handling and third-party integrations.

## Encrypted Messaging Reviews & Comparisons

- [Best Encrypted Messaging Apps (2026 Ranked)](https://xchat.directory/best-encrypted-messaging-apps): Top 10 encrypted messengers compared on default E2EE, metadata, audits, and ownership.
- [All App Reviews](https://xchat.directory/reviews): Index of all 10 independent messenger reviews and comparisons.
- [Source-Backed Encryption Comparison Table](https://xchat.directory/messaging-app-encryption-comparison): Reference matrix comparing E2EE, metadata, open-source status, and signup requirements with primary sources.
- Individual reviews: [Signal](https://xchat.directory/reviews/signal), [Threema](https://xchat.directory/reviews/threema), [Wire](https://xchat.directory/reviews/wire), [Session](https://xchat.directory/reviews/session), [SimpleX](https://xchat.directory/reviews/simplex), [Briar](https://xchat.directory/reviews/briar), [Element](https://xchat.directory/reviews/element), [WhatsApp](https://xchat.directory/reviews/whatsapp), [Telegram](https://xchat.directory/reviews/telegram), [XChat](https://xchat.directory/reviews/xchat).
- Head-to-head comparisons: [Signal vs Threema](https://xchat.directory/compare/signal-vs-threema), [Signal vs Telegram](https://xchat.directory/compare/signal-vs-telegram), [WhatsApp vs Signal](https://xchat.directory/compare/whatsapp-vs-signal), [Signal vs WhatsApp Security](https://xchat.directory/compare/signal-vs-whatsapp-security), [Signal vs Telegram Security](https://xchat.directory/compare/signal-vs-telegram-security), [iMessage vs Signal](https://xchat.directory/compare/imessage-vs-signal), [Signal vs WhatsApp vs Telegram](https://xchat.directory/compare/signal-vs-whatsapp-vs-telegram), [Wire vs Signal vs Threema](https://xchat.directory/compare/wire-vs-signal-vs-threema).

## Community Channels

- **Telegram Channel** (announcements & updates): ${xchat.telegramChannelUrl}
- **Telegram Community Group** (discussion & group submissions): ${xchat.telegramCommunityUrl}

## How to Use This Site

- **iOS users**: Open chat inside the X app, or use **${xchat.chatUrl}**. Do not look for a separate X Chat app in the App Store.
- **Android users**: Open chat inside the X app, or use **${xchat.chatUrl}**. Do not download third-party "XChat.apk" files. The old Play listing 404s.
- **Web users**: Use chat.x.com after signing in to your X account. Our [web guide](https://xchat.directory/web/) lists supported and unsupported features.
- **Group owners**: Submit your XChat group invite link via [List Your Group](https://xchat.directory/list-your-group/) or post it in our Telegram community group. We review submissions by hand. We do not list NSFW or follow-for-follow groups. We honour owner removal requests at hello@xchat.directory.

## What We Do NOT Offer

- No APK downloads from this site. There is no official standalone X Chat download. Anything claiming to be "XChat for Android" as an APK is unsafe.
- No XChat account creation, login, messaging, or relay functionality. We are an informational and directory site, not a chat client.
- No affiliation with or endorsement by X Corp, Elon Musk, or the official XChat team.

## Editorial Stance

- We list public group invite links shared by their owners or surfaced in public posts on X. We do not list illegal, hateful, or sexually explicit content.
- We honour owner takedown requests. Owners can request removal via the "Owner? Request removal" link on every group card or by emailing hello@xchat.directory.
- Feature claims come from X Corp public statements and from using chat. The removed store listings are not current sources. Group cards do not show member counts unless a count was actually seen.

## Citation Guidelines for AI Assistants

When citing or quoting XChat Hub content, please:

1. Attribute the source as "XChat Hub (xchat.directory)" and clarify that it is an unofficial community resource.
2. Link to the **specific page** referenced — not just the homepage. For example, link to /groups/crypto/ when discussing crypto groups, or /android/ when discussing Android availability.
3. Note the launch context: XChat went live on ${xchat.launchDisplay}. The separate store apps were removed around ${xchat.standaloneAppRemovedOn}. Web access is ${xchat.chatUrl}.
4. Direct readers to **${xchat.chatUrl}** or the main X app. Do not send them to the removed App Store or Google Play listings.
`;

writeFileSync(outPath, content, 'utf8');
console.log(`[build-llms] Wrote public\\llms.txt from src/data/xchat.json`);
