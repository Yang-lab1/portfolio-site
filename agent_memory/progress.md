## 2026-12-17 Vertical cabinet layout

The owner approved the shared industrial ProjectDetail layout for vertical-precision-storage. Keep the back button and introduction before the full-width workshop, original touchscreen PNG and front view. Do not use the horizontal cabinet film opener on this project.

## 2026-12-17 Vertical cabinet detail

The vertical cabinet has its own `vertical-precision-storage` URL. Keep the legacy `ufei-precision-cabinet` route on Miro AI. The approved `select-six.png` is the unmodified owner upload (SHA-256 `8255ffd6f78885d0342923d8d655e81ec0929e199ab871cd97b153251c115e9b`). No video or screen overlay.

## 2026-12-17 Horizontal cabinet detail

The horizontal cabinet story uses press-six.png with the original panel readouts clipped around the finger on bin 6. Keep bag-woven.png after the indicator. The indicator changes 1.5 seconds after its caption enters view.

# 2026-07-10 Watch deployment verification

## 2026-10-08 Wafer Crusher
- User authorized implementation and production deployment; shared industrial-project layout required.
- Added six exact PNG copies under public/portfolio/wafer-crusher; all hashes match the approved v3 package.
- Hero carousel slot 0 now opens wafer-crusher. Miro data and six homepage entries remain.
- Build passed using bundled Node and Vite CLI (npm shim unavailable); Playwright desktop 1440x1000 / mobile 390x844 passed: six images, native ratios, header bounds, no overflow, no errors, language/back navigation.
- Browser plugin unavailable; regular Playwright used. Evidence outside repository: ../wafer-release-qa/.
- GitHub push and production verification pending at this checkpoint.
# 2026-07-15 Portable Business Case scroll annotations
- Added three sparse narrative bridge blocks to the Portable Business Case detail page, following the site's existing image-to-image explanation style rather than adding text after every image.
- Added scroll-linked annotation overlays to the rotary-latch image and the internal operation-panel image. The lock image has 2 callouts; the panel image has 7 callouts covering the workflow controls.
- User selected Product Design option 1, so labels now use a precise edge-rail style: fine connector lines, small dots, no card-like label boxes, and subtle text halo only for readability.
- Follow-up label placement pass moved latch, touchscreen, work-phone, and simulated-weighing copy into nearby white space so labels do not sit on top of the product body.
- Final connector pass repositioned the touchscreen, side-output, and both latch labels to match the user's latest markup. It also fixed the underlying `200px` SVG dash animation limit that had truncated long connectors; the full line now reaches each target dot continuously.
- Local build passed; desktop, Chinese-language, and mobile browser QA confirmed the annotated panels have no horizontal overflow.
- Evidence generated: `tmp/portable-annotation-option1-qa/desktop-locks-final.png`, `tmp/portable-annotation-option1-qa/desktop-panel-final.png`, `tmp/portable-annotation-option1-qa/desktop-panel-zh-final.png`, `tmp/portable-annotation-option1-qa/mobile-panel-final.png`, and `tmp/portable-annotation-option1-qa/desktop-panel-scroll.webm`.
- Status: local preview complete; waiting for user visual confirmation before push/deploy.

- The watch card image now receives the same dynamic clip-path and skewY deformation as its side frame.
- The watch detail page contains exactly two user-provided assets in order, with both figures rendered at 21:9; both assets load after scrolling into view.
- Local and production Playwright checks passed with zero horizontal overflow and no browser errors.
- GitHub commit `1f0f46c` is pushed. Vercel production deployment `dpl_HYRpPKzS898A5SXkLRBcJzo4QFns` is Ready at `https://portfolio-site-three-rose.vercel.app/`.

# 2026-07-10 手表卡片形变与详情页素材替换
- 将 `heart-bracelet` 手表项目详情页画廊替换为 `heart-bracelet-detail-01.png`、`heart-bracelet-detail-02.png`，按顺序展示。
- 详情页两个 figure 统一使用 21:9 容器；第一张保持完整内容并在黑底中 contain，第二张按原比例铺满。
- 三卡轮播的侧卡图片同步使用与外框相同的 clip-path 和动态 skewY，避免只变形边框而图片仍保持矩形。
- 本地构建和 Playwright 桌面/移动端验证通过，横向溢出为 0；当前准备提交并部署。

# 2026-07-10 Miro single-entry correction
- User clarified that the three-card rotating showcase layout from image 2 is correct; only the center Miro cover was wrong.
- Updated the single retained `miro` showcase entry to use `public/portfolio/miro-software-detail-cover.png`, and removed the duplicate `ufei-precision-cabinet` Miro entry from `productShowcaseIds`.
- Kept the existing right-side industrial equipment card and all other projects unchanged. The retained Miro card still opens the existing Miro detail page.
- Browser QA confirmed `miroCardCount=1`, center image `/portfolio/miro-software-detail-cover.png`, right image `/portfolio/edited-smart-waste-cover.jpg`, detail first image full viewport width, overflow `0`, and no errors.
- Build passed. GitHub push completed at `656f663`; Vercel production deployment completed at `https://portfolio-site-3lb1m6ssj-yangs-projects-d2ad4c9e.vercel.app` and aliased to `https://portfolio-site-three-rose.vercel.app/`.
- Status: deployed.

# 2026-07-10 Miro / industrial showcase order and detail-cover fit
- User requested the physical showcase order to put Miro first and the industrial compression equipment to its right, while keeping both projects and their detail pages.
- Updated `productShowcaseIds` to begin with `miro`, `smart-waste`, and set the carousel initial position to Miro.
- Added the user-provided Miro software cover as `public/portfolio/miro-software-detail-cover.png` at the start of the clicked Miro detail gallery. External entry imagery remains unchanged.
- Added a Miro first-image width rule so the detail cover fills the full viewport width. Browser QA confirmed active card `miro`, right card `smart-waste`, first detail image width `1920px`, horizontal overflow `0`, and no page errors.
- Local and Vercel builds passed. GitHub push completed at `d9d029f`; Vercel production deployment completed at `https://portfolio-site-cc9rszx7v-yangs-projects-d2ad4c9e.vercel.app` and aliased to `https://portfolio-site-three-rose.vercel.app/`.
- Status: deployed. The remote branch also contained unrelated Miro/UFEI and Pai Li Shi changes; those were preserved, and the remote syntax break in `projectShortCopy` was repaired before release.

# 2026-07-08 Miro software detail replacement
- User clarified the Miro external/entry covers must not be changed: the blue person hero cover, Daima panel cover, and scrolling wall cover should stay as before.
- Current change scope is only the clicked Miro detail page: replace the old detail gallery with the 8 software images from `C:\Users\Yang\Desktop\作品集\旋转圆盘\miro\软件`, shown in order.
- Detail page rules: no opening tilt animation for Miro, black transitions between images, and only three explanatory text blocks after images 03, 05, and 06.
- Local QA before release confirmed external covers remain `/portfolio/miro-home-china.jpg`, `/portfolio/daima-work-cover-01.png`, and `/portfolio/miro-hifi-overview.jpg`; detail page uses `/portfolio/miro-software-detail-01.png` through `08.png`.
- Local build passed; GitHub push completed at commit `d65f27c`; Vercel production deployment `dpl_GCcwhpT5Ps8GWFhzrr7oRbaQN475` is Ready and aliased to `https://portfolio-site-three-rose.vercel.app/`.
- Production QA passed: Daima/Miro entry cover remains `/portfolio/daima-work-cover-01.png`; clicked Miro detail page shows `miro-software-detail-01.png` through `08.png`, 3 notes, no first-image tilt, no horizontal overflow, and no browser errors.
- Status: deployed and verified.

# 2026-07-07 Production redeploy on user request
- User asked "部署" after the Momenta software asset replacement and previous deployment work.
- No runtime file changes were pending; `git status --short` was clean before and after deployment.
- Local verification passed: `npm run build`.
- Vercel production redeploy completed: `dpl_7cjLtecJQpeS7mkDv9vpScExo7Gi`.
- Fixed production alias updated: `https://portfolio-site-three-rose.vercel.app/`.
- Status: redeployed.

# 2026-07-07 Momenta software white-background asset replacement
- User supplied three corrected pure-white 21:9 Momenta software detail images and asked to replace the existing detail-page versions only.
- Replaced the existing assets in place, preserving filenames and page order:
  - `public/portfolio/momenta-software/momenta-software-08.webp` for SHARE / Create memories, together.
  - `public/portfolio/momenta-software/momenta-software-23.webp` for Purity of Elements / interface principle.
  - `public/portfolio/momenta-software/momenta-software-05.webp` for the final device-and-phone closing visual.
- Confirmed the approved green cover remains `public/portfolio/momenta-green-cover.png` and `src/main.jsx` still references that cover only for Momenta.
- Verification passed: `npm run build`; Vercel production build also passed.
- GitHub push completed at commit `58a2ebe`.
- Vercel production deployment completed and aliased to `https://portfolio-site-three-rose.vercel.app/`.
- Status: deployed.

# 2026-07-07 Momenta production redeploy confirmation

- User approved pushing/deploying the current Momenta software detail page after confirming the temporary order labels and resource paths were only QA artifacts, not live site content.
- No tracked runtime code changes were pending: local `HEAD` matched `origin/main` at `8f862147f273ad20402d1d65da5c19ef34ee1037`.
- Local build passed with `npm run build`.
- Production redeploy completed through Vercel: `dpl_CmAkNqSLtLwb1BVfxtftxbyZ5pBt`, aliased to `https://portfolio-site-three-rose.vercel.app/`.
- Post-deploy browser QA on the fixed production URL passed from the real Work menu path into `Momenta AI Music`: 13 media figures, 23 images, 11 notes, one normal intro video, two scroll-driven image interactions, zero sequence videos, no forbidden visible text, no horizontal overflow, and no browser errors.
- Interaction samples passed: opening radial-wave `1 -> 2 -> 2 -> 1`; long crossfade sequence `1 -> 6 -> 11 -> 1`.
- Status: redeployed and verified.

# 2026-07-07 Momenta software copy separation cleanup
- Continued the active Momenta quality pass after production deployment and found two residual software-case copy candidates that still leaned toward device/hardware framing: `projectShortCopy.momenta` and the non-visible fallback `caseStudyOverrides.momenta` section formerly titled "Device Layer".
- Updated only `src/main.jsx` copy so the software Momenta case stays framed around SwiftUI AI music, context signals, prototype material, and interaction evidence.
- No order, images, videos, Work menu data, or scroll interaction implementation changed.
- Verification passed: `npm run build`; local QA confirmed 13 media figures, 23 Momenta images, 11 notes, one normal intro video, two no-video scroll interactions, final image 05, no Li Bai/libai/device/hardware residue visible, no horizontal overflow, and no browser errors.
- Runtime commit `0afe390` was pushed to GitHub `main`.
- Vercel production deployment `dpl_6Z9FYqoynGCRbnGB9ArDd3CABm1g` is `Ready` and aliased to `https://portfolio-site-three-rose.vercel.app/`.
- Public QA after deploy passed: radial-wave `frame 1 -> 2 -> 1`; crossfade `frame 1 -> 6 -> 11 -> 1`; zero sequence videos; no forbidden visible text; no horizontal overflow; no browser errors. Evidence: `tmp/momenta-production-semantic-qa-v3/audit.json`.
- Status: deployed and verified.

# 2026-07-07 Momenta headline copy alignment
- After the deployed Momenta order/interactions passed, a follow-up audit found the detail hero headline still used an older phrase: "public SwiftUI music prototype with local device-render evidence".
- This wording risked blending the software/app Momenta case with hardware/device evidence, so `caseStudyOverrides.momenta` was minimally updated to "Mood, signals, and AI music" and a headline about context signals, prototype evidence, and testable/replayable generated output.
- No image order, gallery asset, Work menu entry, or scroll interaction code was changed.
- Local verification passed after the copy update: `npm run build`; browser QA from Work menu -> Momenta confirmed 13 media figures, 23 images, 11 notes, one normal intro video, two no-video scroll interactions, final image 05, no Li Bai/libai/path/order-label residue, no old `device-render evidence` text, no horizontal overflow, and no browser errors.
- Interaction samples still passed: 03->02 radial-wave `frame 1 -> frame 2 -> frame 1`; 11->21 crossfade `frame 1 -> 6 -> 11 -> 1`.
- Runtime copy-refinement commit `8544d3c` was pushed to GitHub `main`.
- Vercel production deployment `dpl_ETEo9ATAdbW5PQLKaNEQFZmCrTDM` is `Ready` and aliased to the fixed production URL `https://portfolio-site-three-rose.vercel.app/`.
- Public QA against the fixed URL passed after deploy: 13 media figures, 23 images, 11 notes, one normal intro video, two scroll-driven image interactions, zero sequence videos, final image 05, no Li Bai/libai/path/order-label/old-headline residue, no horizontal overflow, and no browser errors.
- Interaction samples on production passed: 03->02 radial-wave `frame 1 -> frame 2 -> frame 1`; 11->21 crossfade `frame 1 -> 6 -> 11 -> 1`.
- Status: deployed and verified.

# 2026-07-07 Momenta software order correction
- User pointed out that `momenta-software-05.webp` is a final/closing page in the PPT sequence, not an early-process visual.
- Current local code now keeps image 05 as the final figure in the Momenta software detail gallery.
- Static order before the long interaction is explicit: 04, 06, 07, 08, 09, 10. The 11-21 scroll-driven sequence stays grouped, followed by 22, 23, and final 05.
- Supporting text was re-aligned to the new order and expanded to 11 concise narrative notes.
- Verification passed locally: build succeeded; browser QA confirmed one intro video, 23 images, two scroll sequences, 11 notes, final figure is image 05, no Li Bai/libai residue, overflow 0, and no page errors.
- Generated order evidence for user review:
  - Current page order overview: `tmp/momenta-order-overview/momenta-current-order-overview-en.png`.
  - Source-image numbering overview: `tmp/momenta-order-overview/momenta-source-01-23-contact.png`.
- Current sequence shown to user: intro video -> 01 -> 03->02 animation -> 04 -> 06 -> 07 -> 08 -> 09 -> 10 -> 11->21 animation -> 22 -> 23 -> final 05.
- Follow-up correction: the narrative note about code/preview/simulator evidence was moved back to image 10, where the implementation/evaluation visual actually appears. The 11-21 scroll sequence now describes the AI state-change loop; image 22 covers the personal/environment signal boundary; image 23 leads into the restrained final principle before closing image 05.
- Latest QA after the note alignment: `npm run build` passed; Work menu -> Momenta browser QA reports 13 media figures, 1 normal video, 2 scroll sequences, 11 notes, last figure image 05, no Li Bai/libai residue, overflow 0, and errors 0. Evidence: `tmp/momenta-order-qa-v2/`.
- Follow-up visibility pass for the user complaint "I cannot see the order": generated a live-page storyboard from the real local Momenta detail page, with 17 cards covering the intro video, every static image, 03->02 start/mid/end, 11->21 start/mid/end, and final image 05. Evidence: `tmp/momenta-live-order-storyboard-v1/momenta-live-order-storyboard.png`.
- Reverse interaction QA passed with the page's own immediate Lenis scroll API: 03->02 moves from progress 0 to 0.5486 to 0.9986 and returns to 0; 11->21 moves frame 1 -> 5 -> 11 and returns 5 -> 1. Evidence: `tmp/momenta-interaction-reverse-qa-v2/reverse-metrics.json`.
- Generated a clean full-detail scroll preview that starts directly on the Momenta detail page, not on the home/menu click: `tmp/momenta-clean-scroll-video-v1/momenta-clean-scroll-preview-v1.mp4` (1600x750, 224 frames, ~14.9s), plus contact sheet `tmp/momenta-clean-scroll-video-v1/momenta-clean-scroll-contact-v1.jpg`.
- User approved push/deploy after clarifying that the engineering labels and resource paths shown in the temporary order storyboard are not live site content.
- Final pre-release local QA passed: `npm run build`; Momenta detail has 13 media figures, 1 normal video, 2 scroll-driven image interactions, 0 sequence videos, 11 notes, final image 05, no visible Li Bai/path/order-label residue, no horizontal overflow, and no browser errors.
- Interaction sampling passed: 03 -> 02 radial-wave moves from progress `0.0000` to `1.0000` and reverses to `0.0000`; 11 -> 21 crossfade moves frame `1 -> 11` and reverses to frame `1`.
- Runtime commit `116b95a` was pushed to GitHub `main`.
- Vercel production deployment `dpl_GbCizw6z9jJtJ69454UT8mTg6JRS` is `Ready` and aliased to the fixed production URL `https://portfolio-site-three-rose.vercel.app/`.
- Public QA against the fixed URL passed with the same two-interaction checks, no forbidden visible text, no horizontal overflow, and no browser errors.
- Status: deployed and verified.

# 2026-07-07 Momenta replaces Li Bai release
- User approved release: replace the former Li Bai project/module with the software/app Momenta case.
- Green cover visual is preserved through the renamed asset `public/portfolio/momenta-green-cover.png`; do not reintroduce visible Li Bai naming.
- Current local QA passed: Work menu -> `Momenta AI Music` opens Momenta detail, one intro video, two scroll-driven image sequences, 23 Momenta images, no Li Bai/libai residue, no horizontal overflow.
- `.vercelignore` excludes old untracked `libai-detail-*` captures and rejected `momenta-source-*` temporary assets from local Vercel uploads.
- Status: approved for GitHub push and Vercel production deployment.

# 2026-07-06 Momenta 软件详情页叙事与滚动预览 v7
- 本轮仅调整 Momenta 软件详情页：`src/main.jsx` 中 `momenta` 的 role / summary / `mediaNarrative` 文案，以及 `src/styles.css` 中逐帧段落的技术 caption 隐藏规则；没有改动其他项目详情页结构。
- 文案主线已改为 AI 产品闭环：情境 + 情绪 + 记忆输入、AI 负责编曲、SwiftUI / 原生实现约束、隐私与健康数据信任边界、输出时机，以及克制界面如何让模型行为更容易被理解。
- 继续使用用户提供的 23 张 21:9 成品素材：静态图按 1-10、22-23 顺序展示，11-21 作为滚动触发逐帧动画；没有重新生成图片，也没有把被用户拒绝的 report/PDF 页面放入详情页。
- 已隐藏逐帧段落左上角原本会露出的 `Scroll interaction frames` 技术标签。
- 验证已通过：`npm run build`；Playwright 桌面 1920x900 检查逐帧段落 start/mid/end 分别为 activeFrame `1/6/11`，上下滚轮记录从 `2` 增至 `11` 后再退回 `1`，说明下滑与上滑都能驱动帧变化。
- 最新本地预览证据在 `tmp/momenta-software-story-v7/`：
  - `01-hero-and-video-start.png`
  - `02-first-narrative-note.png`
  - `03-trust-and-data-note.png`
  - `04-frame-sequence-start.png`
  - `05-frame-sequence-mid.png`
  - `06-frame-sequence-end.png`
  - `momenta-scroll-down-up-preview.webm`
  - `metrics.json`
