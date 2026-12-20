# Testing

## Responsive and interaction testing

Automated Chrome testing with Playwright covered 2560, 1920, 1440, 1280, 1024, 768, 430, 390 and 360 pixel viewports. No horizontal overflow, failed local asset requests or JavaScript runtime errors were detected on the homepage. Independent testing also covered all nine project URLs at each of the nine widths (81 combinations).

Validated main navigation, project filters and direct URLs, page refreshes, screenshot galleries, dialog keyboard navigation and focus restoration, certificate search and category filters, certificate lightbox, recommendation carousel and mobile swipe, social/contact targets, and CV download. External profile services may require authentication.

Axe returned zero automated violations at 1440px and 390px. Tablet layout was visually rechecked after adapting the hero to keep the navigation and contact button separate.

## Lighthouse

Measured locally using Chrome and Lighthouse after the accessibility fixes. The later tablet-only CSS adjustment was visually retested.

| Category | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 100 | 94 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |

Desktop LCP 0.7s, CLS 0.016; mobile LCP 2.8s, CLS 0.078. Scores are measurements from the test environment.

## Content review

The latest CV was checked against the available professional profiles and the project repository documentation. Original recommendations and credential titles were preserved.

New source and documentation text was reviewed with be-human guidance. A local scan of 25 source and documentation files (excluding original recommendation text) found zero Unicode format characters, zero em dashes, and no flagged placeholder or generic marketing phrases. The remove-ai-marks service was unavailable; no AI watermark-removal or detector-evasion claim is made.

The approved source was the visual baseline. Its owner-only preview requests sign-in, so browser comparison used the exact recovered original source.

## Recommendation and certificate update

Playwright rechecked all nine viewport widths, all 14 recommendation previews and dialogs, certificate date ordering, category and text filters, the updated Coursera URL and certificate image sizing. The recommendation card height and carousel control position varied by 0 pixels across all 14 records at each width. No local asset requests failed, JavaScript errors occurred or axe violations were found at 1440px and 390px.

The three Microsoft certificate images were extracted at their native resolution and exported to lossless WebP. The viewer displays them at or below their source dimensions to avoid pixelation from enlargement.
