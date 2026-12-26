# MinervaNeue + MobileFrontend 样式夹具

`minerva.css` 是 prts.wiki 现网 MinervaNeue 皮肤经 ResourceLoader 输出的样式，`mobile-init.css` 是 `m.prts.wiki` 加载的 MobileFrontend `mobile.init.styles`（含四档段落字号偏好规则），`site.css` 是同站的 `site.styles`（MediaWiki:Common.css / Minerva.css），2026-12-26 抓取（MediaWiki 1.43.9）：

    https://prts.wiki/load.php?lang=zh-cn&modules=skins.minerva.amc.styles%7Cskins.minerva.base.styles%7Cskins.minerva.codex.styles%7Cskins.minerva.content.styles.images&only=styles&skin=minerva
    https://m.prts.wiki/load.php?lang=zh-cn&modules=mobile.init.styles&only=styles&skin=minerva
    https://prts.wiki/load.php?lang=zh-cn&modules=site.styles&only=styles&skin=minerva

**仅作跨宿主回归测试的夹具**（`preview/gallery.html?host=minerva`、`pnpm e2e --project=hosts`），不属于 PRTS Design；入库只为让测试不出网，不随文档站发布（`scripts/build-site.sh` 组装站点时删掉）。

许可：MinervaNeue 皮肤、MobileFrontend 扩展与 MediaWiki 核心样式为 GPL-2.0-or-later（https://www.mediawiki.org/wiki/Skin:Minerva_Neue），站点自定义样式版权归 prts.wiki 的编者。