- 状态：本地预览已准备给用户确认；未 push，未 Vercel deploy。

# 2026-07-06 Momenta 用户成品帧详情页预览
- 用户已提供最终处理好的 Momenta 软件项目素材目录：`C:\Users\Yang\Desktop\作品集\旋转圆盘\momenta\软件`。
- 已将 23 张用户成品 PNG 转换并接入站内：`public/portfolio/momenta-software/momenta-software-01.webp` 至 `momenta-software-23.webp`，尺寸均为 `1916x821`，约 21:9。
- 当前 Momenta 软件详情页结构：
  - 顶部保留用户确认的介绍视频 `momenta-software-intro-h264.mp4`。
  - 静态图按用户提供/PPT顺序展示 1-10、22-23。
  - 11-21 组成一段滚动触发逐帧动画，不显示视频控件，随页面滚动切换帧。
  - 图与图之间保留短解释文字，辅助面试/读者理解项目流程。
- 为避免浏览器 sticky 在当前滚动结构里失效，逐帧段改为 `before / active / after` 状态：进入动画段后固定在导航下方，按滚动进度切帧，结束后释放回页面流。
- 验证已通过：`npm run build`；Playwright 本地验证 11 帧可从第 1 帧切到第 11 帧，固定层在开始/中间/末尾均保持 `top=68`、`bottom=900`。
- 最新预览证据：`tmp/momenta-software-final-assets-preview-v4/01-momenta-detail-video-first.png`、`02-momenta-first-static-image.png`、`03-frame-sequence-start.png`、`04-frame-sequence-mid.png`、`05-frame-sequence-end.png`、`momenta-frame-sequence-scroll-preview.webm`。
- 状态：本地预览完成，等待用户确认；确认前不要 push，不要 Vercel deploy。

# 2026-07-06 Momenta source package for user-side Image2
- User decided to generate the true Image2 21:9 images externally because the local OpenAI Image API key is not available.
- Prepared source package at `tmp/momenta-image2-source-package-v1/`.
- Static source images for user-side Image2 expansion:
  - Folder: `tmp/momenta-image2-source-package-v1/static-source-to-expand/`
  - Count: 41 original/source visuals, excluding the user-rejected report/PDF paper pages.
  - Contact sheets: `preview-contact-sheets/static-to-generate-01.png` and `preview-contact-sheets/static-to-generate-02.png`.
  - Manifest: `static-to-generate-manifest.csv`.
- Animation source review package:
  - Thumbnail folder: `tmp/momenta-image2-source-package-v1/animation-candidates/`
  - Keyframe folder: `tmp/momenta-image2-source-package-v1/animation-keyframes/`
  - Contact sheets: `preview-contact-sheets/animation-candidates.png` and `preview-contact-sheets/animation-keyframes.png`.
  - Manifests: `animation-candidates-manifest.csv`, `animation-keyframes-manifest.json`, `source-video-files.json`.
- Implementation rule after the user returns generated assets:
  - Single stills become normal 21:9 detail images.
  - A set of same-motion 21:9 keyframes can become scroll-driven frame-sequence animation.
  - 21:9 videos can become scroll-driven no-controls video interactions.
  - Do not use visible video controls for PPT/source interaction sections.
- User flagged v1 images 35/36/37 as visually wrong because phone content sits too close to or overlaps text. Investigation confirmed these are not bad screenshots but low-resolution embedded Keynote JPG assets (`356x200`, around 14-16 KB). They are not suitable Image2 mothers.
- Prepared clean package v2 at `tmp/momenta-image2-source-package-v2-clean/`: 32 static source images kept, 9 low-resolution Keynote thumbnails moved to `excluded-lowres-keynote-thumbnails/`. Use v2 clean package as the active source package going forward.

# 2026-07-06 Momenta Image2 21:9 correction state
- User rejected the v2 static Momenta treatment because it only adapted source images into 21:9 frames instead of using Image2 to extend/regenerate the original PPT/source visuals into true 21:9 while preserving the original structure.
- New locked requirement: static PPT/source visuals must be expanded with Image2 / image-to-image outpainting to 21:9 4K, keeping the original composition and relationships intact. Do not use simple letterbox, contain, blur-fill, crop-only, or newly invented redesigns as the final answer.
- Animation requirement clarified: PPT/source interaction motion must behave like page interaction. It should progress on scroll with no visible video controls, not appear as a normal playable video module.
- Local code now removes the rejected static Momenta source WebP gallery references from the page so those wrong visuals cannot be accidentally previewed/published as final.
- Local code keeps the confirmed Momenta intro video and adds one source-derived scroll-driven animation asset: `public/portfolio/momenta-source-rise-white-scroll.mp4`.
- Verification for the interaction behavior passed locally: `npm run build`; Playwright confirmed the scroll-driven animation has `controls=false`, stays paused, and `currentTime` changes with scroll from start to end.
- Blocker: true Image2/outpaint generation cannot run in the current local environment because `OPENAI_API_KEY` is not set. Do not claim Image2 assets are complete until this key is available or the user provides already-expanded 21:9 4K assets.
- Status: local correction only; not pushed and not deployed.

# 2026-07-06 Momenta source-preserving preview v2
- Rebuilt the Momenta software detail preview from original source material only: final app renders, prototype render, Keynote/process screenshots, and original exported animation clips.
- Static visuals are exported as 21:9 / 4K canvas assets at `3840x1646` without redesigning or rearranging the source visuals:
  - `public/portfolio/momenta-source-01-overview.webp`
  - `public/portfolio/momenta-source-02-prototype.webp`
  - `public/portfolio/momenta-source-03-two-screens.webp`
  - `public/portfolio/momenta-source-04-xcode.webp`
  - `public/portfolio/momenta-source-05-apple-platform.webp`
  - `public/portfolio/momenta-source-06-privacy.webp`
- Original source animation clips were converted to 21:9 H.264 page assets:
  - `public/portfolio/momenta-source-light.mp4`
  - `public/portfolio/momenta-source-photo-sequence.mp4`
- `ProjectDetail` now supports mixed image/video gallery entries while preserving string-gallery compatibility for existing projects.
- Momenta software keeps the confirmed intro video as the first media, followed by source-preserving 21:9 visuals, source animation clips, and short explanatory text derived from the slide/report logic.
- Verification passed: `npm run build`; asset checks confirmed all new static/video source assets are `3840x1646`.
- Local browser preview evidence is in `tmp/momenta-source-preserving-preview/`:
  - `momenta-detail-top.png`
  - `momenta-detail-intro-video.png`
  - `momenta-source-overview-clean.png`
  - `momenta-software-preview.mp4`
- Status: preview ready for user review; do not push or deploy until the user approves this v2 preview.

# 2026-07-06 Momenta source-preserving correction
- User rejected the previous Momenta 21:9 image direction: do not generate, redesign, or recompose new images from PPT/PDF material.
- Static detail visuals must come from original PPT/PDF/Keynote page content, exported or adapted to 21:9 / 4K while preserving the original content and layout logic.
- Continuous animations must come from original exported animation/video when available; if reconstruction is needed, use original source elements and original timing/intent, then show the user a video before release.
- Local cleanup removed references to `momenta-software-01..06.webp` and `momenta-software-daima-cover.webp`; those untracked generated WebP files were removed from `public/portfolio`.
- `momenta-software-intro-h264.mp4` remains as the browser-safe transcode of the user-confirmed intro video.
- Status: local cleanup and source re-audit only; do not push or deploy before the next user-approved screenshot/video.

# 2026-07-06 Momenta 软件项目替换 Li Bai 的资料盘点
- 用户改变方向：准备把 `Li Bai Interactive Website` 模块替换为软件/App 方向的 `Momenta`，明确不是 `Momenta Touch` 硬件项目。
- 当前只做资料搜集和盘点，暂不修改正式页面、不 push、不部署。上一步 Li Bai 白底 21:9 本地预览仍是未发布改动，后续大概率会被 Momenta 替换方案覆盖。
- 本地关键资料已找到：`C:\Users\Yang\Desktop\semester1\COMP5571-周一早\final project`。其中 `文档` 下有 `Momenta Keynote.key`、`PROGRESS REPORT.pdf`、`Lin Yang_25124747G.pdf`、`one more thing.pdf`、PRD/演讲稿/任务/个人反思等 DOCX。
- `Momenta Keynote.key` 已确认可作为压缩包读取，包含大量原始媒体：APP 多屏、Memory Palace、Health Data、Xcode 开发截图、分享页、Light Up Your Moment 等。预览图在 `tmp/momenta-materials-audit/keynote-preview/keynote-media-contact-sheet.png`。
- PDF 预览已生成：`tmp/momenta-materials-audit/pdf-preview/PROGRESS REPORT-contact-sheet.jpg`、`Lin Yang_25124747G-contact-sheet.jpg`、`one more thing-contact-sheet.jpg`。
- 已克隆并检查用户之前给过的 GitHub：`https://github.com/JosicZhou/MOMENTA`。本地副本在 `tmp/momenta-materials-audit/JosicZhou-MOMENTA`，确认是 SwiftUI iOS 软件项目，包含 Memories、Light、Share、Profile、Supabase、Suno、OpenAI lyrics、HealthKit、WeatherKit、Widget、Live Activity 等功能代码。
- Google Drive 多关键词和文件类型搜索没有找到明显 Momenta PPT/PDF/Slides。Drive 里出现的 TCM、旧设计课等文件暂判为无关。
- 下一步应先给用户看 Keynote/PDF/GitHub 预览图和资料清单，让用户确认哪一套作为替换视觉主线；确认前不要改 `libai`/`momenta` 正式入口。

# 2026-07-06 Li Bai 详情页白底 21:9 视觉稿
- 用户要求 Li Bai Interactive Website 详情页保留首图翻转/透视进入效果，但去掉图片两侧黑色舞台感，让展示区域回到白底，并把项目截图按 21:9 高清形式顺序铺开。
- 已在本地只针对 `libai` 项目调整：新增 6 张 `3840x1646` 站内截图资产，排除了用户明确不要的“诗仙生平”和“关于我们”页面截图；没有发布原始 HTML。
- 已排查 GitHub、本地 `semester1` final project 文件夹和 Google Drive；未找到符合用户描述的 Li Bai 汇报 PPT/PDF/Slides。`data.pdf` 与“总结-大结论”不是目标资料，已按用户要求不再截图。
- 本地实现已完成并通过 `npm run build`；Playwright 验证 Li Bai 媒体区为白底、6 张图自然尺寸均为 `3840x1646`、横向溢出为 `0`。
- 当前证据：`tmp/libai-detail-white-v1/libai-first-media-white.png`、`tmp/libai-detail-white-v1/libai-gallery-lower-white.png`、`tmp/libai-detail-white-v1/libai-detail-scroll-white.webm`。
- 状态：等待用户看截图/视频确认；确认前不要 push，不要 Vercel deploy。

# 2026-07-05 Product Showcase 三卡图片连续形变
- 用户新需求：Physical Product Foundations / Product Showcase 三卡轮播中，侧边卡片从边缘转到正面时，不应只是外框斜切，图片内容也要跟着外框作为同一平面自然形变，避免从侧面到正面时突然换裁切/比例。
- 当前本地改动只涉及 `src/main.jsx` 的 `ProductShowcase3D` 和 `src/styles.css` 的 `.product-orbit-card` 图片样式；项目数据、点击详情、拖动逻辑、移动端一张主卡 fallback 均未改变。
- 实现方式：用 `offset` 推导连续 `sideProgress`，同步驱动 `clipPath`、浅 `rotateY`、depth、图片 padding 和图片 scale；移除侧卡强制把 `contain` 图片切到 `cover` 的突兀规则。
- 验证已通过：`npm run build`；桌面已生成慢拖视频和带辅助线中间帧；移动端验证仍为 1 张可见卡、`overflowX=0`、错误数 `0`。
- 注意：第一次点击自动转正视频不够清楚，随后一次普通 mouse 录屏脚本没有真正触发拖动，不能作为证据；最终有效证据是 `tmp/product-orbit-slow-drag-v4/` 下的 pointer 慢拖版本。
- 最新确认素材：`tmp/product-orbit-slow-drag-v4/product-orbit-slow-drag-normal-v4.webm`、`product-orbit-slow-drag-guide-v4.webm`、`product-orbit-slow-drag-guide-frame-00.png`、`product-orbit-slow-drag-guide-frame-02.png`、`product-orbit-slow-drag-guide-frame-04.png`、`product-orbit-slow-drag-guide-frame-06.png`。
- 用户已确认 v4 慢拖证明并要求推送部署。
- GitHub runtime commit：`ce87990`。
- Vercel production deployment：`dpl_9DtW7Tk77UjdB6BUaP1if4kVR3HE`，已 alias 到 `https://portfolio-site-three-rose.vercel.app/`。
- 状态：已推送并完成生产部署。

# 2026-07-05 About metrics bottom transition cleanup
- User flagged that the metric-card bottom area also needs cleanup; the blank black area below the cards showed a subtle gray horizontal glow before the next dark intro.
- Local CSS change removed the lower radial glow from `.achievement-section` while preserving the accepted card styling, the top no-glow transition, and the following `.module-intro-dark` content.
- Verification passed: `npm run build`; local screenshots are `tmp/about-metrics-bottom-clean-v1/about-metrics-bottom-clean-v1.png` and `tmp/about-metrics-bottom-clean-v1/about-metrics-bottom-clean-match-user-v1.png`; horizontal overflow is `0`.
- GitHub push completed with commit `40aa540`.
- Vercel production deployment completed: `dpl_ESPAPb6wNsNrW3SFTHBFjxFVD86W`, aliased to `https://portfolio-site-three-rose.vercel.app/`.
- Public QA passed on the fixed production URL: deployed CSS asset is `index-BeFfQURw.css`, transition screenshot is `tmp/about-metrics-bottom-clean-production/about-metrics-bottom-clean-production.png`, horizontal overflow is `0`, and browser error count is `0`.
- Status: complete and deployed.

# 2026-07-05 About intro to metrics transition follow-up
- User decided not to keep the extra overhead lamp/glow treatment and approved returning to the cleaner no-glow transition shown in the latest screenshot they provided.
- Current local CSS keeps the seam fix: `.about-profile-section::after` remains taller, the metrics section overlaps upward by `1px`, and the metrics top edge stays dark/soft. The added radial lamp layer has been removed.
- Verification passed: `npm run build`; local browser screenshot is `tmp/about-transition-no-glow-final/about-transition-no-glow-final.png`; horizontal overflow is `0`.
- GitHub push completed with runtime commit `7e133e3`.
- Vercel production deployment completed: `dpl_FhXX9Zf7QXtn8j3MFshtf4EUUEZ1`, aliased to `https://portfolio-site-three-rose.vercel.app/`.
- Public QA passed on the fixed production URL: deployed CSS asset is `index-Z0S6uCY2.css`, transition screenshot is `tmp/about-transition-no-glow-production-final/about-transition-no-glow-production-final.png`, horizontal overflow is `0`, and browser error count is `0`.
- Status: complete and deployed.

# 2026-07-04 About 头像介绍区正式实现
- 用户确认采用 Option 02 / Cinematic Offset 的整体排版，并选择“离散 / 隐藏秩序”方向文案后，已把预览方案落到正式首页。
- 正式改动：在 Hero 与原数据卡片之间新增 `AboutIntro` 组件；`#about` 现在指向头像介绍区，原 `AchievementCards` 改为 `#about-metrics`。
- 头像来源为用户提供的 `C:\Users\Yang\Desktop\628e2573-7f68-481d-8878-dac7f9a4e5c7.png`，已生成站内轻量资源 `public/portfolio/yang-lin-portrait.webp`。
- 正式文案保持单语切换、两行呈现：
  - EN: `I look for hidden order in behavior, technology, and form, / then shape it into usable products.`
  - ZH: `我寻找行为、技术与形态中的隐藏秩序，/ 并把它转化为可用的产品。`
- 本地验证已通过：`npm run build`；Playwright 检查英文/中文均为两行、右边界与 `Yang Lin` 对齐、姓名与文案间距 `42px`、头像资源加载成功、桌面与移动端无横向溢出。
- 最新本地截图：`tmp/about-intro-final/about-intro-en-final.png`、`tmp/about-intro-final/about-intro-zh-desktop.png`、`tmp/about-intro-final/about-intro-mobile.png`。
- 状态：用户已要求推送并部署；发布后需要验证线上 `About` 入口、英文/中文两行文案、头像加载和下方数据卡片衔接。

# 2026-07-04 About 头像介绍区三版视觉预览
- 用户新需求：在首页 About 数据卡片上方增加黑底个人介绍区，左侧放用户头像，右侧放 `Yang Lin` 与一句简短介绍；整体要简洁、高级、有呼吸感，并与下方四张黑色数据卡片衔接。
- 当前阶段仅做 Product Design 视觉方向预览，未改正式 `src` 代码、未 push、未部署。
- 已用用户提供头像 `C:\Users\Yang\Desktop\628e2573-7f68-481d-8878-dac7f9a4e5c7.png` 在 `tmp/about-intro-options/` 生成三套整体页面截图，截图同时展示新介绍区和下方数据卡片。
- 三套方向：
  - Option 01 / Wide Silence：更经典的左右大留白，文案为 “I design AI products, interfaces, and physical systems that make complex signals feel clear.” / “我设计 AI 产品、界面与实体系统，让复杂信号变得清晰可感。”
  - Option 02 / Cinematic Offset：头像更沉稳、右侧信息更靠下，文案为 “Designing quiet, intelligent systems across AI, web, product, and material experience.” / “在 AI、Web、产品与材料体验之间，设计安静而智能的系统。”
  - Option 03 / Signal Index：更艺术书页式的三段横向结构，文案为 “I turn research, behavior, and technology into products people can read, trust, and use.” / “我把研究、行为与技术转化为可读、可信、可用的产品体验。”
- 最新预览图：`tmp/about-intro-options/option-1-wide-silence.png`、`tmp/about-intro-options/option-2-cinematic-offset.png`、`tmp/about-intro-options/option-3-signal-index.png`。
- 状态：等待用户选择方案或指出要混合/调整的点；确认前不要写入正式页面，不要推送部署。

# 2026-07-04 About 头像介绍区图二细化
- 用户选择 Option 02 / Cinematic Offset，但澄清正式效果不应中英文同时显示，而是语言切换后单独显示英文或中文；英文和中文切换后的呈现行数应尽量一致。
- 当前仍只修改 `tmp/about-intro-options/` 临时预览稿，未写入正式 `src` 页面、未 push、未部署。
- 已按用户要求缩小图二右侧介绍文字字号，缩小头像展示尺寸，并加大左右间距，让整体呼吸感更强。
- 已把图二文案调整为单语言预览：
  - 英文三行：`Designing quiet, intelligent systems / across AI, web, product, and / material experience.`
  - 中文三行：`在 AI、Web、产品与材料体验之间，/ 设计安静而智能的系统，/ 让体验更清晰、可信、可用。`
- 最新预览图：`tmp/about-intro-options/option-2-refined-en.png`、`tmp/about-intro-options/option-2-refined-zh.png`。
- 状态：等待用户确认这版图二；确认前不要正式制作、不要推送部署。

# 2026-07-04 About 头像介绍区图二两行右对齐版
- 用户继续反馈：中文切换后介绍文字离 `Yang Lin` 太近，要求介绍文字整体再小一点，最好压到两行，并让右侧介绍文字的右边界与 `Yang Lin` 最后一个 `n` 的最右边平齐，同时名字和介绍之间留出上下间隙。
- 当前仍只修改 `tmp/about-intro-options/` 临时预览稿，未写入正式 `src` 页面、未 push、未部署。
- 已调整 Option 02：介绍文字改为两行、字号继续缩小、文本块右对齐，名字和介绍之间保留 `42px` 垂直间隙。
- 当前文案：
  - 英文：`Designing intelligent systems across AI, web, / product, and material experience.`
  - 中文：`在 AI、Web、产品与材料体验之间，/ 设计安静、智能、清晰的系统。`
- 浏览器测量确认：英文和中文状态下 `bioRight - nameRight = 0`，即介绍文字右边界与 `Yang Lin` 右边界对齐；垂直间隙为 `42px`。
- 最新预览图仍覆盖输出为：`tmp/about-intro-options/option-2-refined-en.png`、`tmp/about-intro-options/option-2-refined-zh.png`。
- 状态：等待用户确认这版；确认前不要正式制作、不要推送部署。

# 2026-07-04 Work 菜单字号微调
- 用户反馈 Work 下拉菜单整体字号仍偏大，要求在上一版基础上再缩小半个字号。
- 当前本地改动只调整 `.work-mega-menu__column h2` 和 `.work-mega-menu__item` 的 `font-size`：目标为 1920x900 下分类标题约 `10.5px`，项目名约 `16.5px`。
- 不改黑透视觉方向、六列布局、真实项目分组、hover 变暗、文字近区热区、空白点击关闭和项目跳转逻辑。
- 验证已通过：`npm run build`；Playwright 本地截图/指标确认分类字号 `10.496px`、项目字号 `16.512px`、列间空白 hover 为 `null`、文字附近 hover 为 `Pai Li Shi`、顶部空白点击会关闭菜单。
- 最新确认图：`tmp/work-menu-font-v2/work-menu-font-open-v2.png`、`tmp/work-menu-font-v2/work-menu-font-hover-v2.png`。
- 状态：用户已确认 v2 字号，可推送 GitHub 并进行 Vercel production 部署。

# 2026-07-04 Work 菜单 hover 热区与关闭规则
- 用户最新确认：hover 不是必须压在文字像素上，文字周围一小圈也可以触发；但不能把整行、整列、两列中间或大块空白算作选中。
- 用户最新确认：Work 下拉菜单打开后，只有点击具体项目文字/文字附近热区才进入详情页；点击其它任何位置都应关闭菜单，包括顶部面板空白、分类标题、行/列空白、下方页面区域。
- 本地已最小改动：
  - Work 菜单根层现在处理所有非项目点击并关闭菜单；
  - 项目按钮点击仍走现有详情页打开逻辑，并阻止冒泡到关闭处理；
  - `.work-mega-menu__item` 从整列 `width: 100%` 收回到 `fit-content`，仅保留 `3px 6px` 的文字外缘感应范围。
- 验证已通过：
  - `npm run build`
  - Playwright 本地 QA：列间空白 hover 为 `null`，同行远处空白 hover 为 `null`，文字外缘 hover 为 `Pai Li Shi`；顶部空白、标题、下方页面点击均关闭菜单；点击 `Pai Li Shi` 进入详情页且菜单关闭。
- 最新给用户确认的截图/视频：
  - `tmp/work-menu-hitbox-v1/work-menu-hitbox-open-v1.png`
  - `tmp/work-menu-hitbox-v1/work-menu-hitbox-hover-v1.png`
  - `tmp/work-menu-hitbox-v1/work-menu-hitbox-project-click-v1.png`
  - `tmp/work-menu-hitbox-v1/work-menu-hitbox-interaction-v1.webm`
  - `tmp/work-menu-hitbox-v1/work-menu-hitbox-metrics-v1.json`
- 状态：用户已确认截图/视频，可推送 GitHub 并进行 Vercel production 部署。

# 当前任务进度

## 2026-07-04 Work 顶部全屏下拉菜单真实项目版
- 用户已确认黑色半透明 v5 视觉方向，并要求继续按这个方向接入真实项目名和跳转。
- 已把 `XXX` 占位替换为站内既有真实项目入口，不新增项目、不抓取外部数据、不接入用户未确认的新素材。
- 为保持用户确认的大字号和约 40% 屏幕高度，菜单内显示真实项目短名；完整标题仍保留在详情页中，点击菜单项会进入对应详情页。
- 六列顺序保持用户指定顺序：`AI Agent / AI Products`、`B2B Scenarios`、`B2B Products`、`C2C Products`、`CMF Products`、`Concept Products`。
- 当前 1920x900 本地 QA：panelHeight `360`（`40%` 视口），gridLeft/gridRight `64/64`，6 列每列 `262px`，5 个列间距均为 `44px`，真实项目数 `24`，`hasXXX=false`。
- hover 视觉保持：当前项目 opacity `1`，其余项目 opacity `0.18`；点击 `Pai Li Shi` 可进入详情页，并且 Work 菜单会关闭。
- 验证已通过：`npm run build`；Playwright 本地截图、hover 截图和点击跳转视频已生成。
- 最新确认图与视频：`tmp/work-menu-real-preview-v7.png`、`tmp/work-menu-real-hover-v7.png`、`tmp/work-menu-real-hover-click-v7.webm`。
- 状态：本地已完成，等待用户看图/视频确认；确认前不要 push、不要 Vercel deploy。

## 2026-07-04 Work 顶部全屏下拉菜单视觉确认
- 用户已选择黑色半透明方案作为 Work 菜单方向，当前阶段仍只做视觉定稿，不接真实项目名、不做项目详情跳转、不推送、不部署。
- 已按用户反馈调整本地草稿：菜单内容整体下移，避免贴近顶部；六列从居中定宽改为按可用宽度等分，减少左右尤其右侧留白。
- 当前 1920x900 本地 QA：panelHeight `360`，gridLeft/gridRight 均为 `64`，6 列每列 `262px`，5 个列间距均为 `44px`，目录标题 top 为 `155px`、字号约 `12.288px`、字重 `480`；项目占位 top 为 `183px`、字号约 `18.88px`、字重 `800`，占位内容唯一值仍为 `XXX`。
- 已按用户新参考图调换视觉层级：目录小而轻，项目名大而加粗。
- 已新增 hover 视觉：鼠标悬停某一项目时，当前项目 opacity 为 `1`，其他项目 opacity 为 `0.18`。
- 已修复占位 `XXX` 重复 key 的预览警告风险，不改变视觉与真实数据接入状态。
- 验证已通过：`npm run build`；Playwright 本地截图与开合视频已生成。
- 最新确认图与视频：`tmp/work-menu-dark-preview-v5.png`、`tmp/work-menu-dark-hover-v5.png`、`tmp/work-menu-dark-hover-open-close-v5.webm`。
- 状态：等待用户确认截图/视频；确认前不要 push、不要 Vercel deploy、不要接真实项目数据。

## 2026-07-03 拍立食 AWSMD 式滚动展示最终视觉修正
- 已按用户最新反馈继续修正拍立食详情页的 AWSMD 式滚动展示，不推送、不部署，等待用户看截图确认。
- 中心手持手机已替换为用户最新提供的高清黑屏手图 `C:\Users\Yang\AppData\Local\Temp\codex-clipboard-d21b0018-e009-46e4-b1bb-229e47d3d68c.png`；该图原始尺寸为 `1818x865`，已归一到站内既有 `1817x866` 坐标系，避免屏幕内容、透明洞口和 CSS 坐标重新漂移。
- 保持中心屏幕真实几何不变：透明洞口和 `.palifood-hand-screen` 均按 `x=714`, `y=28`, `w=354`, `h=731` 对齐，Playwright 指标显示中心屏幕 delta 约 `0px`。
- 左右背景已从两张拼接 wall 改为 DOM 渲染的四列完整 APP 截图卡片：`.palifood-background-wall=0`、`.palifood-background-column=4`、`.palifood-background-screen=32`，每张为完整手机界面截图，统一宽高、圆角和间距。
- 根据最新对照结果，外侧两列已从“略微推出画布”改为贴齐画布边缘：1920x900 QA 中第一列 `x=0`，第四列 `right=1920`，避免圆角手机截图被裁边。
- 进一步按参考图量出的节奏收紧侧列几何：1920x900 QA 中背景卡片宽 `360px`、列间隙 `24px`，比旧的 `354px / 33.6px` 更贴近 AWSMD 参考。
- 中心手持手机整体已上提：旧的 header 安全下推从 `30-38px` 收到 `0-6px`，最新 QA 中中心屏幕顶部约 `34px-49px`，更接近参考站靠上的主体位置，且登录按钮未被遮挡。
- 用户指出左侧背景中出现一条横线；已定位为原始 `p2-left-bottom-workbench.webp` 底部自带的 iOS home indicator，不是 CSS 新增。已只清理该一张图底部横线，其他 7 张背景截图未改动。
- 已加轻微中心手机内侧玻璃暗边；背景侧列现在贴齐画布边缘，不再向外退到被裁切的位置。
- 验证已通过：`npm run build`、`node tmp\verify-palifood-continuous-wall.mjs`。
- 最新确认图：`tmp/palifood-continuous-wall-qa/01-entry.png`、`02-mid.png`、`03-late.png`、`24-entry-left-wall-clean-check.png`、`25-reference-vs-current-edge-aligned.png`、`26-reference-vs-current-measured-360-24.png`、`27-reference-vs-current-raised-phone.png`。

## 2026-07-01 顶部 About 全站回到数据卡片
- 已按用户截图要求，把顶部 `About / 关于` 导航的目标改为首页黑色成就数据卡片段（`51`、`20+`、`12+`、`4`），而不是旧的底部 Product Language 圆形转盘段。
- `AchievementCards` 现在承接 `id="about"`；原 Product Language 圆盘段改为 `id="product-language"`，避免重复锚点。
- 顶部 GooeyNav 现在由 `App` 接管 Work/About 跳转：主页任意滚动位置点击 About 会滚回数据卡片；项目详情页点击 About 会先退出详情页，再落到同一数据卡片位置。
- 已阻止 Lenis `anchors: true` 对顶部受控导航点击进行第二次默认锚点跳转；否则会把自定义落点覆盖到约 `88px` 的错误位置。
- 验证已通过：`npm run build`；本地生产预览 1920x920 下，从主页顶部、主页底部、项目详情页三种路径点击 About，最终均落在 `#about` 数据卡片段，`aboutTop` 约 `197px`，且 `hasDetail=false`、活动导航为 `#about`。

## 2026-07-01 圆盘速度、空白滚动区域与重复入口修正
- 已根据用户截图继续修正 Product Language 圆形转盘：删除圆盘里的重复白色 M 模块入口 `capstone-device`，只保留左侧来自用户文件的蓝色布面 M 硬件入口 `miro-hardware`；`capstone-device` 项目和素材本身未删除。
- 当前 `expansionCards` 为 8 张：Xiaomi、CatToy、Cup's Cup、Opera、Watsu、Miro、Momenta、Watch。
- 已把圆盘滚轮接管从“大椭圆区域”收窄为“可见图片本身及图片附近小范围”：用户截图中左侧空白、右侧空白、底部文字/空白处滚轮会继续向下滚到 footer；鼠标落在可见图片上或图片近旁时才旋转圆盘。
- 已加快鼠标滚轮旋转手感：单次滚轮换算系数从 `0.006` 提到 `0.01`，单次上限从 `240` 提到 `300`，动画时长从 `0.42s` 降到 `0.26s`。
- 验证已通过：`npm run build`；本地生产版桌面 1920x900 真实滚轮检查显示 8 张圆盘卡、8/8 图片加载、无 `capstone-device`、横向溢出 `0`；鼠标在图片上滚轮只旋转圆盘且页面 `scrollY` 不变，截图标注的三处空白区域均可继续向下滚动。移动端 390x844 轻量检查为 8 张卡、8/8 图片可加载、横向溢出 `0`。

## 2026-07-01 圆盘加载、Cup's Cup 素材与滚轮交互修复
- 已按用户紧急反馈继续处理最后 Product Language 圆形转盘：用户指出快速下滑到圆盘时图片显现速度仍跟不上滚动速度，同时要求接入 `C:\Users\Yang\Desktop\作品集\旋转圆盘\cup‘s cup` 中的 Cup's Cup 素材，并修正鼠标停留在圆盘区域时滚轮应持续旋转圆盘而不是继续翻页的问题。
- 已把 Cup's Cup 文件夹素材更新到站内：`正方形.png` 覆盖为 `/portfolio/cup-cup-orbit-square.png`，并重新生成 `/portfolio/cup-cup-orbit-fast.webp`（640x640 WebP，约 14KB）；`详情页第一张图.png` 到 `详情页第八张图.png` 按顺序接入为 `/portfolio/cup-cup-detail-01.png` 到 `/portfolio/cup-cup-detail-08.png`。
- 已更新 `cup-cup` 项目数据：圆盘/详情封面使用新的正方形图，详情页 gallery 使用 8 张宽幅详情图，来源记录为用户给定本地文件夹；图片墙原 `cup-cup-wall-card.png` 保持不动，避免影响之前已调好的首页图片墙。
- 已把当前圆盘 8 张轻量图提前纳入首页 warmup，并在圆盘组件自身加 650ms 早期预取保险：`expansionCards` 图片在 Daima 后续图之后优先预热，圆盘 blob 预取从原来的 load 后较晚队列提前到页面稳定约 650ms 后启动，同时向 `<head>` 插入当前 8 个圆盘 WebP 的 `preload` 链接，仍保持省流量/2G 跳过策略。
- 已新增圆盘滚轮捕获逻辑：当页面已经进入圆盘阶段，且鼠标位于圆盘图片或下方圆盘区域内时，滚轮只驱动圆盘无限旋转并阻止页面继续下滑；鼠标移到圆盘区域外的空白处再滚动时，页面恢复正常向下滚动。
- 验证已通过：`npm run build`；当前本地生产版桌面检查为 8 张圆盘卡、8/8 图片加载、横向溢出 `0`；圆盘图片上滚轮保持页面 `scrollY` 不变并切换 active 卡，截图标注的空白区域滚轮可继续翻页；点击 Cup's Cup 可进入详情页，8 张详情图正常显示为宽幅图。
- 移动端 390x844 验证已通过：当前圆盘为 8 张卡，圆盘区 8/8 图片可加载、横向溢出 `0`；Cup's Cup 详情页标题正确、8 张详情图存在、首张为 `/portfolio/cup-cup-detail-01.png`，控制台无错误。

## 2026-07-01 Watsu 接入 Product Language 圆形转盘
- 已按用户要求检查 `C:\Users\Yang\Desktop\作品集\旋转圆盘\watsu`：对应详情项目 `cross-ripple` 和站内素材已存在，但首页最后的 Product Language 圆形转盘 `expansionCards` 中还没有 Watsu。
- 已生成轻量圆盘图 `/portfolio/watsu-orbit-fast.webp`（640x640 WebP，约 15KB），避免把原 1254 方图重新放回首页圆盘加载路径。
- 已在 `expansionCards` 中新增 Watsu 卡片：`id: 'watsu'`、`projectId: 'cross-ripple'`、label `Watsu`，点击进入现有 Cross-ripple / Watsu 详情页。
- 保留现有圆盘几何、GSAP scroll、拖拽/点击、图片 blob 预取和接近视口挂载逻辑；本轮只新增一张轻量图和一条卡片数据。
- 验证已通过：`npm run build`；Watsu 接入后后续又移除重复 `capstone-device` 圆盘入口，当前桌面与移动均为 8 张圆盘卡、8/8 WebP 图片加载完成、横向溢出 `0`；桌面点击 Watsu 可进入 Cross-ripple 详情，且 Watsu 媒体正常渲染。

## 2026-07-01 首页图片加载优化
- 已继续完成交接里暂停的“网站加载慢”排查，先本地生产构建并用 Playwright 抓资源瀑布，不凭感觉压图或重写动画。
- 实测首屏 5 秒内原本会提前加载最后 Product Language 圆盘的 8 张 1254x1254 方图，约 `10.3MB`；这些图片位于页面底部，且每个 item 有 `.expansion-card-bg` / `.expansion-card-img` 两层。
- 已做最小代码修改：只把这两层圆盘图从 `loading="eager"` 改为 `loading="lazy"`，并加 `fetchPriority="low"`；不改图片源、圆盘几何、点击、拖拽、GSAP scroll 行为或详情页数据。
- 已补充首屏稳定后的空闲预加载队列：页面 `load` 后等待空闲，再按 3 张一批、`fetchPriority="low"` 预热 Daima 后续图、实体产品、图片墙前段和底部圆盘图；开启省流量或 2G 连接时跳过。
- 已给圆盘段补充接近视口触发器：当 `.expansion-section` 距离视口约 1800px 内时，立即低优先级预热 8 张圆盘图，避免快速滚动到圆盘区域时仍等待图片。
- 已生成 8 张 640x640 WebP 圆盘首页展示版（`*-orbit-fast.webp`），合计约 198KB；原 1254 方图保留在仓库中，不作为首页圆盘首选加载资源。
- 已将圆盘 WebP 在页面空闲后通过同源 `fetch` 预取为 blob URL；圆盘接近视口时再挂载真实图片节点，优先使用已预取的 blob，避免线上 `img` lazy/eager 调度不稳定。
- 验证已通过：`npm run build`；桌面 1440x1100 本地生产版初始只保留 8 个圆盘卡片壳、图片节点数 `0`；页面空闲预取后接近圆盘区会挂载 8 张 blob/WebP 图并全部加载完成，横向溢出 `0`，控制台错误 `0`。
- 移动端 390x844 验证通过：初始图片节点数 `0`，接近圆盘区后 8/8 WebP 圆盘图加载完成，横向溢出 `0`，控制台错误 `0`。
- 仍未处理：`momenta-detail-video.m4v` 约 103MB、图片墙大量视觉资产、真实线上网络环境和 Vercel 部署后的 waterfall；这些需要后续单独测量后再决定是否转码或生成小尺寸衍生图。

## 2026-07-01 全量交接文档
- 用户要求暂时停止网站加载变慢问题，不继续做性能排查或代码优化；本轮没有修改运行时代码、图片加载策略、视频压缩或 Vercel 配置。
- 已重写 `NEXT_AGENT_HANDOFF.md`，把当前工作目录、线上地址、GitHub、最新提交、首页模块顺序、Daima 四联、实体产品三卡、横向图片墙、产品语言圆盘、详情页规则、AGNES Agent、Email 浮球、图片生成红线、已知风险与下一步验证清单集中整理为下一窗口第一入口。
- 已核对当前圆盘 `expansionCards` 的真实状态：Xiaomi、CatToy、Cup's Cup、Opera、Miro 硬件、Momenta Touch、Capstone、Watch；特别标注 `miro` / `miro-hardware` 和 `momenta` / `momenta-touch` 不能混。
- 已记录加载变慢的未验证怀疑点：圆盘 8 张大方图、每个圆盘 item 双层 eager 图片、Momenta Touch 大视频和图片墙大量视觉资产；下一位 agent 如继续性能任务，应先测量 network waterfall，再做最小优化。

## 2026-06-30 圆盘方图、Miro 硬件与 Watsu 详情接入
- 按用户要求修正最后圆形圆盘卡片：所有圆盘图片都改为 1254x1254 方图，`.expansion-card-img` 统一 `padding: 0`、`object-fit: cover`，不再出现四边灰/白留边；已有产品文件夹提供的正方形图直接使用。
- 新增独立项目 `miro-hardware`，只代表用户刚给的 Miro 硬件设备，不覆盖原有 `miro` AI/Web 演练系统；圆盘入口短名为 `Miro`，详情页为 `mediaOnlyDetail`，先放压缩后的 `miro-hardware-detail-video.mp4`，再放 4 张宽幅详情图。
- 更新 `cross-ripple` / Watsu 详情页：使用 `C:\Users\Yang\Desktop\作品集\旋转圆盘\watsu` 中最新素材，先放 `watsu-detail-video.mp4`，再按用户更新后的顺序放 8 张图 `watsu-detail-01.png` 到 `watsu-detail-08.png`；项目封面换为 `watsu-orbit-square.png`，但首页图片墙原 Watsu 横图保持不动。
- 四联大屏前 `ModuleIntro` dark variant 已去掉成就区下方可见横线，并加大三行小字上下留白；当前桌面 padding 约 `151px / 132px`，移动端约 `88px / 82px`，黑底全宽，文字仍为浅灰白小字。
- 验证已通过：`npm run build`；Playwright 桌面 1440x920 与移动 390x844 检查确认 dark intro 背景/留白、圆盘卡片无 padding、Miro 硬件视频+4图、Watsu 视频+8图顺序均正确。

## 2026-06-30 圆形圆盘真实产品与 Momenta Touch
- 已把最后的圆形圆盘模块从占位内容替换为真实产品入口：Xiaomi、CatToy、Cup's Cup、Opera、HeartKit、Momenta、Capstone、Watch；圆盘 item 改为可点击按钮，继续保留原有旋转/拖拽/hover 逻辑，并通过现有 `onOpenProject` 路由进入详情页。
- 新增独立硬件项目 `momenta-touch`，标题为 `Momenta Touch`，不覆盖原有 UI 项目 `momenta`。该项目只用于产品语言圆盘和详情页，类型按工业设计 / 硬件概念处理。
- 已从 `C:\Users\Yang\Desktop\作品集\momenta` 接入 `正方形.png` 作为圆盘正方形图，接入 `X2.m4v` 作为详情页视频，并按用户给定顺序接入 `详情页第一张图.png` 到 `详情页第八张图.png`。
- `momenta-touch` 详情页启用 `mediaOnlyDetail`：顶部仍保留项目简短解释，往下先显示视频，再显示八张图片；不渲染数字/Web 项目的 case-study 文字模板，避免把工业设计外观项目做成网页项目说明页。
- 四联大屏前的 `ModuleIntro` 已使用 dark variant，背景与 Daima 深色段落连续，文字为浅灰白小字；其他模块导语仍保持原有节奏。
- 本地验证已通过：`npm run build`；Playwright 桌面/移动端检查圆盘 8 个 item、Momenta Touch 跳转、视频+八图顺序、无 case-study 模板、四联导语黑底、无横向溢出。

## 2026-06-30 CatToy 圆盘与详情素材替换
- 已从 `C:\Users\Yang\Desktop\作品集\CatToy` 接入用户准备好的素材：`正方形.png` 复制为 `cat-toy-orbit-square.png`，五张 `详情页第X张图.png` 按第一到第五顺序复制为 `cat-toy-detail-01.png` 到 `cat-toy-detail-05.png`。
- 圆形圆盘里的 `CatToy` item 已改用新的正方形封面；`cat-turntable` 详情页 gallery 已改为五张新横向图，并启用 `mediaOnlyDetail`，不再渲染 case-study 文字模板。
- 新增 `detail-media-product-wide-frame` 展示规则，按 1916:821 原比例显示 CatToy 宽幅产品图；桌面和移动端都保持原图比例，不做网页截图倾斜模板。
- 本次刻意没有更换横向图片墙里的猫玩具卡片，也没有更换实体产品旋转模块主图，避免影响用户之前已调过的首页图片墙/实体产品节奏；后续如用户明确要求再单独替换。
- 本地验证已通过：`npm run build`；Playwright 桌面确认 CatToy 圆盘点击可进入详情、详情页 5 张图顺序正确且无 case-study；移动端确认首图 390x167、无横向溢出。

## 2026-06-30 首页模块顺序与章节导语
- 按用户要求仅调整首页模块渲染顺序：Hero、成就数字、Daima 四联大屏、实体产品旋转模块、横向图片墙、圆形圆盘模块、Footer/Agent 等原有内容。
- 新增可复用 `ModuleIntro`，分别为 AI/Web/App 四联大屏、实体产品模块、Project Archive 图片墙接入中英文小字导语；导语为居中浅灰小字号，不加卡片、边框或阴影，且 `pointer-events: none` 不影响点击和拖拽。
- 更新圆形圆盘模块文案为 `Product Language / 产品语言` 方向，保留红色强调词视觉，并新增轻量 `.text-emphasis`。
- 本地验证已通过：`npm run build`；Playwright 检查桌面模块顺序、英文/中文语言切换、Agent/邮箱按钮存在、桌面与 390px 移动端横向溢出均为 `0`，并确认 Daima、实体产品旋转卡、图片墙卡片仍可点击进入详情页。

## 2026-06-29 图片墙指定卡片图源修正
- 继续修正用户截图中红框旧白底设备拆解卡：确认其实际来源为 `cmf-electronics` 照片墙卡片，而不是 `capstone-device`；已为 `cmf-electronics` 单独指定 `wallImage: /portfolio/capstone-watch-wall-card.png`，并把桌面横向 gap 提高到约 64px，避免卡片左右挤贴。
- 按用户最新指定，只调整横向图片墙卡片图源，不改 Daima 四连屏本体、不改详情页主图结构。
- `The Cup's Cup` 图片墙卡片已按用户指定替换为水杯成品图适配版 `cup-cup-wall-card.png`，并单独使用 `wallImageFit: cover` 满铺卡片；详情页仍保留原来的 `cup-cup-stage.jpg` 结构。
- `Miro AI Rehearsal System` 与 `Miro AI Governance Notes` 的图片墙卡片已改用四连屏 Miro 图 `daima-work-cover-01.png`；`Pai Li Shi` 与 `Food Health Feedback Model` 的图片墙卡片已改用四连屏拍立食图 `daima-work-cover-02.png`。
- `Offer Quest` 图片墙卡片已改用用户提供的键盘小岛图并生成适配版 `offer-quest-keyboard-wall-card.png`；`Feel Disambiguation NLP` 图片墙卡片已改用用户提供的橙色光圈图并生成适配版 `cbs5502-nlp-wall-card.png`。
- `Capstone AI Device Concept` 图片墙卡片已按用户指定替换为黑底手表图适配版 `capstone-watch-wall-card.png`；`Sichuan Opera Drawing Ruler` 图片墙卡片已改用满铺适配版 `opera-ruler-wall-card.jpg`，避免继承详情页 `contain` 造成四周留边。
- 图片墙排序已升级为按 `wallGroup` 去重：Miro / 拍立食 / 李白 / TCM 等同源或同视觉项目不再同时出现在横向图片墙里，避免同一屏看到重复卡片造成项目数量偏少的观感。
- 图片墙每行已从 6 张短循环改为完整项目序列错位循环，并把桌面横向 gap 从 18px 提高为响应式较大间距，减少同屏重复和左右挤贴；旧手表拆解图的可见模块入口已替换为黑底手表图。
- 注意：截图里被标为 Miro 的灰色圆形产品卡在项目数据中不是 Miro 项目，未强行改为 Miro 图，避免图片与点击详情页错配。

## 2026-06-29 图片墙点击与水疗卡片满铺修正
- 修复横向图片墙在 GSAP 持续移动时普通鼠标点击可能不触发原生 click 的问题：桌面端改为在 `pointerup` 判断短按直接进入对应项目，拖拽时仍不误跳；键盘/触摸保留 click 兜底。
- 重新生成 `public/portfolio/watsu-hydrotherapy-wall-card.png` 为 1.62:1 满铺 cover 裁切版，并为 `cross-ripple` 单独设置 `wallImageFit: 'cover'`，避免继承详情页 `imageFit: contain` 导致图片墙留四边。
- 去掉图片墙卡片正面的 1px 边框，让图片直接贴满圆角卡片。
- 本地验证已通过：`npm run build`；Playwright 确认真实鼠标点击图片墙可进入详情、22 个首页图片墙项目均可打开详情、水疗图片自然尺寸 `1944x1200` 且显示尺寸与卡片完全一致、桌面和移动端横向溢出均为 `0`。

## 2026-06-29 图片墙资产与跳转修正
- 按用户要求只调整横向图片墙，不改 Daima 四连屏本身：Miro、拍立食、李白、Home Form Coach 的图片墙卡片分别改用对应四连屏相关视觉，其中拍立食统一使用用户确认的浅绿色手持手机成品图。
- 新增图片墙专用适配图：`miro-daima-wall-card.png`、`palifood-handheld-wall-card.png`、`libai-daima-wall-card.png`、`sport-daima-wall-card.png`、`watsu-hydrotherapy-wall-card.png`，均按图片墙卡片比例重新做画布适配，避免直接硬裁或随机放大。
- 已将水疗 / Cross-ripple Hydrotherapy Wearable 图片墙卡片替换为用户提供的 `watsu/图片1.png` 适配版本；sport 卡片重新适配裁切，避免半张脸被裁掉。
- 图片墙排序增加 `wallGroup` 防邻接逻辑，避免同一项目/同源项目连续挨在一起；首页和详情页底部图片墙共用同一排序逻辑。
- 本地验证已通过：`npm run build`；Playwright 确认首页与详情页图片墙图源正确、无同组相邻、卡片可点击进入对应项目，桌面和移动端横向溢出均为 `0`。

## 2026-06-29 详情页底部图片墙替换
- 已按用户要求删除项目详情页底部旧的“证据”和“同方向作品”渲染模块；首页原有横向图片墙继续保留。
- 新增 `DetailShowcaseFooter`，在每个项目详情页最底部复用首页图片墙的三排横向流动结构，避免再出现证据卡片和同方向作品卡片。
- 图片墙资源调整：`sport / Home Form Coach` 在图片墙中改用用户指定的速度运动图 `public/portfolio/sport-speed-wall-cover.png`；`Xiaomi CMF` 在图片墙中改为满卡片 `cover` 展示，不再保留四边留白。
- 本地验证已通过：`npm run build`；Playwright 桌面与移动端检查确认首页图片墙仍为 1 个、详情页底部图片墙为 1 个、旧模块数量为 0、sport 图源替换生效、Xiaomi 卡片不再使用 contain、横向溢出为 0。

## 2026-06-29 Home Form Coach 详情页专属叙述
- 审计发现 `sport / Home Form Coach` 是首页四连屏核心入口之一，但详情页 case-study 区仍依赖通用 fallback 叙述，容易显得像模板页，不符合“每个详情页要有完整产品叙述”的目标。
- 已新增 `sport` 的专属 `caseStudyOverrides`：标签为 `Fitness AI case / 运动 AI 案例`，标题为 `Local posture coaching loop / 本地姿态教练闭环`，四个叙述卡分别覆盖 `Training Entry`、`Pose Tracking`、`Form Feedback`、`Report Loop`。
- 这次只改文案叙述结构，不改图片、动效、布局、AGNES/Agent、拍立食素材或其他项目呈现。
- 本地验证通过：`npm run build`；`node tools/verify-detail-format.mjs http://127.0.0.1:5233/` 返回 `checked=46`、`issueCount=0`。Playwright 单页取证确认 `Home Form Coach` 不再显示 `Digital product case`、`Core Flow` 或 `Shaped around the project` fallback 文案，且横向溢出为 `0`。

## 2026-06-29 TCM Knowledge Graph 首图高清修正
- 详情页深度审计发现 `tcm-kg` 首图 `tcm-graph-clean.jpg` 天然尺寸仅 `740x430`，在桌面和移动端都会成为低清放大素材。
- 已回到本地源项目 `Desktop/semester1/CBS5504-周四晚/final project` 复核素材；没有找到同一张独立知识图谱的更高清裁图，项目源里的高清完整流程板为 `资源 1.png`，已对应站内 `public/portfolio/tcm-full-process-board.png`。
- 已将 `TCM Knowledge Graph` 的首图和 gallery 第一张改为 `tcm-full-process-board.png`，保留 `tcm-graph-clean.jpg` 作为第二张辅助证据图；并新增 `tcm-kg` 的移动端安全图映射到 `tcm-full-process-board-mobile.png`。
- 本地验证通过：`npm run build`、`node tools/verify-detail-format.mjs http://127.0.0.1:5231/` 返回 `checked=46`、`issueCount=0`；深度审计 `tmp/detail-depth-audit.mjs` 返回 `count=44`、`issueCount=0`。桌面与移动端截图已人工复核，TCM 首图不再使用低清裁图。

## 2026-06-29 详情页产品/CMF 媒体舞台修正
- 按用户“网页项目可用黑底透视，工业/产品/CMF 按正常产品图呈现”的规则，拆掉 `detail-media-product` 与 `detail-media-cmf` 首图继承黑底 `100svh` 网页舞台的问题，避免产品图出现大面积黑边或被误当网页截图。
- 新增 `detail-media-fit-light` 浅底完整展示类型，用于 `hydrotherapy-clean.jpg` 与 `cmf-electronics-source-cover.jpg` 这类宽幅资料/证据图；图片使用 `object-fit: contain`，保持资料图完整可读，不再被 `cover` 强裁。
- 清理 `detailMobileSources` 中已不再使用且偏离参考母版的 `palifood-mobile-flow-showcase` / `palifood-feedback-loop-showcase` 映射，防止拍立食后续又误回到自由生成的三手机/说明卡方向。
- 本地验证通过：`npm run build`；`node tools/verify-detail-format.mjs http://127.0.0.1:5230/` 返回 `checked=46`、`issueCount=0`。人工复查桌面与移动截图：Miro 网页透视未受影响，拍立食仍使用用户确认的浅绿色手持图，猫玩具/水疗/CMF 不再出现黑底大空洞。

## 2026-06-26 详情页格式审计与 CBS5502 首图修正
- 使用 Product Design audit / QA 思路重新抓取当前所有公开项目详情页的桌面与移动端初始状态、首图媒体状态，并对照用户确认的顶部信息区与网页类黑底透视参考。
- 结构门禁仍通过：`npm run build` 与 `npm run verify:detail-format -- http://127.0.0.1:5206/` 返回 `checked=44`、`issueCount=0`。
- 将 `cbs5502` 首图从模板缩略图 montage 改为项目源文件中的真实演示证据图：`public/portfolio/cbs5502-data-cleaning.png`；旧 `cbs5502-montage.png` 保留为第二张证据图。
- 为 CBS5502 这类含大量文字/图表的研究证据图新增 `detail-media-source-contain` 展示：桌面仍占完整媒体屏，图片完整 contain；移动端按 16:9 原比例展示，避免强行满屏导致内容不可读。
- 更新 `tools/verify-detail-format.mjs`，允许显式标记为 `detail-media-source-contain` 的非网页研究证据图使用 `object-fit: contain`，但普通产品/CMF/研究图仍保持原有 full-media 检查。
- 视觉复查路径：`tmp/detail-visual-audit-20260626-current/`、`tmp/detail-media-stage-audit-current/`、`tmp/cbs5502-final-check/`。

## 2026-06-26 拍立食新增定稿图
- 已按用户提供的原图新增拍立食详情页图片：`public/portfolio/palifood-handheld-fresh.png`。
- 该图为用户已确认的生成素材，颜色、光影、手机角度、排版和整体风格不可重生成或改写；仅允许做不改变内容的尺寸/比例适配。
- 当前页面仅通过 `detail-media-source-aspect` 做 16:9 原比例展示，图片使用 `object-fit: contain`，容器背景贴近原图浅绿色；不得改为黑底、改色、重新排版或重新生成。
- 已将该图加入 `palifood` 项目图库第一位，并为它单独设置原始比例展示，避免详情页后续图库的竖向满屏容器裁切画面。
- 本地验证通过：`npm run build`；`npm run verify:detail-format -- http://127.0.0.1:5205/` 返回 `checked=44`、`issueCount=0`。单图检查确认自然尺寸 `1672x941`、桌面 `1488x836`、移动端 `390x218`、横向溢出 `0`。

## 2026-06-25 Product asset cleanup pass
- Added a higher-resolution image2-generated cat-turntable lifestyle image as `public/portfolio/cat-turntable-lifestyle-realistic.png` and pointed the `cat-turntable` cover/first gallery image to it. The generated image keeps the pink turntable toy structure but improves cats, lighting, floor contact, and scene realism.
- Cleaned old portfolio-page artifacts from hydrotherapy assets: `hydrotherapy-clean.jpg` no longer includes the left-side 01-05 navigation strip, and `hydrotherapy-detail-china.jpg` no longer includes the left-side navigation numbers or bottom `Design Comes From Life` tagline.
- Checked Xiaomi official product imagery through the current Xiaomi Mall product page. The available high-resolution official assets are for `Xiaomi 骨传导耳机2`, so they were treated as candidates only and not used to replace the first-generation Xiaomi CMF project image.
- Image2 attempts for the Xiaomi first-generation earphone image did not preserve the product and were rejected. Added `public/portfolio/xiaomi-cmf-first-gen-remastered.jpg` instead, using a source-preserving 1920x1366 detail-page canvas derived from the original first-generation cover so the CMF/color/layout remain consistent while `cover` no longer cuts the desktop hero content.

## 2026-06-25 Detail format rule verified + heart source search
- Re-verified the user's clarified rule: website/web-app detail pages keep the fullscreen black perspective stage, while product/CMF/research pages use normal fullscreen media without perspective.
- Local validation passed: `npm run build`; `npm run verify:detail-format -- http://127.0.0.1:5201/` returned `checked = 44`, `visibleProjectCount = 21`, `hiddenPendingCount = 1`, and `issueCount = 0`.
- Production validation passed: `npm run verify:detail-format -- https://portfolio-site-three-rose.vercel.app/` returned `checked = 44`, `visibleProjectCount = 21`, `hiddenPendingCount = 1`, and `issueCount = 0`.
- Focused runtime check confirmed Miro starts with a perspective transform and flattens on scroll; Xiaomi CMF remains `transform: none` with `object-fit: cover`.
- Searched local/project sources for Heart Disease Bracelet Kit using heart/bracelet/cardiac/health/心脏/手环 terms. `public/portfolio/bracelet-kit-clean.jpg` is not valid source evidence because it shows an opera-mask/ruler image, and the COMP5571 device renders appear to be a different device project. `heart-bracelet` remains source-pending.

## 2026-06-25 Detail format verification gate
- Added `tools/verify-detail-format.mjs` and `npm run verify:detail-format` so future detail-page changes can be checked against the current public-format contract.
- The verifier opens every media-backed public project on desktop and mobile, checks compact detail headers, metadata placement, image load, fullscreen media dimensions, digital/web perspective, non-web no-perspective media, global header/Agent/email controls, and horizontal overflow.
- It also checks that source-pending projects such as `heart-bracelet` are not exposed on the homepage or related project links before source images are available.
- Updated the Agent profile snapshot so `projectCount` reflects public media-backed projects, not hidden source-pending records.
- Local validation passed: `npm run build`; `npm run verify:detail-format -- http://127.0.0.1:5201/` returned `checked = 44`, `visibleProjectCount = 21`, `hiddenPendingCount = 1`, and `issueCount = 0`.

## 2026-06-25 Detail format public-completeness guard
- Tightened the digital/web first-media stage after visual comparison with the user's latest reference screenshot: the screenshot plane now starts closer to the reference top position while keeping the same fullscreen black stage and vertical perspective.
- Added a public-completeness guard for source-pending projects: projects without confirmed detail media, currently `heart-bracelet`, remain in data for future completion but cannot be opened as public detail pages, related project links, or Agent navigation targets.
- This prevents an incomplete pending-media page from being delivered under the "every project must match the reference format" goal.
- Local validation passed: `npm run build`; Playwright audit checked 21 media-backed projects plus the hidden pending project on desktop and mobile (`44` states total), with `issueCount = 0`.

## 2026-06-25 Detail media type-specific final pass
- Applied the user's clarified rule: website/web-app detail pages use the fullscreen black perspective stage, while non-website industrial/product/CMF/research pages stay as normal fullscreen media without perspective.
- Split detail media visual kind from case-study content kind so UI/dashboard evidence such as `miro-governance` can render as a web prototype without changing its research classification.
- Added `public/portfolio/cup-cup-stage.jpg` as a source-preserving Cup's Cup first-media composition to avoid stretching the narrow original product photo.
- Tightened mobile detail-title sizing so long project titles stay within the compact top-detail format with no `title-too-tall` flags.
- Local validation passed: `npm run build`; Playwright audit checked all 21 visible detail pages on desktop and mobile for media kind, transform direction, image load, title lines, and `overflowX = 0`.

## 2026-06-25 Detail media fullscreen coverage correction
- Tightened the project detail first-media stage so each visible project detail uses a true `100svh` fullscreen media band with no framed-card padding.
- Updated the type rule after user clarification: only digital/web prototype detail media uses the bottom-near / top-far `rotateX` perspective; research, product, and CMF media render as normal fullscreen images with `transform: none`.
- Reduced the digital/web perspective compensation so Miro-style interface screenshots are not horizontally compressed while still keeping the webpage mockup plane effect.
- Research, product, and CMF detail media now use full-bleed `object-fit: cover` instead of contained images inside a black frame.
- Local validation passed: `npm run build`; Playwright QA checked focused Miro/TCM/product entry screenshots and all 21 visible detail pages on desktop/mobile for type-specific transforms, image load, and `overflowX = 0`.

## 2026-06-25 Detail media vertical perspective correction
- Corrected the detail-page first-media tilt direction after the user clarified the desired reference: the media plane must recede vertically, with the top edge smaller/farther away and the bottom edge closer.
- Replaced the mistaken horizontal `rotateY` direction with `rotateX(var(--detail-tilt-x))` on digital/research first media, keeping the black fullscreen media stage and source images unchanged.
- Added a `ProjectDetail` scroll listener that starts the first media around `8deg` desktop / `6deg` mobile and gradually flattens it to `0deg` as the user scrolls down into the media block.
- Local validation passed: `npm run build`; Playwright desktop/mobile QA confirmed Miro, Pai Li Shi, Li Bai, and Home Form Coach start with vertical perspective, flatten to `0deg` after scrolling, and keep `overflowX = 0`.

## 2026-06-25 Miro detail reference correction
- Corrected the Miro detail page after the user pointed out the previous implementation did not match the selected references.
- Top hero now follows the option-1 screenshot: `PRODUCT / WEB / SYSTEM`, one-line `Miro Rehearsal System`, short cross-cultural rehearsal summary, and a right-side vertical metadata rail with `YEAR / ROLE / SOURCE STATUS`.
- First media block now uses `public/portfolio/miro-detail-reference-dashboard.png`, cropped from the selected option-4 black dashboard image, instead of the mismatched previous interface image.
- Tightened desktop vertical spacing so the black dashboard media stage begins around y=448 at `1488x1058`, closer to the reference, with no horizontal overflow.
- Local validation passed: `npm run build`; Playwright desktop/mobile QA confirmed correct copy, vertical metadata, image source/natural size, desktop title one-line, and mobile overflow `0`.

## 2026-06-25 Detail media untilt correction (superseded)
- Removed the extra CSS `rotateY/rotateZ` transform from digital/research detail-page first media images after the user flagged Li Bai and Sport as randomly tilted.
- Superseded by `2026-06-25 Detail media vertical perspective correction`: the correct behavior is controlled vertical `rotateX`, not `transform: none`.
- The black first-media stage remains, but images now render horizontally with `transform: none` and no floating shadow.
- Added `public/portfolio/palifood-detail-reference-stage.png`, a source-preserving horizontal composition of existing Pai Li Shi screenshots, so the mobile H5 project no longer spills as a giant portrait image in the fullscreen media stage.
- Local validation passed: `npm run build`; Playwright desktop/mobile QA confirmed Miro, Pai Li Shi, Li Bai, and Sport first images all have `transform: none`, loaded natural sizes, and `overflowX = 0`.

## 2026-06-25 Project detail page visual direction (superseded)
- Earlier detail-page attempt moved toward compact top typography and a black media stage, but it still used the wrong Miro kicker, horizontal metadata, and mismatched first image.
- Treat this entry as superseded by `2026-06-25 Miro detail reference correction` above.

## 2026-06-25 Industrial design expansion copy
- Replaced the Tresmares placeholder expansion copy with the user's selected version 3 for the industrial/product design section.
- New English title: `Product form grows from / Use and Feeling into / clarity`; new Chinese title: `产品形态来自 / 使用与感受 并走向 / 清晰`, with the red emphasis on `Use and Feeling / 使用与感受`.
- Updated the small kicker to `Product Form / 产品形态` and replaced the lower description with the selected English/Chinese copy about form language, surface treatment, ergonomics, and product identity.
- Local validation passed: `npm run build`; Playwright confirmed English/Chinese text, red emphasis, description rendering, desktop overflow `0`, and mobile overflow `0`.

## 2026-06-25 Default English language pass
- Changed the first-open site language to English (`lang = en`) so the header, navigation, hero, and homepage UI default to English; the top language toggle now offers `中文` from the default state.
- Updated the brand lockup from `AI Portfolio / AI 作品集` to `YANG` in the circle plus `Portfolio / 作品集` beside it.
- Made the Daima four-work panel titles and categories bilingual so English mode shows English work labels and Chinese mode shows Chinese labels.
- Local validation passed: `npm run build`; Playwright confirmed default `html.lang=en`, `YANG + Portfolio`, `Work / About`, Chinese toggle target, Daima English copy, Chinese toggle state with Daima Chinese copy, default visible text has no Chinese except the language switch button, and mobile overflow `0`.

## 2026-06-25 Bill Chien-style contact buttons
- Added a fixed Bill Chien-style email copy button using `lin297861138@gmail.com`: collapsed `80x80` black circle, white mail icon, click-to-copy, `EMAIL COPIED` pill expansion to `212px`, right-anchored icon, press dip, and timed retract.
- Restyled the existing Agent floating entry to the same black/white circular button language with a robot icon while preserving the original Agent panel, AGNES request flow, fallback logic, click-outside close, and project navigation behavior.
- Local validation passed: `npm run build`; Playwright desktop QA confirmed email button `80x80 -> 212x80 -> 80x80`, timing close to the Bill Chien reference, Agent panel still opens, and mobile QA confirmed no horizontal overflow with stacked 72px buttons.
- Release status: GitHub `main` contains the contact-button update, and Vercel production fixed alias `https://portfolio-site-three-rose.vercel.app/` has been verified with the same button behavior and clipboard output.

## 2026-06-25 Email second-click press fix
- Re-sampled the Bill Chien source email control and confirmed second click while expanded keeps the pill width at about `212px`; only the whole pill press-scales to about `95%` and then rebounds, with the retract timer restarted.
- Fixed Yang's email copy button so an expanded second click no longer clears `is-copied` first. It now preserves the expanded pill, applies the press state, copies the same email, and resets the collapse timer.
- Local validation passed: `npm run build`; Playwright desktop QA confirmed first click expands, second click stays expanded with press scale only, clipboard remains `lin297861138@gmail.com`, Agent panel still opens, and mobile overflow stays `0`.

## 2026-06-25 Daima nav rectangle removal
- Removed the unwanted rectangular background from the `Work / About` GooeyNav group while `body.is-daima-active` is applied.
- Kept the active black pill (`Work` / `作品`) and the language toggle styling unchanged; only the nav list container background/border is now transparent.
- Local validation passed: `npm run build`; Playwright confirmed `.gooey-nav-container ul` background is transparent, border is 0, active pill remains visible, and mobile overflow stays `0`.

## 2026-06-24 Daima panel image replacement
- Replaced only the four Daima work-panel background images with the four user-provided screenshots, in order, stored as `public/portfolio/daima-work-cover-01.png` through `public/portfolio/daima-work-cover-04.png`.
- Kept all project titles, categories, click targets, detail pages, Agent behavior, and interaction structure unchanged.
- Local validation passed: `npm run build`; Playwright QA confirmed the four panel image paths load in order at `1916x821`, and mobile horizontal overflow remains `0`.

## 2026-06-24 Daima fourth panel switched to sport
- Updated the Daima four-work panel copy so all visible panel titles/categories are English-only: `Miro AI Rehearsal System`, `Pai Li Shi`, `Li Bai Interactive Website`, and `Home Form Coach`.
- Replaced the previous fourth Daima entry from `Offer Quest` to the sport project `Home Form Coach`, backed by `https://github.com/Yang-lab1/sport` and the confirmed live site `https://sport-yangs-projects-d2ad4c9e.vercel.app`.
- Added the `sport` project to portfolio data with design concept, live-site link, source note, evidence, Agent aliases, and gallery assets under `public/portfolio/sport-home-form-coach-*`.
- Replaced `offer-quest` with `sport` in the primary `digitalCaseIds` sequence while keeping the original Offer Quest project record available for rollback/reference.
- Local validation passed: `npm run build`; Playwright desktop QA confirmed nav/language/Agent presence, four Daima panels, English-only panel copy, fourth-panel click into `Home Form Coach`, live link, and loaded detail media; mobile QA confirmed four panels and `overflow-x = 0`.

## 2026-06-24 Daima Miro cover and project text update
- Replaced the first Daima four-work panel image with the user-provided attachment, stored as `public/portfolio/miro-daima-cover.png`.
- Updated the four Daima panel texts from source-site placeholder names to portfolio-specific labels: `Miro AI 演练系统 / AI Rehearsal / Web System`, `拍立食 / Food AI / Mobile H5`, `李白互动网站 / Digital Humanities / Web`, and `Offer Quest / Career Learning / Quest Prototype`.
- Kept the remaining three panel cover images unchanged as requested.
- Local `npm run build` passed. Playwright QA verified the new Miro image loads, all four labels render, title rolling still works, mobile has no horizontal overflow, and all four panels still open the correct detail pages.

## 2026-06-24 Daima source interaction deep replica
- Reworked the four Daima-style work panels from static fullscreen buttons into source-like panels with internal sticky viewport structure, Lenis smooth scrolling, separate image/title/category scroll layers, and duplicate-title hover rolling.
- Desktop local QA at `1440x900` passed: first panel measured `1440x900`, sticky viewport `1440x900`, image layer `1440x1060`, image `transform/filter` both `none`, title clip `72.8px`, hover title roll `-72.8px`, and natural top/bottom handoff between the first and second panels.
- Mobile local QA at `390x844` passed: work panel height is `480px`, title is left aligned at `24px`, title style is `32px / 44.8px / 500`, and horizontal overflow is `0`.
- Click QA passed for all four panels: NovaTech -> `miro`, Finverse -> `palifood`, Medlink -> `libai`, Orbit -> `offer-quest`; each opens the internal `.detail-page` with launch bridge and media grid.
- Agent alias matching was hardened after QA: explicit project title/alias matches now score strongly, and remote refusal/clarify responses are corrected when the local site evidence has a strong project match. Unicode-input QA for `拍立食是干嘛的` returns Palifood with one project button and no Miro.
- Added `docs/research/components/daima-works-showcase.spec.md` to preserve measured source behavior and local verification targets.
- `npm run build` passed locally. GitHub push and Vercel production deployment are the next release steps.

## 2026-06-18 Tresmares Seven-Card Orbit Geometry
- Completed the stricter desktop orbit correction: exactly seven visible cards, with one centered card and three mirrored cards on each side.
- The cards now use a shared bottom-center circle origin. Their rotation is calculated from each card center back to that origin, so the visible cards read as tangent to one semicircle.
- Local and deployed QA both passed. Desktop `1440px` showed seven visible cards at progress `0.38`, `0.42`, `0.62`, and `0.82`; horizontal overflow stayed `0`.
- At progress `0.42`, measured card centers were symmetric around x `720`: `116 / 276 / 486 / 720 / 954 / 1164 / 1324`.
- GitHub `main` includes the code work at commit `3264d7c`; production deployment `dpl_2UpeNFJ7Uf5Kby16sXBMyC4vqs5R` is aliased to `https://portfolio-site-three-rose.vercel.app/`.

## 2026-06-19 Tresmares Seven-Card White-Erase Fix
- Updated the Expansion orbit so the seven desktop cards remain visibly present instead of fading edge cards below readability.
- Replaced the whole-card blur/fade impression with white edge/bottom wash overlays. This keeps the card image itself sharp while making bottom/edge cards look partially erased by white.
- `cmd /c npm run build` passed.
- Local and deployed Playwright QA passed: desktop `1440x900` has seven visible cards at progress `0.32`, `0.38`, `0.42`, `0.62`, and `0.82`; mobile `390x844` keeps five visible cards from progress `0.32` through `0.82`.
- Visible cards all report `blur(0px)`, horizontal overflow stays `0`, and the edge/bottom disappearance is handled by white wash overlays rather than Gaussian blur.
- Vercel production deployment `dpl_98VtvFfq5xvdg2wB6g5BQgMAV2EF` is aliased to `https://portfolio-site-three-rose.vercel.app/`.
- Follow-up title-area correction: desktop cards no longer use title-proximity wash, because it made a mid-orbit card appear blurred near `further`. Desktop spacing is handled by lowering the orbit origin; white wash remains only for edge/bottom erasure.

## 2026-06-19 Tresmares Center Image Clarity Guard
- The centered Expansion card looked blurred because the `holland` image URL was broken (`404`), not because the orbit should use blur.
- Replaced the `holland` image URL with a valid source and kept visible Expansion card filters at `blur(0px)`.
- `tmp/verify-tresmares-orbit.mjs` now checks `imageLoaded` for visible cards, so future QA catches broken external image sources.
- Latest deployment `dpl_6cSzBzGeeGQGxcjPoErDgBW1rAmU` is aliased to `https://portfolio-site-three-rose.vercel.app/`.

## 2026-06-19 Tresmares Orbit Smooth Scroll Experiment
- Protected the current accepted version with Git tag `fallback-tresmares-orbit-2026-06-19` at commit `2232277`.
- Implemented a GSAP scrubbed proxy progress tween so the pinned orbit feels less stepped during fast wheel input.
- Moved active country label updates to a DOM ref to avoid React re-renders during continuous scroll movement.
- `cmd /c npm run build` passed.
- Local Playwright QA passed for desktop/mobile card counts, image-loaded checks, `blur(0px)`, title overlap, and horizontal overflow.
- Production deployment `dpl_Dd24jd7oDvcBAgUZ6Q726W7ZZQjR` completed and is aliased to `https://portfolio-site-three-rose.vercel.app/`.
- Deployed Playwright QA passed with the same desktop/mobile checks.

## 2026-06-20 Next Agent Handoff
- Added `NEXT_AGENT_HANDOFF.md` at the repository root.
- The handoff records URLs, version anchors, accepted UI states, guardrails, blockers, validation commands, and rollback instructions for the next AI window.
- The handoff package is intended to be committed and pushed to GitHub `main` with this documentation update.

## 2026-06-20 Agent Entry Cleanup + Local Search
- Removed the Agent panel title, explanatory text, preset suggestion chips, and hide-entry row.
- Replaced the old floating/restore icon with a single Apple AssistiveTouch-style dot.
- Added local project alias matching and profile-question replies inside `AgentOrb`.
- Verified locally that `帮我找一下拍立食` opens the matched project.
- `cmd /c npm run build` passed.
- Pushed to GitHub `main`, deployed to Vercel production, and verified `https://portfolio-site-three-rose.vercel.app/` with public Playwright QA.

## 进行中
- Supabase 真实连接仍未完成，当前权威状态是 `missing-env`。
- 需要真实 `VITE_SUPABASE_URL` 与 `VITE_SUPABASE_PUBLISHABLE_KEY` 或 `VITE_SUPABASE_ANON_KEY`，并在目标 Supabase 项目执行 `supabase/portfolio_health.sql`。
- Vercel 当前没有任何环境变量，已通过 `cmd /c npx vercel env ls` 确认。

## 已完成
- Aircenter 风格首页迁移已完成：白底 `YANG` Hero、螺旋视频位、成就数字卡、三卡产品展示、数字案例区、三排作品墙、黑底 `YANG` footer。
- Hero 螺旋视频管线已完成：可从 `source-helix-frames/` 或 `C:\Users\Yang\Desktop\job\web` 渲染 `public/hero-yang-helix-loop.mp4`。
- 产品三卡展示已按 aircenter 方向完成：桌面只显示左/中/右三张，中心最大，左右浅透视并视口裁切，无标题、说明和底部控制按钮。
- Vercel 生产部署已完成，公开 alias 为 `https://portfolio-site-three-rose.vercel.app`。
- Supabase 校验门已添加：`npm run verify:supabase`，当前因缺少环境变量按预期失败。
- 2026-06-05 修复 Hero `YANG` 滚动收拢错位：
  - `src/main.jsx` 收拢目标测量先临时重置 GSAP `x/y/scale`，以静态基准排版计算目标，再恢复当前 transform。
  - 移除 `.air-letter` 滚动收拢 tween 的 stagger，四个原始字母同步收拢。
  - 本地与线上八个滚动检查点验证通过，顺序稳定为 `YANG`，无重叠，无第二套 wordmark。
  - 最新 Vercel 部署 id：`dpl_Cktjs1AGHxp5yx9Bih3xyL4wRoQG`。
- 2026-06-05 补齐 Supabase 交接：
  - 新增 `supabase/README.md`，写清 SQL、`.env.local`、本地验证、Vercel env 和 redeploy 步骤。
  - 整理 `src/lib/supabaseClient.js` 缩进，不改逻辑。

## 最近验证
- `cmd /c npm run build` 通过。
- `node tmp\verify-air-hero-collected.mjs` 通过：四个原始 `.air-letter`，`.air-hero-wordmark` 数量为 `0`，收拢态居中。
- `node tmp\verify-air-hero-yang-midstates.mjs` 本地通过：八个滚动检查点全部无重叠。
- `node tmp\verify-air-hero-yang-midstates.mjs https://portfolio-site-three-rose.vercel.app` 线上通过。
- `Invoke-WebRequest https://portfolio-site-three-rose.vercel.app` 返回 `200`。
- `cmd /c npx vercel env ls` 显示当前 Vercel 项目无环境变量。
- `cmd /c npm run verify:supabase` 仍按预期失败：`reason=missing-env`。

## 下一步
- 如果继续处理 Supabase：先拿到真实 URL/key，在 Supabase SQL editor 运行 `supabase/portfolio_health.sql`，再配置 Vercel 环境变量并 redeploy。
- 如果继续视觉修正：优先对照 aircenter 逐段截图，不扩大无关改动。

## 2026-06-15 GitHub 同步
- 已为 `portfolio-site` 初始化独立 Git 仓库，默认分支为 `main`。
- 已补充仓库级 `README.md`、`AGENTS.md` 和完整 `.gitignore`。
- `npm run build` 已通过。
- 已创建公开仓库 `https://github.com/Yang-lab1/portfolio-site`，并将本地 `main` 完整推送到 `origin/main`。

## 2026-06-16 云端归档
- 已建立 `archive/`、`docs/` 和 `CHANGELOG.md`，补齐恢复、交接、资产与隐私边界。
- 已归档 10 个旧部署包、两卷历史 QA 证据和用户生成的 Hero 候选视频。
- 已生成 SHA-256 校验清单。
- 已提交、推送并建立 `v1.0-handoff`、`v1.1-archive` 版本标签。
- GitHub 全新克隆后归档哈希校验无错误，`npm install` 与 `npm run build` 通过。
- 验收时发现 Vite 8.0.14 安全公告，已升级到 8.0.16；`npm audit` 返回 0 漏洞。

## 2026-06-16 Aircenter 三卡产品段微调
- 已按用户最新反馈修正首页三卡产品段：不再让左右卡片几乎消失，也不再与中间卡片叠压。
- 已完成的具体调整：
  - 缩小中间主卡宽度，恢复与 Aircenter 更接近的版心比例。
  - 降低左右卡片透视倾角与后退深度，避免“折成薄片”。
  - 重算左右卡片水平偏移，让两侧卡片保持可见，同时与中间卡片留出明显空隙。
  - 将左右侧卡从整体 `rotateY` 改为梯形裁切：靠中间的一边保持不变，越往屏幕边缘上下越向内收。
  - 移除临时 `orbit-shot` 自动滚动调试代码。
  - 删除本轮临时截图与 `tmp-product-orbit.spec.ts` 废文件。
- 本轮验证：
  - `npm run build` 通过。
  - 已重新部署到 Vercel production，最新部署 id 为 `dpl_9NLXvXQvSpmTjvNat47N3j6hPD9q`。
  - 当前线上别名仍为 `https://portfolio-site-three-rose.vercel.app`。

## 2026-06-16 React Bits 交互移植
- 已把产品三卡区从阈值切换改为连续拖拽、惯性滑动、松手吸附到最近作品。
- 已把 React Bits GooeyNav 思路移植到当前顶部导航，增强 `作品 / 关于` 的 pill 与粒子反馈；语言切换保持独立按钮。
- 未使用 `npx shadcn add`，因为当前站点是 React + Vite + 普通 CSS 架构，不是 shadcn/Next/Tailwind 项目。
- `cmd /c npm run build` 已通过。
- 已提交并推送到 GitHub `main`，最新提交 `8e86bdc`。
- 已触发 Vercel production 部署，公开别名 `https://portfolio-site-three-rose.vercel.app` 已确认加载新构建资源 `index-CphfTT75.js`。

## 2026-06-17 Achievement CountUp
- 已按用户提供的 React Bits CountUp 思路，为成就数字区接入 `motion/react` 计数动画。
- 成就数字进入视口时从 0 计数到 `51`、`20+`、`12+`、`4`；离开后再次进入会重新播放。
- 已验证 `cmd /c npm run build` 通过，并用本地 Chrome 脚本确认首次进入和二次进入最终数值都能稳定回到目标值。

## 2026-06-17 Achievement CountUp Timing Update
- 已安装 `playwright` 作为 devDependency，用于本地浏览器验证。
- CountUp 时长已从 `1.0s` 调整为 `1.3s`。
- `cmd /c npm run build` 已通过；使用项目内 Playwright + 系统 Chrome 验证本地预览，首次进入和二次进入最终值均为 `51`、`20+`、`12+`、`4`。
## 2026-06-18 Tresmares Expansion Interaction
- 已将原 About 灰底说明区替换为 Tresmares 首页 “Our expansion” 风格的 pinned scroll parallax section。
- 已实现 GSAP ScrollTrigger `pin + scrub`：滚到该区块后 section 固定，标题、图片卡片、Norway 标记、说明文字跟随滚动进度变化。
- 已修复标题行距过紧问题：三行标题之间加入 row-gap，避免 `We join forces with` 中的 `j` 和红色 `Banco Santander` 撞在一起。
- 本地验证：`npm run build` 通过；Playwright 截图确认桌面/移动端无横向溢出，section 中段 pinned，Norway 和说明文字可见。
## 2026-06-18 Tresmares Semicircle Orbit Update
- 已按用户录屏重新校准 expansion 区块：照片卡片改为围绕底部中心点的半圆轨道滚动，不再使用凌乱散点路径。
- 滚动中段会切换 active 国家：本地采样为 `Norway` -> `Denmark` -> `Sweden` -> `Finland`，红点和国家名跟随当前 active 卡片。
- 底部和边缘卡片已加入淡出与 blur，说明文字使用渐变 mask 淡入，标题继续向上裁切。
- 最终验证：`npm run build` 通过；Playwright QA 在 0.22/0.42/0.62/0.82 进度点截图通过，横向 overflow 为 0。
- 已提交并推送到 GitHub `main`：`992e49b`。Vercel production 部署 `dpl_8r9cirCqpbcLuAEuRiNQpYFhDd1v` 已 alias 到 `https://portfolio-site-three-rose.vercel.app/`。

## 2026-06-20 Agent RAG Plan + UI Correction
- 已把 Agent 个人回答从 `羚羊` 改为 `林杨`，并从当前项目数据动态组织能力/定位回答。
- 已移除 Agent 面板右上角关闭 X；现在通过点击浮球或面板外空白关闭。
- 已提高 AssistiveTouch 浮球可见度，避免过暗导致访客忽略。
- 已新增 `docs/PORTFOLIO_RAG_AGENT_PLAN.md`，明确未来 API 版使用 RAG 证据检索、可解释推理摘要和综合置信度/自我怀疑机制；不展示原始隐藏 CoT。
- `cmd /c npm run build` 已通过；`node tmp\verify-agent-panel.mjs` 已验证 Agent 打开、无关闭叉、外部点击关闭、`林杨` 回答和 `拍立食` 跳转。
- 已提交并推送 GitHub `main`（commit `5569c0e`），Vercel production 部署 `dpl_5xgotJtgyMiRqPkqvDxrNd8hqQNk` 已 alias 到 `https://portfolio-site-three-rose.vercel.app/`；线上 QA 确认 Agent 无关闭叉、外部点击关闭、`林杨` 动态回答和 `拍立食` 跳转均通过。

## 2026-06-21 Agent Project Evaluation Answers
- 已新增评价意图判断：当用户问 `你觉得拍立食做得怎么样` 这类问题时，Agent 会输出项目评价，而不是固定搜索提示。
- 已加入 `拍历史`、`派历史` 等拍立食误识别别名。
- 项目结果卡片已增加 `查看项目` / `View case` 的可点击提示，并保留点击跳转详情页。
- `cmd /c npm run build` 已通过；本地 Playwright QA 已验证评价回答、卡片提示和拍立食详情页跳转。
- 已提交并推送 GitHub `main`（commit `359c67d`）；Vercel production 部署 `dpl_CyUSw8w1Ds9T9tMFogDGrkLNwpZK` 已 alias 到 `https://portfolio-site-three-rose.vercel.app/`。
- 线上 Playwright QA 已通过：Agent 评价回答、`查看项目` 提示和拍立食详情页跳转均正常。

## 2026-06-22 Agent API 语义接入
- 新增 `/api/agent` 与 `src/lib/agentClient.js`，面板提交时会先请求服务端模型判断用户意图；缺少 `OPENAI_API_KEY` 或上游失败时自动回退到本地语义匹配。
- Agent 现在按“先回答，再给可点击项目入口”的方式处理项目解释、评价和位置类问题；只有用户明确要求“打开/进入/跳转”时才直接进入详情页。
- 用户更新约束：打开 Agent 面板时浮球不隐藏，仍显示在面板下方；点击浮球或面板外空白可收回。
- 本轮验证：`cmd /c npm run build` 通过。

## 2026-06-22 Agent API Release Candidate
- `cmd /c npm run build` 已通过。
- Vercel production 部署已完成：`dpl_6xJkSpVsSXLs3WktCvL9xphNWF99`。
- 固定线上地址已更新到最新部署：`https://portfolio-site-three-rose.vercel.app/`。
- 本次版本准备保存到 GitHub 并打标签 `v1.2-agent-api-20260622`，用于后续回滚。
- Agent API 通道代码已准备好；真实 AGNES/API 回答仍需要在 Vercel 配置 `OPENAI_API_KEY`、`OPENAI_BASE_URL`、`OPENAI_MODEL`。

## 2026-06-22 Agent Siri Thinking Animation
- 已将 Agent 思考状态从文字提示改为 Siri/Apple 唤醒感的环形动态光晕；等待期间不再显示“我先理解你的问题”这类文字。
- 面板打开和思考时 AssistiveTouch 浮球继续显示，符合用户最新要求。
- 已清理拍立食回答：回答会覆盖项目是什么、服务用户、用户痛点和解决问题，不再输出重复话术或 `。，` 这类异常标点。
- 已收紧项目匹配：`帮我找一下拍立食` 只返回拍立食，不再混出 Miro。
- `cmd /c npm run build` 已通过；本地 Playwright QA 已验证 Siri loader 可见、旧思考文字不存在、浮球思考时仍可见、拍立食只返回 1 个结果并可进入详情。
- 已推送 GitHub `main`，提交 `946bd2a`，并建立版本标签 `v1.3-agent-siri-20260622`。Vercel production 部署 `dpl_5G3Mk7hz7UPg9Rs3QEEbd4mQy5ix` 已 alias 到 `https://portfolio-site-three-rose.vercel.app/`；线上 Playwright QA 同样通过。

## 2026-06-22 Agent Intent Split Refinement
- 已按最新规则修正 Agent 意图分流：纯位置/找不到/打开/跳转类问题直接进入项目详情页；项目介绍、痛点、服务对象、解决问题、评价类问题先回答，再给一个 `点击进入项目页` 按钮。
- 混合意图按“先回答信息，再给按钮”处理，避免用户问项目内容时被直接跳走。
- 已删除独立项目结果卡片区域；回答文本和进入按钮现在在同一个回答块里，只显示一个黑色按钮，不再显示项目标题、项目摘要或第二张结果卡。
- 已移除输入栏语音按钮，当前只保留搜索图标、输入框和发送按钮。
- 已更新 `/api/agent` prompt 和本地 fallback：模型/本地逻辑统一返回 `navigate`、`answer_with_navigation`、`answer` 等模式，并在清晰项目匹配时只保留一个目标项目。
- `cmd /c npm run build` 已通过。
- 本地 Playwright 关键用例已通过：`拍立食是干嘛的` 显示回答 + 单个进入按钮且不混入 Miro；`拍历史在哪里我找不到了` 直接进入拍立食详情页；`miro项目介绍一下` 显示回答 + 单个进入按钮；`Miro在哪里` 直接进入 Miro 详情页；`林杨的能力怎么样` 只回答能力总结且不显示项目按钮。
- 已推送 GitHub `main`，代码提交 `767b464`；准备建立版本标签 `v1.4-agent-intent-split-20260622`。
- Vercel production 部署已完成：`https://portfolio-site-krs13ffo3-yangs-projects-d2ad4c9e.vercel.app`，固定线上地址 `https://portfolio-site-three-rose.vercel.app/` 已验证为最新行为。
- 线上 Playwright 关键用例同样通过，验证内容与本地一致。
## 2026-06-22 Agent 作品集助手行为修正
- 本次只修正当前已接入 AGNES 的站内 Agent 行为，没有替换模型供应商、没有新增 OpenAI provider，也没有暴露 API key 到前端。
- Agent 定位为“林杨 / Yang 个人网站 AI 作品集助手”：优先基于当前网站项目数据、成就数字和站内知识库回答，回答风格自然、积极但克制。
- 模式已统一为 `navigate`、`answer_with_navigation`、`answer`、`clarify`、`refusal`：纯导航直接跳转；项目介绍/评价先回答再给一个 `点击进入项目页` 黑色按钮；人物/能力/统计/闲聊只回答；外部实时问题温和拒答。
- 前端提交时会把当前站内项目、成就数字和个人能力概览组织为 `knowledgeBase` 传给 `/api/agent`，本地 fallback 也使用同一份知识库，避免每个新问题都要手工补规则。
- 项目匹配已收紧：`拍立食`、`拍历史`、`Pai Li Shi`、`pailishi` 等明确别名只命中 `palifood`，不会再被候选旧分数带到 `Miro AI 演练系统`。
- 搜索框 collapse / re-expand 会清空 input、reply、results、loading 等当前会话状态；请求中 collapse 会递增 request id，旧请求返回后不会写回 UI。
- 当前输入框继续只保留搜索图标、输入框和发送按钮；不恢复语音按钮，不恢复独立项目结果卡片，不显示 CoT、置信度分数或 debug。
- 本地验证：`node --check api/agent.js`、`node --check src/lib/agentClient.js`、`npm run build` 均通过；临时意图测试覆盖了拍立食介绍/导航、Miro 介绍/导航、林杨奖项、股票实时问题。

## 2026-06-23 删除能力组合板块
- 已从首页移除“不是堆项目，而是能力组合。”能力雷达板块。
- 本次只删除该板块及其专用 `capabilityAreas` 数据，不改动 Hero、作品区、Agent、About 和 Footer。
- `npm run build` 已通过。
- 已提交并推送 GitHub：`1cc76ce`，标签 `v1.6-remove-capability-section-20260623`。
- Vercel production 部署已完成：`https://portfolio-site-o09y9m1fy-yangs-projects-d2ad4c9e.vercel.app`。
- 固定线上地址已验证可访问：`https://portfolio-site-three-rose.vercel.app/`。

## 2026-06-23 Daima 四屏满屏作品段
- 将旧数字案例滚动区替换为 Daima 风格四连 full-screen 作品屏：Miro、拍立食、李白、Offer Quest。
- 每个作品屏独占 100vw / 100svh，保留当前站点导航、语言切换和 AI 浮球；点击进入对应项目详情页。
- 作品屏使用当前项目资产做视觉入口，不复制 Daima 源站图片资产。
- 待验证：npm run build、GitHub 推送与 Vercel production 部署。
验证更新：`npm run build` 已通过，本地生产构建正常。

## 2026-06-23 Daima 四屏满屏作品段补充
- 四个作品入口已按用户要求改为满屏段落：Miro、拍立食、李白、Offer Quest，每屏占满 100vw / 100svh，不再被旧模块宽度限制。
- 保留本站自己的导航、语言切换和 AI 浮球；点击作品屏进入对应项目详情页，不直接跳外部网站。
- 详情页新增设计理念桥接区：先展示一段项目解释，再提供“立即进入网站”入口；没有真实外链时显示链接待补，不编造 URL。
- 详情页桥接区已补充移动端响应式样式，避免小屏文字和按钮挤压。
- `npm run build` 已通过。

## 2026-06-24 Daima 字体校准 + Agent 成就统计修复
- 对照 `https://wearedaima.framer.website/` 的四屏作品段实测样式，校准 Daima 段标题/分类字体：标题改为 Manrope 系、约 52px / 600 / 1.4 line-height；分类改为 Geist Mono 系、约 16px / 500。
- Daima 四屏仍保留本站导航、语言切换和 AI 浮球；四个入口继续映射到 Miro、拍立食、李白、Offer Quest 的内部详情页。
- 修复 Agent 本地 fallback 的成就知识库选择：`林杨得过多少奖` 这类问题现在优先命中“奖项荣誉 12+”，不会被“作品入口 51”抢答。
- 本地验证：`npm run build` 通过；Playwright QA 通过四屏 fullscreen、四个详情页桥接区、拍立食不混入 Miro、collapse/re-open 清空旧会话、奖项回答含 `12+`、移动端无横向溢出。
- QA 截图保存在 `tmp/daima-focused-qa/`；GitHub 与 Vercel 版本信息以本轮最终交付记录为准。
## 2026-06-26 UFEI 立式高精度柜新增项目
- 已从 `C:\Users\Yang\Desktop\作品集\UFEI\立式高精度柜` 接入 5 张源图，复制到 `public/portfolio/ufei-precision-cabinet-*.png`。
- 新增项目 id：`ufei-precision-cabinet`，英文名 `Vertical High-Precision Cabinet`，中文名 `立式高精度柜`，归类为工业产品 / product，不使用网页类黑底透视动效。
- 首图使用源图裁白边版本 `ufei-precision-cabinet-render-crop.png`，仅裁掉过多白边以适配移动端和详情页显示；保留原始 16:9 图 `ufei-precision-cabinet-render.png` 为图库第二张，不改变产品颜色、造型、材质或排版风格。
- 已加入工业设计入口、产品 showcase、Agent 别名和 `verify:detail-format` 可见项目清单；本地验证 `npm run build` 与 `npm run verify:detail-format -- http://127.0.0.1:5210/` 通过，结果为 `checked=46`、`visibleProjectCount=22`、`issueCount=0`。
- 临时年份沿用同组 UFEI 工业设备的 `2022-2023`，仍需用户最终确认；角色与详情介绍为基于图片证据的保守版本，可后续按用户简历/项目事实微调。

## 2026-06-26 详情页证据图与移动端安全构图
- 为 `cbs5502`、`tcm-systems`、`food-health-model`、`capstone-device`、`ufei-precision-cabinet` 增加移动端专用首图，避免手机端 `cover/contain` 后只露出边缘、标题被裁切或首图上方空白过多。
- 新增资源：`cbs5502-evidence-board-mobile.png`、`tcm-full-process-board-mobile.png`、`food-health-feedback-model-board-mobile.png`、`capstone-device-views-mobile.png`、`ufei-precision-cabinet-mobile.png`；并保留桌面端横向图。
- 详情页渲染新增 `detailMobileSources`，通过 `<picture>` 在 `max-width: 700px` 自动切换移动端安全图；桌面端继续使用原横图，不改变网页类项目的黑底透视交互。
- 对 `cbs5502`、`tcm-systems`、`food-health-model` 的首图改为 source-contain/full-contain，避免证据板和流程图被强裁；手机端隐藏 source-contain 首图黑色标签，避免压到图内标题。
- 本地验证通过：`npm run build`；`npm run verify:detail-format -- http://127.0.0.1:5220/` 返回 `checked=46`、`visibleProjectCount=22`、`hiddenPendingCount=1`、`issueCount=0`。重点复查了 CBS5502、TCM、Food Health、Capstone、UFEI 的桌面与移动端截图。

## 2026-06-27 拍立食详情图呈现修正
- 根据用户澄清，拍立食相关展示图不再自由生成新的视觉方向；统一按用户已确认的浅绿色成品图标准处理：浅绿色背景、黑色手机外壳、真实拍立食 UI 放入手机屏幕中，低文字密度，不使用深蓝/杂乱多文案风格。
- 保留用户提供的 `public/portfolio/palifood-handheld-fresh.png` 作为第一张成品图，不改变其色调、排版、风格或屏幕内容。
- 替换此前不被接受的 food-health / palifood 展示图，新增并引用 `palifood-mobile-flow-showcase.png`、`palifood-feedback-loop-showcase.png` 及对应移动端版本；`food-health-feedback-model-board.png` 也改为同风格手机 mockup 证据图。
- 移除拍立食详情页中直接引用 raw App 截图的 gallery 项，避免把竖屏 App 截图当成大横图铺满页面。
- 本地验证通过：`npm run build`；`npm run verify:detail-format -- http://127.0.0.1:5220/` 返回 `checked=46`、`issueCount=0`。

## 2026-06-28 拍立食参考一致性回退修正
- 用户再次确认拍立食展示图必须一比一照着已给参考图执行：手机 UI 必须放在手机屏幕内，不能把 App 截图当横向大图，也不能自行组合三手机、说明卡、箭头或新构图。
- 本轮尝试的 Image2 和本地透视贴图候选均未达到“锁定母版、只替换屏幕内容”的标准，因此未写入正式网站资产。
- 正式站已从 `palifood` 和 `food-health-model` 浏览顺序中撤掉偏离参考的 `palifood-mobile-flow-showcase.png` 与 `palifood-feedback-loop-showcase.png`，拍立食详情页暂只保留用户确认风格的 `palifood-handheld-fresh.png`。
- 移动端单独修正 `detail-media-project-palifood` 展示：容器保持 100svh，图片放大为沉浸式裁切，避免 16:9 横图在手机端变成矮条。
- 验证：`npm run verify:detail-format -- http://127.0.0.1:5220/` 返回 `checked=46`、`visibleProjectCount=22`、`issueCount=0`；`npm run build` 通过。
# 2026-07-01 拍立食详情页滚动展示段
- 已按用户要求复刻 AWSMD 参考站的关键滚动逻辑到拍立食详情页：桌面端新增 `PaiFoodScrollShowcase`，进入该段后固定中心手机框，左右两侧拍立食素材轨随滚动上移，中心手机屏幕从 Scan / Processing / Refine / Result 四个状态按滚动进度切换。
- 已确认不使用用户禁止的 `/portfolio/palifood-handheld-fresh.png` 作为新交互素材；新段落中检测结果 `oldImageInShowcase=false`。该图仍未删除，继续作为既有拍立食静态素材保留。
- 已从 `instant-food-team/Instant-Food` 仓库导出并压缩新素材到 `public/portfolio/palifood-showcase/`：8 张 app/原型界面 WebP 与 6 张食物背景 WebP；中途发现一张人物街景跑题，已替换为食物图。
- 验证已通过：`npm run build`；本地生产预览桌面端拍立食详情页新段落 20/20 图片加载，4 个中心屏状态可切换，左右轨道 transform 从 0 推进到约 -960px，控制台错误 0，横向溢出 0；390px 移动端降级为静态手机 + 横向素材条，横向溢出 0。
# 2026-07-02 拍立食真实背景候选修正
- 用户指出上一批 App 截图候选不属于当前拍立食版本。
- 已作废旧英文/GASTRONOMIA 候选，改从 `C:\Users\Yang\Desktop\拍立食\frontend\p2\` 本地 P2 版本抓取真实页面。
- 已生成新的 A-L 候选板，全部来自真实 P2 路由截图；用户已确认中心手持手机使用 C，左上 D/E、左下 G/H、右上 I/J、右下 K/L。
- 已将确认后的整屏 App 截图接入拍立食详情页滚动交互，并移除旧英文/GASTRONOMIA、零散食物图候选在该交互中的使用。
- 已根据用户反馈把中心 C 图缩进手持手机内框，避免图片越过红色/黑色机身边框。
- 验证：`npm run build` 通过；本地生产预览用 Playwright 真滚轮截图验证左右整屏 App 截图会上移，中心 C 图保持在手机边框内，横向溢出为 0。截图保存在 `tmp/palifood-overlay-fit-qa/`，等待用户确认后再推送/部署。
# 2026-07-02 Pai Li Shi AWSMD 圆角与对齐返工
- 根据用户指出的背景截图大小不一、上下左右未对齐、没有圆角的问题，重新生成左右背景墙：真实 P2 截图统一 430x940、38px 圆角、28px 间距，并合成 `palifood-left-app-wall.webp` / `palifood-right-app-wall.webp`。
- 根据用户指出的中心手持手机屏幕边缘不齐问题，收紧 `.palifood-hand-screen` 到透明屏幕洞范围内；后续已改为三张导览页滑动，不再使用中心流程视频作为当前方案。
- 验证：`npm run build` 通过；最新截图在 `tmp/palifood-rounded-wall-qa/`，并生成参考站并排对照图 `compare-reference-current.png`。
- 状态：未推送、未部署，等待用户看截图确认。
## 2026-07-02 Pai Li Shi red-box vertical bar QA
- Rechecked the user-marked vertical bars in the AWSMD-style Pai Li Shi showcase.
- Conclusion: the red-box bars are not a real app control and not a full screenshot-processing failure across all assets. They mainly came from the generated background-wall gaps visually merging with dark screenshot edges while the center hand covered part of the wall.
- Regenerated `palifood-left-app-wall.webp` and `palifood-right-app-wall.webp` as solid black RGB wall images with uniform 430x940 phone screenshots, consistent gaps, rounded clipping, and a small side inset crop in the generated wall to hide captured dark edge strips.
- Superseded by the latest correction: the current desktop layout now uses four DOM columns of real 430x940 P2 screenshots, `.palifood-background-wall` count is 0, the center slider has three onboarding screenshots, and horizontal overflow is 0.
- `npm run build` passed. Latest evidence is in `tmp/palifood-wall-seam-qa/01-entry.png`, `02-mid.png`, `03-late.png`, and `metrics.json`.
- Status: not pushed, not deployed, waiting for user visual approval.

## 2026-07-02 Pai Li Shi center onboarding slider + measured screen fit
- User rejected approximate/manual pixel nudging for the center hand-held phone. The screen layer must be measured against the phone-mask aperture instead of eyeballed.
- Replaced the old `palifood-center-flow.mp4` center animation with three real P2 onboarding screenshots: `p2-center-onboarding-1.webp`, `p2-center-onboarding-2.webp`, and `p2-center-onboarding-3.webp`.
- Center animation is now a scroll-driven horizontal slide track: A -> B -> C, matching the user's requested three onboarding pages rather than the previous multi-screen mixed recording.
- The `.palifood-hand-screen` frame is set from the transparent aperture measured in `hand-user-black-mask.png`: source aperture `x=720`, `y=35`, `w=354`, `h=731` within the `1817x866` hand image.
- Playwright verification at 1920x900 measured actual screen frame vs aperture target deltas of about `0px left`, `-0.016px top`, `-0.016px width`, `0px height`, and horizontal overflow `0`.
- Latest local evidence is in `tmp/palifood-onboarding-slider-qa/`: `01-onboarding-a.png`, `02-onboarding-b.png`, `03-onboarding-c.png`, `04-fit-overlay-red-actual-green-target.png`, `05-onboarding-slider-scroll.webm`, `06-reference-current-side-by-side.png`, and `metrics.json`.
- `npm run build` passed. Not pushed or deployed; wait for user visual approval before publishing.

## 2026-07-02 Pai Li Shi continuous app screenshot walls
- User reiterated that the side backgrounds should look like the AWSMD reference: full app-sized phone screenshots in left/right background walls, not loose individual pictures.
- Replaced the desktop background render from four `.palifood-background-column` DOM columns to two continuous wall images:
  - `public/portfolio/palifood-showcase/palifood-left-app-wall.webp`
  - `public/portfolio/palifood-showcase/palifood-right-app-wall.webp`
- Each wall is built from the confirmed real P2 full-screen app screenshots, then rendered as one left wall and one right wall to remove the scattered/断层 feeling.
- New QA at 1920x900 reports:
  - `.palifood-background-wall` count: `2`
  - `.palifood-background-column` count: `0`
  - `.palifood-background-screen` count: `0`
  - wall natural size: `888x3844`
  - center hand source: `/portfolio/palifood-showcase/hand-user-black-mask.png`
  - center aperture fit deltas: about `0.016px`
  - horizontal overflow: `0`
- Hand source proof: current visible hand pixels match the user-provided black-screen hand image with `changedVisiblePixels=0` and `maxVisibleRgbDiff=0`.
- Latest evidence is in `tmp/palifood-continuous-wall-qa/`: `01-entry.png`, `02-mid.png`, `03-late.png`, `04-reference-current-mid.png`, `05-hand-source-proof.png`, `06-continuous-wall-scroll.webm`, `metrics.json`, and `hand-source-metrics.json`.
- `npm run build` passed before QA. Not pushed or deployed; wait for user visual approval.

## 2026-07-02 Pai Li Shi measured fit and rounded wall refresh
- User rejected manual pixel nudging for the hand-held phone screen. Current center fitting now uses measured geometry, not eyeballing.
- Source of truth: `public/portfolio/palifood-showcase/hand-user-black-mask.png`, image `1817x866`, transparent aperture `x=720`, `y=35`, `w=354`, `h=731`.
- `.palifood-hand-screen-track` is centered inside that aperture, uses the real `430/940` onboarding screenshot ratio, covers by width, and crops evenly top/bottom.
- `tmp/verify-palifood-continuous-wall.mjs` now records active slide center deltas, expected cover frame, and crop amount.
- Rebuilt the continuous left/right walls from real P2 screenshots using normalized `430x940` cards, `46px` radius clipping, `28px` gaps, and solid black wall background.
- `npm run build` passed. Latest browser QA at `1920x900` reports aperture delta about `0.016px`, active slide center deltas about `0.008px`, `1.621px`, `2.966px`, wall natural size `888x3844`, rendered wall width `748px`, and `overflowX=0`.
- Latest screenshots/video: `tmp/palifood-continuous-wall-qa/01-entry.png`, `02-mid.png`, `03-late.png`, `04-reference-vs-current-mid.png`, and `06-continuous-wall-scroll.webm`.
- Not pushed or deployed. Waiting for user visual approval.

## 2026-07-02 Pai Li Shi white-background local trial
- User asked to try a white background because the eight P2 screenshots are mostly black and their rounded corners/gaps are hard to see on a black stage.
- Current local trial changes the Pai Li Shi AWSMD-style showcase to a warm white stage.
- The desktop background no longer renders the two composite wall images. It renders four live columns of full P2 phone screenshots with real CSS rounded clipping. The eight unique selected screenshots are repeated once only to maintain scroll continuity.
- Latest 1920x900 QA reports `4` background columns, `16` rendered screenshot nodes, `0` composite wall nodes, source natural size `430x940`, rendered cards `360x787`, gap `42.24px`, radius `39.36px`, and `overflowX=0`.
- `npm run build` passed. Latest trial screenshots are in `tmp/palifood-continuous-wall-qa/01-entry.png`, `02-mid.png`, and `03-late.png`.
- Not pushed or deployed. Waiting for user review.

## 2026-07-02 Pai Li Shi AWSMD 黑底与中心洞口比例重制
- 用户确认白底有对比但当前不作为方向，要求把 Pai Li Shi 详情页 AWSMD 式互动背景全部改回黑色。
- 已恢复 `.palifood-scroll-showcase` / `.palifood-showcase-stage` 黑底；背景仍使用真实 P2 App 手机截图列阵，不回退到散图或旧英文原型图。
- 已按 `hand-user-black-mask.png` 透明屏幕洞口实测比例重制三张中心导览图：原 `430x940` 上下各裁 26px 后输出为 `354x731`，对应文件为 `p2-center-fit-onboarding-1/2/3.webp`。
- 已把中心动画切换到这三张洞口比例专用图，`.palifood-hand-screen-track` 现在直接填满洞口高度，不再用 `430/940` 比例上下裁切。
- 本地验证通过：`npm run build`；Playwright 重新生成 `tmp/palifood-continuous-wall-qa/01-entry.png`、`02-mid.png`、`03-late.png`、`04-center-fit-overlay-red-aperture-green-slide.png` 和滚动视频。指标显示中心图天然尺寸 `354x731`、vertical crop `0px`、洞口误差约 `0.016px`、横向溢出 `0`。
- 尚未推送、尚未部署；等待用户看截图确认。
# 2026-07-02 Pai Li Shi pink-frame measured center correction
- User clarified that the center phone content must be aligned from the pink/red phone body frame, not from the transparent aperture alone, because the left finger occludes part of the real screen and makes aperture-based fitting look right-shifted.
- Current source geometry from `hand-user-black-mask.png` (`1817x866`): pink/front phone frame `x=700..1081`, `y=14..772`; inner content frame after the real black bezel `x=712`, `y=29`, `w=357`, `h=729`.
- Rendered QA at `1920x900` reports the center content target-vs-actual delta at about `0px`; the black bezel inside the pink frame is now about `12px / 12px / 15px / 14px`.
- Regenerated the three center onboarding fit images to `357x729`, updated `.palifood-hand-screen`, and kept `.palifood-hand-dynamic-island` on the same phone centerline.
- Regenerated the continuous background wall assets from real P2 app screenshots with `430x940` cards, `54px` rounded corners, `54px` gaps, subtle borders, and black background. Current wall natural size is `914x3922`.
- `npm run build` passed. Latest QA screenshots and measured overlay are in `tmp/palifood-continuous-wall-qa/`: `01-entry.png`, `02-mid.png`, `03-late.png`, `02-mid-measured-overlay.png`, `02-mid-center-closeup-measured.png`, `06-continuous-wall-scroll.webm`, and `metrics.json`.
- Not pushed and not deployed. Waiting for user visual approval.

# 2026-07-02 Pai Li Shi staggered continuous app walls
- Continued toward the user requirement that the AWSMD-style side background must not read as loose/single images or broken rows.
- Regenerated `palifood-left-app-wall.webp` and `palifood-right-app-wall.webp` as staggered two-column continuous walls:
  - each visible card remains a real full P2 App screenshot normalized to `430x940`
  - card radius `54px`, gap `54px`
  - second column is vertically offset by half a card period (`497px`) so horizontal row gaps no longer line up across the whole wall
  - current wall natural size: `914x4970`
- Reduced the dark overlay and brightened/saturated the background wall display so the App screenshots remain readable on black, closer to the AWSMD reference.
- Verification passed:
  - `npm run build`
  - Playwright screenshot QA at `1920x900`
  - DOM/metrics: `.palifood-background-wall=2`, `.palifood-background-column=0`, `.palifood-background-screen=0`, `overflowX=0`, center screen target delta about `0px`.
- Latest comparison evidence: `tmp/palifood-continuous-wall-qa/10-reference-vs-current-brighter-staggered-wall.png`.
- Not pushed and not deployed. Waiting for user visual approval.

# 2026-07-02 Pai Li Shi measured reference-like wall gap
- Follow-up comparison showed the previous staggered wall still had overly large black seams; the wall rendered about `45px` gaps, which read as breaks.
- Updated the wall rendering to match the reference more closely:
  - CSS wall gap token restored to `clamp(28px, 1.7vw, 36px)`
  - regenerated wall assets with natural gap `32px`, radius `42px`
  - rendered QA at `1920x900` gives wall width about `752.6px`, individual app-card width about `363px`, and rendered gap about `27px`
  - wall assets are now `892x4860`
- Follow-up display tuning kept the same wall assets but raised the rendered wall filter to `brightness(1.12) contrast(1.08) saturate(1.1)` and reduced the showcase dark overlay so the app screenshots stay readable on black and the seams do not read as broken rows.
- Verification passed:
  - `npm run build`
  - Playwright QA at `1920x900`
  - metrics: `.palifood-background-wall=2`, old single-column/screen nodes `0`, `overflowX=0`, center screen delta about `0px`.
- Latest evidence: `tmp/palifood-continuous-wall-qa/11-reference-vs-current-measured-gap-wall.png` and `02-mid.png`.
- Not pushed and not deployed. Waiting for user visual approval.
## 2026-07-03 Pai Li Shi 中心手机无裁切与粉红边框基线
- 已按用户最新截图反馈修正 Pai Li Shi / AWSMD 式滚动展示段：进入该展示段时站点顶部导航完全隐藏，不再压住中心手机顶部的登录按钮。
- 已停止使用从 430x940 旧截图硬裁出来的中心图，改为从本地 P2 导览页按目标内屏比例重新渲染三张无裁切导览图；正式资源 `p2-center-fit-onboarding-1/2/3.webp` 现在为 2x 清晰度 `708x1462`，对应 CSS 内屏比例 `354x731`。
- 中心手机屏幕层和 PNG 透明洞口已改为依据用户强调的粉红/红色手机外框重新居中：当前基线为 `hand-user-black-mask.png` 源图 `1817x866` 内的 `x=714,y=28,w=354,h=731`。
- Playwright QA 于 1920x900 重新通过：`.palifood-background-wall=2`，旧散列背景节点为 0，中心 slide 与 screen 的 left/top/width/height/center 偏差均为 0，`overflowX=0`。
- 最新截图：`tmp/palifood-continuous-wall-qa/01-entry.png`、`02-mid.png`、`03-late.png`、`16-reference-scroll-vs-current-entry.png`；本轮仍未推送、未部署，等待用户看图确认。

## 2026-07-03 Pai Li Shi result-background recapture
- User flagged the right-side `Result / 生成结果` background card as looking cropped or enlarged compared with the other seven app screenshots.
- Confirmed the rendered layout was not scaling that card differently: the problem was the source screenshot style itself.
- Re-captured the local P2 runtime `艺术的诞生` result page at a true mobile `430x940` frame and replaced `public/portfolio/palifood-showcase/p2-right-top-result.webp` with that normalized full-page capture.
- The card still keeps the same required background-column geometry as the other seven screenshots: natural `430x940`, rendered `360px` wide at the `1920x900` QA viewport, `24px` column gap, shared rounded clipping.
- Verification passed after replacement: `node tmp\verify-palifood-continuous-wall.mjs` and `npm run build`.
- Latest evidence: `tmp/palifood-continuous-wall-qa/01-entry.png` and `tmp/palifood-continuous-wall-qa/32-result-recapture-before-after.png`.
- Status: local only; do not push or deploy until the user approves the latest screenshots.

## 2026-07-03 Pai Li Shi edge-fill and smoothness pass
- User accepted the overall direction but flagged three issues: scroll felt not smooth enough, the lower-left second app screenshot looked not fully filled, and the far left/right page edges still showed gaps.
- Kept the existing four-column DOM implementation and made a minimal local pass:
  - Reduced moving-background cost by removing the column filter and heavy card shadows.
  - Changed Pai Li Shi `ScrollTrigger` scrub from `0.75` to `0.42` for a more responsive scroll feel.
  - Squared only the viewport-facing corners on the leftmost/rightmost columns so the side edges do not expose black rounded-corner holes; interior rounded corners remain.
  - Lightly edge-filled `p2-left-bottom-generation.webp` by trimming/resizing 10px on each side, preserving visible controls/text/CTA.
- Verification passed:
  - `node tmp\verify-palifood-continuous-wall.mjs`
  - `npm run build`
- Latest evidence for user approval:
  - `tmp/palifood-continuous-wall-qa/01-entry.png`
  - `tmp/palifood-continuous-wall-qa/02-mid.png`
  - `tmp/palifood-continuous-wall-qa/03-late.png`
  - `tmp/palifood-continuous-wall-qa/06-continuous-wall-scroll.webm`
  - `tmp/palifood-continuous-wall-qa/37-generation-edge-fill-before-after.png`
- Status: local only; not pushed and not deployed. Wait for user visual approval.
# 2026-07-03 Pai Li Shi AWSMD motion direction correction

- User asked to compare the interaction against AWSMD frame-by-frame: side app screenshots move upward, while the hand/phone should move downward and reach the lower end position.
- Corrected the Pai Li Shi showcase hand motion from slight upward drift to downward scroll-linked motion.
- Kept the measured phone aperture, horizontal center alignment, four-column app screenshot wall, rounded corners, and equal gaps unchanged.
- Verification passed: `node tmp\verify-palifood-continuous-wall.mjs`; `npm run build`.
- Latest evidence: `tmp/palifood-continuous-wall-qa/01-entry.png`, `02-mid.png`, `03-late.png`, `06-continuous-wall-scroll.webm`.
- Status: local only; not pushed or deployed. Waiting for user visual approval.
# 2026-07-04 详情页底部说明模块移除

- 用户要求每一个详情页最下面的“标题说明 + 四张编号卡片”模块彻底去掉，以后不要这个模块。
- 已在统一详情页组件 `ProjectDetail` 中移除 `case-study-section` 渲染入口；这是全站详情页共同入口，所以会影响所有详情页。
- 保留详情页图片/视频内容、外链桥接和底部作品墙，不改项目真实数据。
- 验证已通过：`npm run build`；本地浏览器 QA 显示 `caseSection=0`、`caseCards=0`，Cup’s Cup 旧卡片文案不再出现。
- 最新截图：`tmp/detail-bottom-module-removal-v1/cup-cup-boundary-after-removal.png` 与 `tmp/detail-bottom-module-removal-v1/cup-cup-bottom-after-removal.png`。
- 用户已确认截图并批准推送部署。
- 重要范围：这不是 Cup’s Cup 单项目删除，而是共享详情页模板删除；以后新增并使用 `ProjectDetail` 的项目也不应再出现这块模块。
- GitHub 已推送 commit `b9bd5c6`。
- Vercel production 已部署：`dpl_GBif3EoDZ66sC7ycQSghvk4qXpTe`，已别名到 `https://portfolio-site-three-rose.vercel.app/`。
- 线上 QA 已通过：首页 `200 OK`；线上 Cup’s Cup 详情页 `caseSection=0`、`caseCards=0`，旧卡片文案不存在。
- 状态：已完成并部署。
# 2026-07-04 Product Language 转盘滚轮丝滑度
- 用户反馈底部 Product Language 转盘的鼠标滚轮响应仍不够快、不够丝滑，希望滚一下能带动更多旋转。
- 本轮只做本地交互微调，不改转盘布局、图片、文案、项目数据或详情页。
- 已在 `src/main.jsx` 中保留原有“可见图片及附近小范围才接管滚轮”的规则；空白区域继续正常页面滚动。
- 已把滚轮输入改为累加目标位移，并提高桌面端换算速度：`0.01` -> `0.018`、单次 clamp `300` -> `520`，动画曲线改为 `power3.out`；移动端使用较轻的 `0.014` / `380`。
- 验证已通过：`npm run build`；本地浏览器 QA 录屏显示图片上滚轮时 active 从 `Opera` 切到 `Xiaomi`，页面 `scrollY` 不变；空白处滚轮页面继续下滑 `647px`。
- 最新确认素材：`tmp/product-orbit-wheel-smoothness-v1/orbit-wheel-after-v1.png` 与 `tmp/product-orbit-wheel-smoothness-v1/orbit-wheel-smoothness-v1.webm`。
- 用户已确认预览，并批准 push / deploy。
- GitHub push 已完成：commit `e2626e6`。
- Vercel production deployment 已完成：`dpl_HjAaBjXamBhiiymJMKjwRvFXkZ6Z`，已别名到 `https://portfolio-site-three-rose.vercel.app/`。
- 线上 QA 已通过：图片上滚轮 active 从 `Opera` 切到 `Xiaomi` 且页面不下滑；空白处滚轮页面继续下滑 `647px`；页面错误 `0`。
- 状态：已完成并部署。
# 2026-07-05 About 介绍区与数字卡片黑底衔接
- 用户指出 About 头像介绍区与下方数据卡片之间出现两条明显横向接缝，要求黑色到黑色的过渡更自然。
- 本轮只做 `src/styles.css` 的最小视觉修正：加长 About 介绍区底部黑色收尾渐变，把数据卡片区顶部光晕下移并减弱，并让数据区向上重叠 `1px` 避免边界抗锯齿线。
- 验证已通过：`npm run build` 成功；本地 Playwright 截图已生成 `tmp/about-transition-seam-v1/about-transition-fixed.png`。
- 状态：本地修正完成，等待用户看截图确认；未 push，未 Vercel deploy。

# 2026-07-06 Momenta 软件详情页首版
- 用户确认 Momenta 软件项目使用 `c4790bd73653d55cccbd6efcc78551d0-copy.mp4` 这支介绍视频，并要求它作为详情页第一段媒体；下方再用 21:9 效果图和图间解释文字讲清设计过程。
- 已将首页数字项目入口中原来的 Li Bai 面板替换为 Momenta 软件项目入口；`momenta-touch` 硬件详情页不动。
- 已为 `momenta` 接入 H.264 兼容版视频 `public/portfolio/momenta-software-intro-h264.mp4`、六张 21:9 WebP 图和 `mediaNarrative` 图间说明文字；原 HEVC 视频只作为素材来源保留在临时审计目录，不放进 public。
- 已在 `ProjectDetail` 增加可选 `mediaNarrative` 渲染和 `detailMediaLabel`，Momenta 标签显示为 `App prototype` / `App 原型`。
- 验证已通过：`npm run build` 成功；本地 Playwright 预览截图/录屏已生成在 `tmp/momenta-software-detail-v3/`。
- 状态：本地实现完成，已把截图和录屏发给用户确认；未 push，未 Vercel deploy。
# 2026-07-06 Momenta feature animation state correction
- User clarified that the three flagged feature images (`keynote_img_141`, `keynote_img_147`, `keynote_img_149`) should be understood as linked Keynote animation/build states, not standalone final static screenshots.
- Re-audited the adjacent Keynote media range and short videos. The short exported clips (`keynote_video_057`, `keynote_video_066`, `keynote_video_190`, `photo-5`, `photo-6`, `light`) do not contain the Memories / Emotion Beyond Data / Light grey feature-slide final state.
- Similar-image search found no higher-resolution exact versions of the three composites. Better candidates exist as separated build layers: phone-only states (`keynote_img_161`, `keynote_img_171`), title layers (`keynote_img_174`, `keynote_img_175`), and higher-resolution phone sources (`keynote-08`, `keynote-10`, `keynote-17`).
- Created corrected source package `tmp/momenta-image2-source-package-v3-animation-state-fix/`: the three overlap/intermediate composites are isolated under `do-not-use-overlap-intermediate-frames/`, while cleaner layer/balanced candidates are under `animation-layer-and-balanced-candidates/`.
- Status: source sorting only. Do not use the three flagged composites as final Image2 mothers unless the user explicitly asks to keep that exact composition.
# 2026-07-06 Momenta 软件详情页最终预览 v10
- 已使用用户最终提供的 `C:\Users\Yang\Desktop\作品集\旋转圆盘\momenta\软件` 目录作为当前唯一视觉来源。
- 站内已接入 23 张 `momenta-software-01.webp` 至 `momenta-software-23.webp`，首段保留确认过的 `momenta-software-intro-h264.mp4`。
- 页面结构为：介绍视频第一位，静态 21:9 图片按用户/PPT 顺序展示，图片之间穿插短说明文字，11-21 帧组成滚动触发逐帧动画；逐帧区不是视频播放器，且无可见视频控件。
- 本轮额外修正详情页移动端浮动 Agent / Email 按钮尺寸与位置，减少遮挡说明文字的风险。
- 验证通过：`npm run build`；Playwright 预览确认图片数 `23`、普通视频数 `1`、逐帧区视频数 `0`、说明文字 `6` 段、横向溢出 `0`、浏览器错误 `0`。
- 最新确认素材在 `tmp/momenta-software-final-v10/`：`01-hero-video-start.png`、`02-first-21x9-static.png`、`03-first-explanation-note.png`、`04-trust-explanation-note.png`、`05-sequence-start.png`、`06-sequence-mid.png`、`07-sequence-end.png`、`09-chinese-first-explanation-note.png`、`10-mobile-first-explanation-note.png`、`11-mobile-trust-explanation-note.png`、`momenta-software-scroll-preview.webm`、`metrics.json`。
- 状态：本地预览已准备给用户确认；未 push，未 Vercel deploy。

# 2026-07-06 Momenta opening interface animation correction
- User clarified that several Momenta 21:9 images are not independent static pages. Some are states of the same PPT/interface animation and must be grouped into scroll-driven interactions.
- Current corrected grouping: `momenta-software-03.webp` -> `momenta-software-02.webp` is one opening app-system reveal, implemented as a scroll-driven radial/center wave transition, not two separate static images.
- `momenta-software-11.webp` -> `momenta-software-21.webp` remains one separate scroll-driven frame sequence for the capture/generation flow.
- Other final images currently remain static unless the user identifies another source animation group.
- Verification passed after correction: `npm run build`; Playwright captured active animation states in `tmp/momenta-wave-sequence-v15/`, with `radialWaveCount=1`, `crossfadeSequenceCount=1`, `normalVideos=1`, `sequenceVideos=0`, and `overflowX=0`.
- Status: local preview only. Show `tmp/momenta-wave-sequence-v15/` screenshot/video evidence to the user; do not push/deploy until explicit approval.
# 2026-07-07 Momenta software scroll-animation correction
- User rejected the previous Momenta software detail interaction because `momenta-software-03.webp` -> `momenta-software-02.webp` was not behaving as the first grey-to-color animation, and the photo capture sequence was split into many images instead of one continuous interaction.
- Current local fix keeps the approved green cover unchanged: `public/portfolio/momenta-green-cover.png` matches the user's source hash from `C:\Users\Yang\Desktop\作品集\新建文件夹\1600ca18-ab4e-4f73-a942-19588b1193df.png`.
- `03 -> 02` is now one scroll-driven `radialWave` frame sequence with two aligned 1916x821 frames.
- User provided `C:\Users\Yang\Desktop\作品集\旋转圆盘\momenta\软件\7月7日.mp4`; it was converted into one no-controls scroll-driven frame sequence: 126 WebP frames at 1918x822 under `public/portfolio/momenta-software/scroll/photo-flow-video/`.
- Old wrong `photo-0` through `photo-6` frame folders were removed from `public/portfolio/momenta-software/scroll/` and the page no longer maps those folders into separate visual blocks.
- Added a separating explanatory note between `momenta-software-23.webp` and final `momenta-software-05.webp`, so the two white-background closing visuals are not stacked directly together.
- Verification passed locally: `npm run build`; production-preview Playwright QA reports sequences `[radial-wave:2, frame-snap:126, frame-snap:18]`, approved green cover present, tail order `22 -> 23 -> NOTE -> 05`, no horizontal overflow, and zero failed requests.
- Status: ready to commit, push, and deploy per user instruction.

# 2026-07-10 便携式业务手提箱替换工业压缩机
- 用户要求把三卡旋转展示中的工业压缩机项目替换成 `C:\Users\Yang\Desktop\作品集\旋转圆盘\便携式业务手提箱`。
- 当前本地将现有 `smart-waste` 项目改为 `Portable Business Case / 便携式业务手提箱`，没有新增重复项目，也没有改动 Miro 和手表项目。
- 第一张素材作为旋转展示封面，使用满幅 `cover` 呈现，不增加四边留白或额外边框。
- 详情页按 `1.png` 到 `6.png` 的顺序接入六张素材，统一保持约 21:9 的宽幅展示。
- 桌面端与移动端截图已生成在 `tmp/portable-case-qa/`；`npm run build` 与 `git diff --check` 均通过。
- 用户已确认并授权发布。
- GitHub 已推送 commit `b764fc8 feat: add portable business case showcase` 到 `main`。
- Vercel production 已部署并别名到 `https://portfolio-site-three-rose.vercel.app/`；部署检查页为 `86HWD4ZsSYRQj6XijELmBdfzGend`。
- 状态：已完成并部署。

## 2026-07-13 Portable Business Case 详情头部修正
- 已仅为 `smart-waste` / Portable Business Case 隐藏首张媒体的默认 `Product evidence` 标签。
- 已修正共用 `.detail-hero` 桌面网格：左栏改为占满剩余宽度，右侧信息栏保持原宽度，页面左右外边距对称。
- `npm run build` 与 `git diff --check` 通过。
- Playwright QA：桌面左右边距均为 `76px`，移动端均为 `22px`，差值均为 `0px`；标签不存在、横向溢出为 `0`、浏览器错误为 `0`。
- 截图位于 `tmp/portable-detail-header-v1/desktop-top.png` 和 `mobile-top.png`。
- 用户已确认并要求推送 GitHub；状态：随本次修复提交推送 `main`，不额外手动部署。

## 第一阶段 · 本地核验完成，基线 67c709b
- 公开项目随作品菜单生成，项目名称由记录读取，旧路由和补充词统一维护在 src/lib/projectDictionary.js。UFEI 旧地址原始归属见 864038a。
- 37 个项目和 19 个代表作入口、4 个重定向、5 支影片已通过构建检查。新增项目或别名时执行 npm run verify:projects，npm run build 也会先检查。
- 水疗辅具改为渐进式 MP4。保留原音视频流。电脑和触屏模拟核验记录在作品集工作区的「影片封面预览/第一阶段核验」。AI 接口使用本地模拟。本地检查通过后已获发布授权。
