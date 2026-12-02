# 问题总表 · problems.md

> 一条问题一个编号。**状态行紧挨日志行**；状态由日志重放而来，两边不一致时以日志为准。
> 归类粒度：词汇/搭配/词组/拼写 按【具体词组】；语法/结构 按【规则】。
> **连对 2 → 毕业**（她 2026-08-20 定，统一口径；⛔ 头部原来写的"连对 3"是 08-20 之前的旧线，
> 　2026-09-04 更正）：**只把状态行改成「🎓 已毕业 日期」，条目和全部日志行留在原地**，复习不再召回；
> 毕业后再犯 → 在原地把状态行改回未毕业、连对清零，日志接着往下记。
> **本表只装未毕业的**：🎓 条目在 `graduated.md`。
> 　搬迁 ＝ **每天收尾跑 `python3 speaking-band7/lab/lab.py migrate`**（2026-09-04 起，SKILL §3.3 §11）；
> 　教练只在条目原地改状态行，⛔ 不手工搬。脚本把两个文件当**一个档案**读 ⇒ 搬没搬不影响任何一个数。
> 　⚠️ 墓碑/迁出条目（（已并入…）／⛔ 作废）**留在本表**，`migrate` 一律不动它们。
> **数条目一律 `lab.py stats` / `lab.py count`，⛔ 禁 grep**（SKILL §0.1.5）——
> 　grep 会把墓碑也数进去：2026-09-04 实测 🎓 报 291（真值 290）、未毕业报 29（真值 13）。
> 迁移自 `coach/fluency_lab.md` 的 B 表（2026-08-18，手工逐条）。历史日志重放自 9 行 📊（08-09→08-17）。
> ⚠️ 2026-08-09 之前的记录不在事件流里，标「旧账」的条目连击可能偏低。

---

### 7 · 比较级三条（短词 -er／长词 more／much·far·a lot 后必须比较级）
类型 语法 ｜ 旧号 B19
状态 连对0 连错1 上次2026-08-19 未毕业 ｜ **回潮（当天毕业当天回潮）** ｜ **形态类·不召回** ｜ ⚪ **只记录·不出题**（她 2026-08-27 定）｜ 题型 整句
　　★ 她 2026-08-27 的原话："**标记下就行了，不出题，只记录**" ——
　　　⇒ ① 历史 ❌ **不回扫、不撤销**（连错/累错/顽固标记全部保持原样）
　　　　 ② 本条**永不出题**（不进任何复习组，含付息日 a/b 段）
　　　　 ③ 以后在任何地方掉了 ⇒ **只追加一行 ⚪ 记录**，不判档位、不动状态行

**问题是什么**
比较级三条规则，同一个考点：
· 短词 ＋ **-er**（noisi**er** · cheap**er**）
· 长词 ＋ **more**（**more** fragile · **more** convenient · **more** willing）
· **much／far／a lot** 后面必须跟比较级（much noisi**er** ｜ much **more** fragile；⛔ much convenient）
判据一句话：中文里出现"更／比较／多了／少了"这一层程度 ⇒ 英文必须有 -er 或 more，丢了就只剩原级。
★ 本条是**形态类**（她 2026-08-27 定）：不是不会，是产出时检查没跑 ⇒ 在哪儿掉都只记 ⚪。

**怎么发现的**
旧 B 表迁移（B19，2026-08-18），原始触发句未存；最早记录 2026-08-17 ✅ 首次进流。
2026-08-19 同日第 9 组她写 `much convenient`——much 后面没跟比较级 ⇒ 撤销当天的毕业、连对清零重新入池。
2026-08-19 她定："**比较级那个不用复习了，会，只是会漏，以后重点看就行，和单复数一样**"；
2026-08-27 她再定："**标记下就行了，不出题，只记录**" ⇒ 转形态类、永不出题。

**我错在哪**
她的：much convenient（2026-08-19 第 9 组）　　正确：much **more** convenient
检查触发：写完一个形容词，回头问"它前面有没有 much／far／a lot／than"——
　有就必须是比较级；**长词（convenient／important／expensive）看有没有 more**

**题面**
不出中译英题（题型 产出验 ＋ 形态类·只记录）；挂自由产出抓：形容词前有 much／far／a lot／than 却没变比较级、长词漏 more。
★ 原题面（留档，⛔ 不再发题）："吵多了" ／ "脆弱得多"（两个都译；程度那一层不许省）

- 2026-08-17 ✅ 首次进流
- 2026-08-19 📝 她定：**"比较级那个不用复习了，会，只是会漏，以后重点看就行，和单复数一样"**
  ⇒ 本条转形态类：不进中译英复习组，只在自由产出里判
- 2026-08-19 ✅ `much noisier than it was ten years ago` ＋ `much more fragile`（三条规则全中）→ 当时判毕业
- 2026-08-19 ❌ 同日第 9 组 · `much convenient`——much 后面没跟比较级
  ⇒ 两次都是 cold，按"以最后一次为准" ⇒ **撤销毕业，连对清零重新入池**
- 2026-08-31 📝 付息日 a 段第 2 组 · 她 08-31 临时指令把全部未毕业条目拉出来重测（形态类不推进连对，§3.4②）
  `it's much noisier that it was ten years ago.` ／ `much more fragile`
  考点三条全中：短词 → noisi**er** ｜ 长词 → **more** fragile ｜ much ＋ 比较级。
  ★ `that` → `than` 判**手滑不计错**：本条 08-19 日志里她写对过 `much noisier **than** it was ten years ago`
    ⇒ 不是不知道这个词；且 than 不在本条考点内。
  ⇒ 状态行一个字不动
- 2026-09-10 ⚪ 在池第 1 组 · #261 成员 ① `people are willing to take action`
  中文"更愿意干"的"更"是一整层比较，英文丢了 more 就只剩"愿意"⇒ **more willing**。
  ★ 形态类（本条状态行带 ⚪ 只记录·不出题）⇒ 只记 ⚪，⛔ 不判档位
  检查触发：中文里出现"更／比较／多了／少了"，回头看英文有没有 -er 或 more
- 2026-09-11 ⚪ 付息日 d 段重答 R10 · `a more customized plan` —— 比较级悬空（比谁更定制？），形态类只记号；同篇 pretty much everything 这类程度表达用得准 ⇒ 会，检查没跑
- 2026-09-13 ⚪ 学习日 在池第 3 组 [3]（#335 题）· `If risk is lower, people are willing to take action.`——"更愿意"的"更"丢了；同句 `lower` 比较级做对 ⇒ 形态类只记号
  ★ 09-18 补记：09-13 当天只在 diff-2 给了 ⚠️、漏记本行（§3.4② 在哪儿掉都记 ⚪）
- 2026-09-15 📝 产出验机制取消 ⇒ 题型格回默认「整句」；形态类标记与状态行其余各格一律不动，仍⛔不进召回队列（行为零变化）
- 2026-09-18 ⚪ 学习日 在池第 1 组 [9]（#335 题）· `people are willing to take action`——"更愿意"的"更"丢了；同句 `lower` 比较级做对 ⇒ 形态类只记号
  检查触发：中文里有"更"，回头看英文里有没有 -er／more
- 备注 分诊：**短词加 -er 她已自动化（noisier／cheaper 都对），长词要加 more 的那一半没装上**
  ⇒ 重新入池后只测长形容词（convenient／important／difficult／expensive）

### 10 · 主谓一致
类型 语法 ｜ 旧号 B27
状态 连对0 连错2 上次2026-08-20 未毕业 ｜ **累错 7** ｜ **形态类·不召回** ｜ **顽固** ｜ ⚪ **只记录·不出题**（她 2026-08-27 定）｜ 题型 整句
　　★ 她 2026-08-27 的原话："**标记下就行了，不出题，只记录**"（教练问的正是本条那次
　　　`it help me clear my head` 的 ❌ 要不要按 §3.4⑤b 撤销）⇒ **不撤销、不回扫**：
　　　累错 7 和"顽固"标记**原样保留**，它们只当历史读，不再驱动任何出题

**问题是什么**
**主谓一致**：谓语跟着主语的数走 —— 第三人称单数主语 ⇒ 动词加 **-s**。
同一格里的邻居（别串，都是"看着不像单数、其实是单数"的考位）：
· everyone ／ no matter what 里的 what ⇒ 单数（everyone … **is** ｜ no matter what **happens**）
· whether 从句当主语 ⇒ 单数（whether you have help or not **makes** a huge difference）
· attraction：主语后面紧挨着一个复数名词，把动词拽跑（financial support from governments **plays**）
判据一句话：把主语和动词之间的插入语盖住，只看主语的数和动词对不对得上。
★ 本条是**形态类**（她 2026-08-27 定）：低压中译英里对、高压自由产出里掉 ⇒ 缺口在**检查动作**，不在知识
　⇒ 在哪儿掉都只记 ⚪，历史里的累错 7 与"顽固"只当历史读。

**怎么发现的**
旧 B 表迁移（B27，2026-08-18），原始触发原话未存；最早记录 2026-08-11 ❌ 一天内三次
（`the two hours MAKES` ／ `my mom HELP` ／ `he WALK`）。
之后在自由产出里反复掉：2026-08-19 新题 bank:489 `if everyone run red lights`；
2026-08-21 新题 bank:434 `it **help** me clear my head`；
2026-08-31 付息日 d 段重答 R9 `So financial support from governments **play** a crucial role …`。
2026-08-27 她定："**标记下就行了，不出题，只记录**" ⇒ 转形态类、⛔ 不再出题。

**我错在哪**
她的：`it help me clear my head`　　正确：`it **helps** me clear my head`
检查触发：每写完一个谓语，回头看主语是不是第三人称单数（08-19 她定，同比较级）
· 主语和动词中间隔了一长串插入语 ⇒ 把插入语盖住再看（09-10 新增）
· and 后面还有一个动词 ⇒ 看它跟不跟前面那个同主语；同主语就必须同形（keeps … and stay**s**，08-27 新增）
· 带 what／who／whatever 的从句 ⇒ 只看一眼那个从句里的动词有没有跟主语的数对上（09-10 新增）

**题面**
不出中译英题（题型 产出验 ＋ 形态类·只记录）；挂自由产出抓：第三人称单数主语的谓语漏 -s
（含 everyone／whether 从句／no matter what 从句当主语，以及被紧邻复数名词拽跑的 attraction）。
★ 原题面（留档，⛔ 不再发题）："他每天七点起床，从来不迟到。"（一句里两个动词都要加 s）

- 2026-08-11 ❌ 一天内三次（the two hours MAKES／my mom HELP／he WALK）
- 2026-08-12 ❌
- 2026-08-13 ❌
- 2026-08-15 ❌ 自由产出 `the words was`
- 2026-08-16 ❌
- 2026-08-17 ✅
- 2026-08-19 ❌ **自由产出**（新题 bank:489）· `if everyone run red lights`——everyone 是单数（runs），
  且主句用了 could be ⇒ 这里还该虚拟（ran）。一句里主谓一致和时态平面一起塌
  ★ **这是"形态类只在自由产出里判"改规则后第一次抓到，正是 §3.4 设计的用法**
- 2026-08-20 ❌ 复习#34 句里 · `the teacher get the students to work in groups`——第三人称单数漏 -s
  ｜同日 #258 那句 `he feels like it` 的 -s 是带上的 ⇒ 仍是"检查跑不跑得起来"的问题，不是不会
- 2026-08-21 ⚪⚪❌ **同一天三次，三次档位不同 —— 这条正好把新规则跑通了**：
　⚪ 复习#59 句里 `what did you **ate** yesterday`（这处其实归 #147，不归本条）
　⚪ 复习#264 句里 `rewards **makes** children feel…`——中译英复习 ⇒ 按她 08-21 定的规则
　　 **只做记号，不记档位、不动状态行**
　❌ **自由产出**（新题 bank:434）· `it's a perfect little escape - it **help** me clear my head`
　　 —— 主语 it 是第三人称单数（helps）⇒ **这一次照常记 ❌**，连错 1→2，累错 7
　★ 三次放在一起看正是 §3.4 的设计：**中译英里她一半对一半错，信息量低；自由产出里才是真掉的地方**
- 2026-08-27 ⚪ **只做记号** · 付息日 a 段 · 复习 #305 句里 ·
  `he always **keeps** his cool and **stay** patient.` → and **stays** patient
  ⇒ **一句之内一对一错**（前半 keeps 加对了、后半 stay 掉了）—— 正是本条"检索失败不是不会"的定义。
    按 §3.4⑤ **只做记号：不记 ❌、状态行不动**
  ★ 检查触发（新增一条，本条专用）：**and 后面还有一个动词时，回头看它跟不跟前面那个同主语**——
    同主语就必须同形（keeps … and stays）
- 2026-08-27 ⚪ **正面观察行（不改状态）** · 付息日 b 段 #280 句里 ·
  `**whether you have help or not** makes a huge difference.`
  ——**whether 从句当主语 ⇒ 谓语用单数 makes**，这是本条里偏难的一档，她一次到位
  ⇒ 与同日 #305 句里那次 ⚪（stay 漏 -s）**同一天一对一错**，再次印证本条 ＝ 检索失败不是不会
- 2026-08-28 ⚪ **正面观察行（不改状态）** · 复习第2组 #280 句里 ·
  `Whether you have help or not **makes** a huge different.`
  ——whether 从句当主语 ⇒ 谓语用单数 makes，**与 08-27 同一档、连续第二次做对**
  （同句 different／difference 那处判的是 #280 ＋ #156，与本条无关）
- 2026-08-29 ⚪ 新题 P2 · **正面记号**（形态类只记号，不动状态行）·
  `which **traps** the sand` ／ `the river **holds** special significance` ／ `it **is** the primary source`
  ——三单 -s 三处全对，一处没漏
- 2026-08-30 ⚪ 新题 P3 · **正面记号**（形态类只记号，不动状态行）·
  `smartphones **are** connected` ／ `People **can**` ／ `everyone … **is** glued` ／
  `they also **take** up` ——四处全对，一处没漏。
  ★ 尤其 **everyone 当单数配 is** —— 这一格是主谓一致里最容易掉的，一次到位。
  ★ 同日第 2 组 [6] 里也对了一次（`whether … makes`），见 #280 行。
- 2026-08-31 📝 付息日 a 段第 2 组 · 她 08-31 临时指令重测（形态类不推进连对）
  `he gets up at 7 every day and never runs late.`
  考点命中：一句里两个动词 get**s** ／ run**s** **都**加了 s ——
  本条（累错 7 · 顽固）在"两个动词同句"这个考位上第一次两处同时中。
  ⇒ 状态行一个字不动
- 2026-08-31 ⚪ 付息日 d 段 · 重答 R9 · **形态类只记 ⚪**（§3.4②：不记 ❌／不动状态行／不计入本篇真错数）
  `So financial support from governments **play** a crucial role …`
  真主语 ＝ financial support（单数），被紧挨着的 governments（复数）拽跑 ＝ 典型 attraction。
  ★ §3.4 执行自查已跑：**同一篇**里 `Start-ups **are**`／`it's`／`people **are**`／`they **take**`
    四处主谓一致全对 ⇒ 不是不会。
  ★★ **本日含金量最高的一条证据**：同一天 a 段第 2 组她把本条的两个动词 -s 同时做对
    （`he **gets** up at 7 every day and never **runs** late.`），**30 分钟后在自由产出里掉了**。
    ⇒ §3.4 判据的教科书级实证：低压答得出 ＋ 产出时掉 ⇒ 缺口在**检查动作**，不在知识。
    ⛔ 不因此把它放回复习池（放回去她只会在组里再做对一次）。
  ⇒ 状态行一个字不动
- 2026-09-01 ⚪ 复习第1组 [8] 句里 · 顺带产出 · 形态类只记录（§3.4②）
  `**Financial support** for governments **is** vital to economic growth.`
  主谓一致做对：真主语 financial support（单数）＋ is。
  ★ 与 08-31 R9 的 `financial support from governments **play** a crucial role` 是
    **同一个主语、同一个位置**：后面紧挨着 governments（复数）。昨天被 attraction 拽跑，今天没有。
  ★ 与 08-31 上午 a 段第 2 组 `he **gets** up at 7 and never **runs** late` ✅ 合起来看，
    形态类的形状是"**低压对、高压掉**"，不是"有时会有时不会"⇒ §3.4 判据继续成立。
  ★ 按 §3.4②：⚪，不记 ✅／❌、不判档位、不动状态行、不进复习池、不计入真错数。
- 2026-09-07 ⚪ 留痕 · 09-05 复核时才看见 · `These letters on the cake **is** written in sweets and biscuits.`
  → The letters ... **are** written。形态类（§3.4②）只记 ⚪。执行自查：她 09-07 同一条题写出
  `The words ... **are** spelled out` ⇒ 会，缺的是产出时的检查。
- 2026-09-10 ⚪ 在池第 1 组 · #238 成员 ② `No matter what happen, the company has to…`
  no matter what 里的 what 是单数主语 ⇒ 动词跟单三：happen → **happens**。
  ★ 同一篇里她多处主谓一致做对（`there is widespread agreement` · `If risk is lower` ·
    `There isn't much research`）⇒ §3.4 执行自查通过 ⇒ 只记 ⚪，⛔ 不记 ❌、⛔ 不动状态行
  检查触发：写完带 what／who／whatever 的从句，回头只看一眼那个从句里的动词有没有跟主语的数对上
- 2026-09-10 ⚪ 新题 bank:956 自由产出（P3）· `car exhaust, especially from older vehicles …, definitely **worsen** air quality`
  主语是 car exhaust（不可数、当单数）⇒ 动词跟单三：worsen → **worsens**。
  ★ 执行自查通过（§3.4）：同一篇里 `industry **is** the primary source` 她自己改对了 ⇒ 会，只是检查没跑
  ⇒ 只记 ⚪，⛔ 不记 ❌、⛔ 不动状态行
  检查触发：主语和动词中间隔了一长串插入语时，回头把插入语盖住、只看主语和动词对不对得上
- 2026-09-15 📝 产出验机制取消 ⇒ 题型格回默认「整句」；形态类标记与状态行其余各格一律不动，仍⛔不进召回队列（行为零变化）
- 2026-09-21 ⚪ 留痕 · 学习日 在池第 1 组 [1] · `The letters on the cake is spelled out` → `are spelled out`
  —— 主语 The letters 复数，中间隔了 on the cake，动词被就近的 cake 带跑。§3.4 执行自查：同一篇里 `you have`／`going to ancient sites feels`／`the magic of reading lies` 三处都对 ⇒ 是产出时检查没跑，不是不会 ⇒ 只记 ⚪
- 2026-09-21 ⚪ 留痕 · 新题 bank:1005（P3）[S1] · `what are popular` → `what was popular`
  —— what 引出的主语从句动词用单数，且后半句 `when each generation was young` 已把时间钉在过去 ⇒ was。§3.4 执行自查：同一篇里 `the 1990s was`／`teenagers were`／`it was`／`preferences get` 四处都对 ⇒ 产出时检查没跑，不是不会 ⇒ 只记 ⚪（时态那一面同族 #12，同一处 ⛔ 不双记）
- 2026-09-30 ⚪ 付息日 a2 第 4 组 [4] · `The doctor haven't` → hasn't（同组 rent is／neighborhood is 都对 ⇒ 形态类，只记录）
- 备注 孤立测 100% 会 ⇒ 检索失败，不 drill，只加产出时检查触发
- 备注 ⚠️ **c 段待办（2026-08-27 提出，等她裁，不擅自改）**：本条日志里那次
  `it help me clear my head` 记的是 **❌**（当时的口径是"自由产出照常记 ❌"），
  但她 **08-25 定的 §3.4⑤b** 是"形态类**在哪儿掉都只记 ⚪**、不计入真错数"。两者冲突 ⇒
  那次 ❌ 要不要按新规则一并撤销、累错从 7 降到 6、连错重算？
  ★ 同类可能还有别的条目（#4 #7 #12 等形态类的历史 ❌）⇒ 一并列进 c 段问她
  ★★ **2026-08-31 c 段结案：已被规则回答，答案是"不动"，一个数字都没改。**
    SKILL §3.4⑤ 原文：「★★★ **历史不回扫**：08-25 之前记下的 ❌／连错／累错／"顽固"标记
    **一律原样保留**，不撤销、不重算 —— 只当历史读，不再驱动任何出题」
    ⇒ 本待办问的正是"要不要撤销/重算"，规则答的就是"不撤销、不重算" ⇒ 结案。
    ⛔ 教练**没有替她裁**：执行方向是保守的那一侧（什么都不动），且这个数改不改都不影响出题
      （形态类本来就不进复习组）。她要翻随时翻。
    ★ 今天的旁证：本条在 08-31 a 段第 2 组低压中译英里**两个动词的 -s 同时中**
      ⇒ "累错 7"本来就不是"她不会"的证据，正是 §3.4 说的"产出时检查没跑"。

- 备注 孤立测 100% 会 ⇒ 检索失败，不 drill，只加产出时检查触发
- 备注 2026-08-19 上午 `every one nedd to sign in`——单词拼残，判不出她想写 need 还是 needs
  ⇒ 当时不记档位（假错代价大于漏错）；欠的那一次**在当天新题里补上了**（见上一行）

### 12 · 时态判断触发（看中文时间标记词；过去的习惯用 used to/would）
类型 语法 ｜ 旧号 B34
状态 连对0 连错1 上次2026-08-19 未毕业 ｜ **累错 6** ｜ **形态类·不召回** ｜ ⚪ **只记录·不出题**（她 2026-08-27 定："标记下就行了，不出题，只记录"）｜ 题型 整句
　　★ 历史 ❌ 不回扫；累错 6 原样保留，只当历史读。以后掉了只追加 ⚪ 一行

**问题是什么**
**时态判断触发**：中文里的时间标记词（了／结果／以前／昨天／上次／那天／Back then）就是"把谓语落到过去"的开关；
**过去的习惯**用 **used to** ／ **would** ＋ 原形（I **used to** go to the gym ｜ we **would** play football）。
同一格里的邻居（别串）：used to／would ＝ 过去反复做的事 · 一次性的过去 ⇒ 直接过去式（gave · hung · enjoyed · rose · waited）。
判据一句话：中文里有没有时间标记？有 ⇒ 这一句的**每一个**谓语都要落到过去，不是只改第一个。
★ 与 #156 的分界（2026-08-28 写明，免得混）：#156 **不是形态类** ⇒ 照常记 ❌／回潮；
　本条 **是形态类** ⇒ 按她 2026-08-27 的裁定只记 ⚪ —— 分界来自她定的规则，不是教练临场判断。

**怎么发现的**
旧 B 表迁移（B34，2026-08-18），原始触发原话未存；最早记录 2026-08-11 ❌（连错五天）。
2026-08-19 一天三次同一形状：复习 #66 句 "全场观众都笑**了**" → `all the audience laugh`（过去式没标）；
`I want to buy a pack of napkins and there is a promotion`（中文"结果…"是已发生）；第 6 组 `sales go up`。
此后同一形状一路数到第 6 次：08-24 `he give me a lot of advice.` ／ 08-26 新题 bank:244 P2
`Back then, we hang out in the computer club and mess around building little program.` ／
08-27 与 08-28 同一道题面连续两天 `I really enjoy my time with him that day.`
2026-08-27 她定："标记下就行了，不出题，只记录" ⇒ 转形态类、⛔ 不再出题。

**我错在哪**
她的：`Back then, we **hang** out … and **mess** around …`　　正确：we **hung** out … and **messed** around …
检查触发：中文里出现"了／结果／以前／昨天／上次"⇒ 英语的谓语必须落在过去
（08-19 一天三次都是这个形状：sales go up ／ audience laugh ／ I want…there is）
· 句首出现 Back then／那时候／以前 ⇒ 回头扫这一句的**每个**谓语，全部落到过去（08-26 沿用）
· 句子里出现 that day／yesterday／last …／当年 ⇒ 回头看动词标没标过去（08-28 复述）

**题面**
不出中译英题（题型 产出验 ＋ 形态类·只记录）；挂自由产出抓：中文时间标记在场、英语谓语却停在现在时；过去的习惯没用 used to／would。
★ 原题面（留档，⛔ 不再发题）："我以前常去健身房。"

- 2026-08-11 ❌
- 2026-08-12 ❌
- 2026-08-13 ❌
- 2026-08-15 ❌
- 2026-08-16 ❌
- 2026-08-17 ✅
- 2026-08-19 ✅ `I used to go to the gym.`（连错五天后连对两次）
- 2026-08-19 ❌ 同日复习#66 句里 · "全场观众都笑**了**" → `all the audience laugh`（过去式没标）
  ｜同日第三次：`I want to buy a pack of napkins and there is a promotion`（中文"结果…"是已发生）
  ⇒ 一天里三次都是"中文有 了／结果，英语停在现在时" —— **次日给本条一次专门的 cold 测**
  ⇒ 按"同一天先对后错、两次都是 cold 以最后一次为准" ⇒ 本日记 ❌，连对清零
  （同日第 6 组 `sales go up` 也是同一类，但那句脱离上下文能当泛述读，只提醒未记）
- 2026-08-24 ⚪ **只做记号** · 复习第1组 #270 句里 · "他给**了**我很多建议" → `he give me a lot of advice.`
  → **He gave me** a lot of advice.
  ⇒ 本条 `形态类·不召回`，按 §3.4⑤／§3.3 **中译英复习里掉了只做记号：不记 ❌、不掉毕业、状态行不动**
  ｜ 同一形状第 4 次（08-19 三次 ＋ 今天）：中文"了"在场、英语谓语停在现在时
- 2026-08-26 ⚪ **只做记号** · 自由产出（新题 bank:244 P2）·
  `**Back then**, we **hang** out in the computer club and **mess** around building little program.`
  → we **hung** out … and **messed** around …
  ⇒ 同一形状第 5 次：**时间标记在场（Back then），英语谓语停在现在时**。
    本条 `形态类·不召回`，按 §3.4⑤b **在哪儿掉都只记 ⚪**：不记 ❌、不掉毕业、不计入当篇真错数
  ★★ **同一篇里一对一错，正反两证齐了**：
    · 对 —— `we **would** play football or just wander around the neighborhood`
      （would 说过去的习惯，正是本条标题的后半"过去的习惯用 used to/would"）
    · 错 —— 上面那句
    ⇒ 不是不会，是产出时检查没跑（§3.4 判据的教科书例子）
  ★ 检查触发（沿用，不新增）：**句首出现 Back then／那时候／以前 ⇒ 回头扫这一句的每个谓语，
    全部落到过去**
- 2026-08-27 ⚪ **只做记号** · 付息日 a 段 · 复习 #301 句里 ·
  "**那天**跟他待着我挺开心的" → `I really **enjoy** my time with him that day.`
  → I really **enjoyed** my time with him that day.
  ⇒ **同一形状第 6 次**：中文时间标记词在场（"那天"），英语谓语停在现在时。
    本条 `形态类·不召回`，按 §3.4⑤（中译英复习里掉了）**只做记号：不记 ❌、不掉毕业、状态行不动**
- 2026-08-28 ⚪ **只做记号** · 复习第3组 #301 句里 · `I really **enjoy** my time with him that day.`
  → enjoyed。**同一道题面、连续两天、同一处漏**（08-27 也是 enjoy ＋ that day）
  ★ 与同日 #156（同根词形"重说退回"判 ❌ ＋ 回潮）的分界，写清楚免得以后自己混：
    #156 **不是形态类** ⇒ 照常记 ❌／回潮 ｜ 本条 **是形态类** ⇒ 按她 2026-08-27 的裁定只记 ⚪。
    分界来自**她定的规则**，不是教练临场判断
  ★ 检查触发（复述）：句子里出现 that day／yesterday／last …／当年 ⇒ 回头看动词标没标过去
- 2026-08-31 📝 付息日 a 段第 2 组 · 她 08-31 临时指令重测（形态类不推进连对）
  `I used to go to the gym.`
  考点命中：过去的习惯 → used to ＋ 原形。⇒ 状态行一个字不动
- 2026-09-09 ⚪ 复检第 4 组 [6] · `I wait for hours`（"我等了很久"）—— 中文时间标记"了"没触发过去式
  ★ 形态类只记不判（§3.4②）：同一篇里她 `was built`／`I walked`／`actually was` 三处过去式都做对了
  ★ 检查触发：写完带时间标记（了/昨天/去年/上次）的句子，回头看一眼动词标没标过去
- 2026-09-10 ⚪ 复检第 3 组 · #24 `sales rise by 20%`
  中文"销量涨了 20%"是已完成的事实 ⇒ 英文该用过去式 **rose by 20%**。
  ★ 形态类（本条状态行带形态类·不召回）⇒ 只记 ⚪，⛔ 不判档位、⛔ 不动状态行
  检查触发：中文里出现"了／过／上个月／去年"这类完成或过去标记，回头看英文动词有没有跟着变过去式
- 2026-09-15 📝 产出验机制取消 ⇒ 题型格回默认「整句」；形态类标记与状态行其余各格一律不动，仍⛔不进召回队列（行为零变化）
- 2026-10-01 ⚪ 学习日 复检第 4 组 [5]（🎓#35 题里）· `Nobody tell me a thing about it.` → told（"谁也没告诉我"＝过去；同组 got／stood／played／bought 都标了过去 ⇒ 形态类，只记录）
- 2026-10-01 ⚪ 学习日 新题 bank:1156（P2）[S7] · `The river lazily meanders along` → meandered（前面 I was completely immersed 已在过去，同一场景的景物描写跳回现在；同篇 couldn't get／was／stayed／took 都标了过去 ⇒ 形态类，只记录）
- 2026-10-08 ⚪ 付息日 a 段在池第 1 组 [7]（#418 题里）· `She was sitting on the idea for this novel for ten years` —— 后面挂着 for ten years ⇒ had been sitting；形态类只记录
- 2026-11-06 ⚪ 学习日 ③ 重答 bank:489 S4 · `If cars just run red lights whenever they feel like it, the intersection gets totally jammed up and nobody could move.` —— 一般规律真实条件，gets 用对、could 滑（→ can）；同句做对过现在时 ⇒ §3.4 只记 ⚪

### 56 · visual effects 恒复数；可数名词单数必须带限定词
类型 语法 ｜ 旧号 B79
状态 连对1 连错0 上次2026-08-17 未毕业 ｜ **形态类·不召回** ｜ ⚪ **只记录·不出题**（她 2026-08-27 定："标记下就行了，不出题，只记录"）｜ 题型 整句
　　★ 历史判定不回扫；以后掉了只追加 ⚪ 一行，不判档位、不动状态行

**问题是什么**
旧号 B79 迁来的捆绑条，两件事焊在一条里（未拆）：
· **visual effects** 恒复数 —— 说"视觉效果"只有复数形（it mainly comes down to visual effect**s**）
· **可数名词单数必须带限定词** —— 单数可数名词左边一定有一个词（a／the／my／this），⛔ 不许光秃秃地用
同一格里的邻居（别串）：泛指裸复数本来就对（older people · These small companies），不要一见复数就改。
⚠️ 与 #63 的分工（09-04 写明）：她**多加了一个 the** ⇒ 归 #63（泛指／特指）；
　**一个限定词都没有** ⇒ 归本条。同一处 ⛔ 不双记。
判据一句话：写完一个单数可数名词，它左边有没有一个词？没有 ⇒ 要么补限定词，要么改成复数。
★ 本条是**形态类**（她 2026-08-27 定）：检查跑了就对（08-28 漏的那个 a，08-29 同一道题自己补上了）⇒ 在哪儿掉都只记 ⚪。

**怎么发现的**
旧 B 表迁移（B79，2026-08-18），原始触发原话未存；最早记录 2026-08-15 ❌；
2026-08-16 ❌ 自由产出 `one of old classmates` ／ `watching event`。
之后同一形状反复出现：08-28 复习第2组 #306 句里 `relaxing in **different environment**`；
09-04 复习第 1 组 `older people often ask **younger generation** for advice`。
2026-08-27 她定："标记下就行了，不出题，只记录" ⇒ 转形态类、⛔ 不再出题。

**我错在哪**
她的：`relaxing in **different environment**` ／ `ask **younger generation** for advice`
正确：in **a** different environment ／ ask **the** younger generation
检查触发：写完可数名词单数，看它前面有没有 a／the／my（同 #150 一起扫）

**题面**
不出中译英题（题型 产出验 ＋ 形态类·只记录）；挂自由产出抓：visual effect 用成单数；单数可数名词左边一个限定词都没有。
★ 原题面（留档，⛔ 不再发题）："主要是看视觉效果。"

- 2026-08-15 ❌
- 2026-08-16 ❌ 自由产出 `one of old classmates`／`watching event`
- 2026-08-17 ✅
- 2026-08-28 ⚪ **只做记号** · 复习第2组 #306 句里 · `relaxing in **different environment**`
- 2026-08-29 ⚪ **正面记号** · 复习第1组 #306 句里 · `relaxing in **a** different environment`
  ——**同一条题、隔一天，08-28 漏的那个 a 今天自己补上了** ⇒ 同 #150，属"检查跑了就对"
  → in **a** different environment。§3.4 执行自查：同一组里 a few key things／a real alternative／
  a bit of practice 全部带限定词 ⇒ 一律 ⚪，不记 ❌、不动状态行
- 2026-08-31 📝 付息日 a 段第 2 组 · 她 08-31 临时指令重测（形态类不推进连对）
  `it mainly comes down to visual effects.`
  考点全中：visual effect**s** 恒复数 ＋ 无裸用的可数单数。
  顺带全对一处：comes down to（"归根到底看…"）。⇒ 状态行一个字不动
- 2026-09-04 ⚪ 复习 · 第 1 组 · 同句第二处（本条只记录·不出题）
  `older people often ask **younger generation** for advice` → **the** younger generation
  ⚪ 形态类（§3.4②）：不记 ❌／不动状态行／不进复习池／不计入本组真错数。
  ★ §3.4 执行自查（落 ❌ 之前必跑）："同一篇里她有没有把同一个形态做对过？"
    **有，四处**：`These small companies`（限定词＋数一致）· `the government`（特指带 the）·
    `The account`／`The login page`（特指带 the）· `older people`（泛指裸复数正确）
    ⇒ 一律 ⚪。
  ★ 挂 #56 不挂 #63 的理由：她不是**多加了一个 the**（那才是 #63 管的泛指/特指），
    是**一个限定词都没有** ⇒ 正对 #56「可数名词单数必须带限定词」。
    若走 #63 路线修，出口是 `younger generations` 复数 —— 也合法，但那是另一条路，
    不是最小修改；同一处 ⛔ 不双记。
  ★ 检查触发（复述给她的那句）：写完一个单数可数名词，回头看它左边有没有一个词
    （the/a/my/this）。没有 ⇒ 要么补限定词，要么改成复数。
- 2026-09-15 ⚪ 新题 bank:1059 · `being classmate` → classmates —— 形态类只记录（§3.4②），同篇 programs／problems／capabilities 都对
- 2026-09-15 📝 产出验机制取消 ⇒ 题型格回默认「整句」；形态类标记与状态行其余各格一律不动，仍⛔不进召回队列（行为零变化）
- 2026-09-20 ⚪ 学习日 在池第 1 组（#98 句2）· `The letters on top of cake are …` ⇒ on top of **the** cake —— 形态类只记录·不判档
  检查触发：说完一个单数可数名词，回头看它前面有没有限定词
- 2026-09-27 ⚪ 新题 bank:1339（P3）[S3] · `Without river network watering` → a river network —— 单数可数名词左边没有限定词；同句 a country 写对 ⇒ 只记录
- 2026-09-30 ⚪ 付息日 a 段在池第 2 组 [5] · `The limited-edition sneaker sold out the second they dropped` → sneakers（同句 they／them 复数 ⇒ 形态类，只记录）
- 2026-10-04 ⚪ 付息日 a 段在池第 1 组 [2]（#372 题里）· `my friends pulled three all-nighter before he …` → my friend（题面"我朋友"一个人，后面也用了 he；同句 Concert tickets 复数标对 ⇒ 形态类，只记录）
- 2026-10-04 ⚪ 付息日 a 段在池第 1 组 [2]（#372 题里）· `got his hand on a pair` → his hands（get one's hands on 固定两只手；10-03 她写对过 got my hands on it ⇒ 形态类，只记录）
- 2026-10-30 ⚪ 学习日 在池第 2 组 [2]（#559 题里）· `long queues for photo` → `for photos` —— 可数名词单数光秃秃；同句 long queues 复数她自己做对 ⇒ 形态类只记录·不出题（检查触发：名词前停一下 —— 可数吗？单数就补 a／the，泛指就变复数）
- 2026-11-02 ⚪ 学习日 在池第 1 组 [8]（#568 题里）· `pitch our tent using flashlight` → using a flashlight —— 可数名词单数光秃秃；同组 a new refrigerator／a street vendor／a business trip 她都带对 ⇒ 形态类只记录·不出题（检查触发：名词前停一下 —— 可数吗？单数就补 a／the，泛指就变复数）
- 2026-11-08 ⚪ 付息日 复检第 4 组 [2]（🎓#340 题里）· `is basic skills` → is a basic skill —— 主语是一件事，表语该是单数 a basic skill；同组 a knee-length down coat／a pinecone／a large fruit platter 她都带对 ⇒ 形态类只记录·不出题（检查触发：名词前停一下 —— 可数吗？单数就补 a／the，泛指就变复数）


### 63 · 泛指 vs 特指：泛指不带 the（可数就用复数），特指才带 the
类型 语法 ｜ 旧号 B86＋B249＋B195
状态 连对0 连错2 上次2026-08-20 未毕业 ｜ **顽固** ｜ **形态类·不召回** ｜ ⚪ **只记录·不出题**（她 2026-08-27 定："标记下就行了，不出题，只记录"）｜ 题型 整句
　　★ 历史 ❌ 与"顽固"标记原样保留、不回扫；以后掉了只追加 ⚪ 一行

**问题是什么**
**泛指不带 the**（可数就用复数），**特指才带 the**（或 my／their）。
同一格里的邻居（别串）：
· 最高级天然唯一 ＝ 特指 ⇒ 必须带 the（**the** latest iPhone）
· wrong／right 前面几乎永远是 the —— "对的那个"只有一个（the wrong version · the right way）
· **the same** ＝ 特指，必须带 the（share **the** same interests · on **the same** wavelength）
· 物质名词 traffic 带不带 the 都成立（`Traffic was terrible this morning` 母语者照说）⇒ ⛔ 不许拿本条判它错
判据一句话：方向由**指称**定，不由词性定 —— 08-19 那天三处方向各不相同
（`the job` 泛指该去掉 the · `flowers` 她自己养的那些该带 the · `toys` 该带 their），
说明不是规则不会，是产出时"这个名词指哪一个"没检查。
⚠️ 与 #56 的分工（09-04 写明）：**多加了一个 the** ⇒ 本条；**一个限定词都没有** ⇒ #56。同一处 ⛔ 不双记。
★ 本条是**形态类**（她 2026-08-27 定）⇒ 在哪儿掉都只记 ⚪；"顽固"与连错 2 原样保留，只当历史读。

**怎么发现的**
旧 B 表迁移（B86＋B249＋B195，2026-08-18），原始触发原话未存；最早记录 2026-08-12 ✅（原 #112）。
2026-08-19 ❌ **档位更正**（原记 ⚠️，合并后改判）：一天里三处指称全掉 —— `the job` ／ `flowers` ／ `toys`。
2026-08-20 ❌ 加练新题 bank:927 自由产出 · `a lastest iPhone`——该 **the** latest ⇒ 连错 2。
2026-08-27 她定："标记下就行了，不出题，只记录" ⇒ 转形态类、⛔ 不再出题。

**我错在哪**
她的：`the relationship online is a bit more fragile.` ／ `share same interests` ／ `a lastest iPhone`
正确：online relationships are a bit more fragile ／ share **the** same interests ／ **the** latest iPhone
检查触发：写完名词回头问一句"我说的是**这一个**，还是**这一类**？"
　这一类 → 不带 the（可数就用复数）｜ 这一个 → the／my／their
· 写完 the ＋ 复数名词，问一句"是前面提过的那几个吗？"不是就把 the 去掉（09-10 新增）
· 写完 wrong／right，回头看一眼 —— 前面是 the 吗？（09-01 新增）
· 写完一个"泛泛说一类"的可数名词，回头看一眼旁边那几项是不是复数（09-01 新增）

**题面**
不出中译英题（题型 产出验 ＋ 形态类·只记录）；挂自由产出抓：泛指多带了 the ／ 泛指没用复数 ／ 特指漏了 the。
★ 原题面（留档，⛔ 不再发题）："法规和执行都很重要。" ／ "今天早上路上特别堵。"／"成都的交通一直不好。"

- 2026-08-12 ✅（原 #112）
- 2026-08-16 ✅（原 #112）
- 2026-08-17 ✅ 首次进流 ｜同日原 #160 也 ✅（08-19 回补：迁移时误写"未测过"，📊 08-17 ✅ 里有 B86）
- 2026-08-19 ❌ **档位更正**（原记 ⚠️，合并后改判）：一天里三处指称全掉 ——
  `the job`（泛指工作该不带 the ＝ work）· `flowers`（她自己养的那些，该带 the）·
  `toys`（该带 their）。三处方向不同 ⇒ 不是规则不会，是产出时"这个名词指哪一个"没检查
- 2026-08-20 ❌ **自由产出**（加练新题 bank:927）· `a lastest iPhone`——该 **the** latest
  ⇒ **最高级天然唯一 ＝ 特指**，必须带 the。连错2
- 2026-08-31 📝 付息日 a 段第 2 组 · 她 08-31 临时指令重测（形态类不推进连对）
  `Both regulations and enforment are important.` ／ `Traffic was crazy heavy this morning.` ／
  `Traffic in Chengdu has always been terrible.`
  三句指称考点全中：泛指复数不带 the ｜ 物质名词裸用 ｜ 泛指 ＋ 后置限定不带 the。
  ★ b 句差点误判 ❌（"特指该带 the"），当场自我推翻：traffic 作物质名词带不带 the 都成立
    （`Traffic was terrible this morning` 母语者照说）⇒ 假错代价 > 漏错。
  enforment 属拼写，不计错。⇒ 状态行一个字不动（连错2／顽固 按 §3.4⑤ 原样保留）
- 2026-08-31 ⚪ 付息日 d 段 · 重答 R8 · **形态类只记 ⚪**（§3.4②：不记 ❌／不动状态行／不计入本篇真错数）
  `**the relationship online** is a bit more fragile.`
  泛指所有网上的关系 ⇒ 该用**复数、不带 the**（online relationships are …）——正是本条的判据。
  ★ §3.4 执行自查已跑：同一篇里 `new friends`／`online friends` 两处裸复数都对
    ⇒ 不是不会，是产出时那道检查没跑 ⇒ 确认走 ⚪。
  ⇒ 状态行一个字不动
- 2026-09-01 ⚪ 新题 P3（bank:490 · What are the rules people should obey at work?）· 第 1 记（同篇共两记）
  `There are some common rules, like turning up on time, meeting your **deadline**, and getting along
  with your colleagues.` → meeting your **deadlines**
  形态类（泛指用复数），按 §3.4② 只记 ⚪：不记 ❌／不判档位／不动状态行／不计入本篇真错数。
  ★ §3.4 执行自查已跑：**同一篇里她把同一个形态做对过** ——
    `common rules`／`your colleagues`／`place orders`／`problems` 复数全对，就这一项落单
    ⇒ 硬规则「有 ⇒ 一律 ⚪，不许记 ❌」。
  ★ 检查触发：写完一个"泛泛说一类"的可数名词，回头看一眼旁边那几项是不是复数。
- 2026-09-01 ⚪ 新题 P3（bank:490）· 第 2 记（同篇共两记，§3.3「同一条同一天被产出多次 ⇒ 每次各记一行」）
  `because the developer released **a** wrong version.` → released **the** wrong version
  形态类（特指带 the），按 §3.4② 只记 ⚪：不记 ❌／不判档位／不动状态行／不计入本篇真错数。
  ★ §3.4 执行自查已跑：**同一篇里她把冠词做对过** ——
    `the developer`／`the team` 特指带 the，`a dress code`／`a new system version`／`a big one`
    泛指带 a，全对，就这一处落单 ⇒ 硬规则「有 ⇒ 一律 ⚪，不许记 ❌」。
  ★ 判据：wrong／right 前面几乎永远是 the —— "对的那个"只有一个，"错的那个"是相对它说的：
    the wrong bus ／ the wrong file ／ the wrong version。
    ★ 她**用对过的例子就在昨天那篇里**：08-31 R8 [S8] `you have to use it **the right way**` ✅。
  ★ 检查触发：写完 wrong／right，回头看一眼 —— 前面是 the 吗？
- 2026-09-04 ⚪ 新题第 2 道 · 形态类（本条只记录·不出题）
  `they are on the same wavelength and **share same interests**` → share **the** same interests
  ⚪ 形态类（§3.4②）：不记 ❌／不动状态行／不进复习池／不计入本篇真错数。
  ★ §3.4 执行自查这一次触发得最干净：**同一句里、隔 8 个词**，她刚写对
    `on **the same** wavelength` —— 一模一样的块 ⇒ 一律 ⚪。
  ★ 落本条的理由：`the same` ＝ 特指，必须带 the，正对本条"泛指不带 the，特指才带 the"；
    全档 grep "the same" ⇒ 无专条 ⇒ ⛔ 不新建（形态类新开号 ＝ 开一个永不出题的号）。
- 2026-09-07 ⚪ 留痕 · 复检第 5 组 [6]（#215 句 2）· `After kids played toys` → After **the** kids
  —— 那一次的孩子是特指 ⇒ 带 the。形态类（§3.4②）只记 ⚪。
  执行自查：同一组里她写出 `a job`／`a red light`／`the toys`／`two kinds` 全部正确 ⇒ 会，缺的是产出时的检查。
- 2026-09-10 ⚪ 新题 bank:956 自由产出（P3）· `especially from **the** older vehicles that don't meet emission standards`
  这里说的是"凡是老旧车"这一类（泛指），不是前面提过的某几辆 ⇒ 泛指用复数裸名词：older vehicles。
  ★ 形态类（本条状态行带形态类·不召回）⇒ 只记 ⚪，⛔ 不判档位
  检查触发：写完 the ＋ 复数名词，问一句"是前面提过的那几个吗？"不是就把 the 去掉
- 2026-09-15 📝 产出验机制取消 ⇒ 题型格回默认「整句」；形态类标记与状态行其余各格一律不动，仍⛔不进召回队列（行为零变化）
- 2026-09-27 ⚪ 新题 bank:1339（P3）[S2] · `rivers provide the essential irrigation for crops` → essential irrigation —— 泛指带了 the；同篇 for crops／food shortages 泛指都没带 the ⇒ 检查没跑，只记录
- 2026-09-27 ⚪ 新题 bank:1339（P3）[S3] · `watering the field` → the fields —— 所有农田是一类 ⇒ 复数；同篇 crops／lakes／weekends 复数都对 ⇒ 只记录
- 2026-09-29 ⚪ 学习日新题 bank:534（P3）· `career prospect` → career prospects（只记录）
- 2026-09-29 ⚪ 学习日新题 bank:534（P3）· `large-language-model` → large language models（只记录）
- 2026-10-02 ⚪ 学习日 新题 bank:1203（P3）[S2] · `Take BBC’s Wonders of the Solar System, for example` —— the BBC 是"这一个"机构，漏了 the（字母念的机构缩写都带 the：the BBC／the UN；拼读的 NASA 不带）；同篇 the habits／the wild／the information 都标对 ⇒ 形态类只记录
- 2026-10-27 ⚪ 付息日 d 段重答 bank:478 S4 · `we learned from TV news that …` → `from the TV news` —— 特指那一条新闻 ⇒ 带 the；形态类只记录·不出题（检查触发：名词前停一下 —— 指的是"那一个"吗？是 ⇒ the）
- 2026-10-30 ⚪ 学习日 复检第 4 组 [1]（🎓#469 题里）· `south of the downtown` → `south of downtown` —— downtown 当名词不带 the（多加了一个 the）；形态类只记录·不出题（检查触发：名词前停一下 —— 这个 the 是在指"那一个"吗？不是就删）
- 备注 合并 2026-08-19：#160（泛指一类东西用复数不带冠词）＋ #112（traffic 带不带 the）并入本条 ——
  三条问的是同一个问题；#112 那句"眼前这一份 vs 泛指这件事"正是本条的判据
- 备注 国家形容词 Chinese/Japanese（不是 China's）（原 #160）

### 89 · 加形容词说"哪一种"时回到 a（a diverse economy）
类型 语法 ｜ 旧号 B144
状态 连对0 连错1 上次2026-08-20 未毕业 ｜ **形态类·不召回**（冠词族，同 #63）｜ **回潮 2026-08-20**（08-20 当天毕业当天回潮）｜ ⚪ **只记录·不出题**（她 2026-08-27 定："标记下就行了，不出题，只记录"）｜ 题型 整句
　　★ 历史 ❌ 与回潮记录原样保留、不回扫；以后掉了只追加 ⚪ 一行

**问题是什么**
名词一带形容词、说的是"**哪一种**"，冠词就回到 **a**（the economy → **a** diverse economy）。
同一格里的邻居（别串）：in **a** short time · **a** really wide and long river · **a** small city。
判据一句话：这个名词前面新加了形容词、说的是"哪一种"⇒ 冠词回到 a／an，⛔ 不跟着上一句的 the 走。
★ 与 #63（泛指 vs 特指）的分工：本条是**冠词族里的一个子格**（状态行写明"冠词族，同 #63"）——
　只管"加了形容词 ⇒ 回到 a"这一步；指称到底是这一类还是这一个，归 #63。
★ 本条是**形态类**（她 2026-08-27 定）⇒ 在哪儿掉都只记 ⚪。

**怎么发现的**
旧 B 表迁移（B144，2026-08-18），原始触发原话未存；最早记录 2026-08-17 ✅ 首次进流。
2026-08-19 ✅ `a diverse economy`——上一句是 the economy，加了形容词就回到 a，没被带跑。
2026-08-20 ❌ 自由产出（新题 bank:187）· `can get good feedback in short time` ⇒ **当天毕业当天回潮**。
2026-08-27 她定："标记下就行了，不出题，只记录" ⇒ 转形态类、⛔ 不再出题。

**我错在哪**
她的：`can get good feedback in short time`　　正确：`get good feedback in **a** short time`
检查触发：写完"形容词＋名词"，回头看前面有没有 a／an

**题面**
不出中译英题（题型 产出验 ＋ 形态类·只记录）；挂自由产出抓：名词带了形容词说"哪一种"，冠词却漏了 a／an。
★ 原题面（留档，⛔ 不再发题）："创业公司对多样化的经济很关键。"

- 2026-08-17 ✅ 首次进流
- 2026-08-19 ✅ `a diverse economy`——上一句是 the economy，加了形容词就回到 a，没被带跑
- 2026-08-20 ❌ **自由产出**（新题 bank:187）· `can get good feedback in short time`——该 in **a** short time
  ⇒ 名词一带形容词就回到 a。形态类，正是"只在自由产出里判"要抓的场景
- 2026-08-29 ⚪ 新题 P2 · **正面记号**（形态类只记号，不动状态行）·
  `**a** really wide and long river` ——加了形容词说"哪一种河"，冠词回到 a，做对了。
  同篇 `a small city` ／ `a hydropower station` ／ `the water` ／ `the sand` ／ `one of the mother rivers`
  全篇冠词一处不漏
- 2026-08-31 📝 付息日 a 段第 2 组 · 她 08-31 临时指令重测（形态类不推进连对）
  `start-ups are vital to a diverse economy.`
  考点命中：加形容词说"哪一种" → 回到 **a** diverse economy。⇒ 状态行一个字不动
- 2026-08-31 📝 付息日 d 段 · 重答 R9 · 本条今天第 2 行（形态类不推进连对，§3.4②）
  `Start-ups are vital to **a diverse economy**` —— 加了形容词说"哪一种" ⇒ 回到 a，考位命中。
  ⚠️ 同 #255：**同日 a 段第 2 组的原句复用**，不是独立证据。
  ★ 照 §3.3「同一天每一次各记一行」照常记，⛔ 不挑"以谁为准"。
  ⇒ 状态行一个字不动
- 2026-09-15 📝 产出验机制取消 ⇒ 题型格回默认「整句」；形态类标记与状态行其余各格一律不动，仍⛔不进召回队列（行为零变化）
### 93 · 不在那一小撮里的动词必须变形（sit→sat／sing→sang）
类型 语法 ｜ 旧号 B152b
状态 连对0 连错0 上次 — ｜ **形态类·不召回** ｜ ⚪ **只记录·不出题**（她 2026-08-27 定："标记下就行了，不出题，只记录"）｜ 题型 整句
　　★ 本条建立至今**从未被测过**，按本次裁决**今后也不出题** —— 只在自由产出里追加 ⚪ 记录

**问题是什么**
**不在"原形＝过去式"那一小撮里的动词，过去时必须变形**：sit → **sat** ／ sing → **sang** ／ buy → **bought**。
同一格里的邻居（别串）：过去分词 shown 只活在助动词后面（I haven't **seen**）；单独作过去式要用 **showed**。
判据一句话：这个动词在不在 put／cut／hit 那一小撮里？不在 ⇒ 必须变形。
★ 与 🎓#249（原形＝过去式的一小撮 put／cut／hit）的分工：同一条规则的两面 ——
　2026-08-19 判重结论**不并入 #249**（#249 已毕业不再召回，本条从未被测 ⇒ 并进去等于埋掉），保留、互相引用。
★ 本条是**形态类**（她 2026-08-27 定）⇒ 在哪儿掉都只记 ⚪。

**怎么发现的**
旧 B 表迁移（B152b，2026-08-18），原始触发原话未存；**建号至今从未被判定过**（状态行 上次 ＝ —）。
判重结论（2026-08-19）：不并入 🎓#249 —— 同一条规则的两面，但 #249 已毕业不再召回、本条从未被测，
并进去等于埋掉 ⇒ 保留本条，两边写互相引用。
2026-08-31 付息日 a 段第 2 组她 08-31 临时指令重测（形态类不推进连对）· `he sat on the couch all evening yesterday.` 考点命中。
2026-09-07 ⚪ 在池第 1 组 [10] · `he shown me` —— 本条第一次在自由产出里掉。

**我错在哪**
她的：`he shown me`（2026-09-07 在池第 1 组 [10]）　　正确：`he **showed** me`（shown 只活在助动词后面）
检查触发：过去的事，动词是不是变形了（sit→sat／sing→sang／buy→bought）

**题面**
不出中译英题（题型 产出验 ＋ 形态类·只记录）；挂自由产出抓：过去的事，动词还停在原形，或把过去分词当过去式用。
★ 原题面（留档，⛔ 不再发题）："坐在沙发上"（动词用过去式）

- 2026-08-19 📝 判重结论：**不并入 🎓#249（原形＝过去式的一小撮 put/cut/hit）**。同一条规则的两面，
  但 #249 已毕业不再召回，本条从未被测 ⇒ 并进去等于埋掉。保留，写互相引用
- 2026-08-31 📝 付息日 a 段第 2 组 · 她 08-31 临时指令重测（形态类不推进连对）
  `he sat on the couch all evening yesterday.`
  考点命中：sit → **sat**。★ 本条建号以来第一次被测（此前 上次 ＝ —）。
  ★ `all evening yesterday` 差点误判语序，当场自我推翻：all ＋ 时段 ＋ yesterday 是标准搭配。
  ⇒ 状态行一个字不动
- 2026-09-07 ⚪ 留痕 · 在池第 1 组 [10] · `he shown me` → `he showed me`
  —— shown 只活在助动词后面；同一组里 `he was two`／`I haven't seen` 都做对了 ⇒ §3.4 判形态类
- 2026-09-15 📝 产出验机制取消 ⇒ 题型格回默认「整句」；形态类标记与状态行其余各格一律不动，仍⛔不进召回队列（行为零变化）

### 97 · 关系词 where（先行词是 job/situation/case/kind 这类抽象"场所"）
类型 结构 ｜ 旧号 B164
状态 连对0 连错1 上次2026-11-30 未毕业 ｜ 题型 整句 ｜ **回潮 2026-11-30**（08-19 零 ❌ 线毕业 → 11-30 学习日重答 bank:365 她用对了 `a big Chinese New Year spread, where people get together …`，但自己标「这个 where 也得学下」⇒ §3.2b 她说要学的照常判 ❌，撤销毕业、连对清零）

**问题是什么**
**关系词 where**：先行词是 job／situation／case／kind 这类抽象"场所"时，关系词用 **where** ——
`he has a job **where** weekends don't exist` ／ `just an occasion **where** we could hang out` ／ `that kind of job **where** …`。
判据一句话：先行词不是真地点、但能当"一种场合／局面"读 ⇒ 用 where。

**怎么发现的**
旧 B 表迁移（B164，2026-08-18），原始触发原话未存；最早记录 2026-08-09 ✅；08-13 ◎；08-15 📖 → 当天改点名 drill。
2026-08-16 ✅（同日自由产出里自发用对：`just an occasion WHERE we could hang out`）；
2026-08-19 ✅ 点名 · `he has a job where weekends don't exist` ⇒ 🎓 零 ❌ 线毕业。
2026-09-05 复检 ✅；2026-09-07 ⚡ 自评免测。

**我错在哪**
她的：本条没有掉过（08-13 是 ◎、08-15 是"给了答案才会"📖），触发原话未存。
找法：先行词是 job／situation／case／kind 这一类时，关系词直接用 where。

**题面**
**点名**："他那种工作根本没有周末。"（用 where 说）

- 2026-08-09 ✅
- 2026-08-13 ◎
- 2026-08-15 📖 → 当天改点名 drill
- 2026-08-16 ✅（同日自由产出里自发用对：`just an occasion WHERE we could hang out`）
- 2026-08-19 ✅ 点名 · `he has a job where weekends don't exist`
  🎓 零 ❌ 线（全程没有过 ❌，连对 2 提前出池；依她 08-19"没错的都赶紧毕业"）
- 2026-09-05 ✅ 复检 · a2 第 2 组（09-05 判定 · 09-07 补记入档）· that kind of job **where** …（抽象"场所"先行词配 where）
- 2026-09-07 ⚡ 自评免测 · 复检第 3 组（她逐题写「直接过」）
- 2026-10-02 ✅ 复检 · 学习日 复检第 4 组 [9] · `I want to find a job where I can work remotely.` —— a job where …
- 2026-11-23 ✅ 付息日 复检第 6 组 [6] · `What I dread the most are those meetings where nobody actually speaks their mind.`
- 2026-11-30 ❌ 学习日 ③ 重答 bank:365 S3（自由产出）· `a big Chinese New Year spread, where（这个 where 也得学下） people get together not just to have a meal, but to reunite.` —— 她用对了（先行词 spread ＝ 一顿饭这个场合），但自己标「也得学下」⇒ §3.2b 她说要学的照常判 ❌ ⇒ **回潮**


### 147 · 时态只标一次：did/will/should/can/must 一出现，后面动词一律原形
类型 语法 ｜ 旧号 B236
状态 连对0 连错1 上次2026-08-20 未毕业 ｜ **顽固**（08-11/08-16/08-17/08-20 四犯） ｜ **形态类·不召回** ｜ ⚪ **只记录·不出题**（她 2026-08-27 定："标记下就行了，不出题，只记录"）｜ 题型 整句
　　★ 四犯记录与"顽固"标记原样保留、不回扫；以后掉了只追加 ⚪ 一行

**问题是什么**
**时态只标一次**：did／will／should／can／must 一出现，后面的动词一律**原形**。
同一格里的邻居（别串）：didn't **find** out · children will **lose** interest · couldn't **find** it ·
what did you **eat** yesterday · nor **did he tell**（倒装之后仍然是原形）。
判据一句话：这个谓语前面已经有 did／will／should／can／must 了吗？有 ⇒ 后面那个动词必须是原形。
★ 与 #10（主谓一致）／#54（比较级只标一次）／#92（否定别丢）同属一条元规则：
　**每个语法标记在一个谓语上只能出现一次，而且必须出现一次**。
★ 本条是**形态类**（她 2026-08-27 定）⇒ 在哪儿掉都只记 ⚪；四犯记录与"顽固"只当历史读。

**怎么发现的**
旧 B 表迁移（B236，2026-08-18），原始触发原话未存；最早记录 2026-08-16 ❌
`didn't FOUND out` ／ `children will LOST interest`。
2026-08-17 ❌ 第三次（教练当场讲完二十分钟后又犯）；
2026-08-20 ❌ 复习 #18 句里 `I still couldn't found it`——**第四次**；
2026-08-21 ⚪ 复习 #59 句里 `what did you ate yesterday`——第五次同型（中译英里不计 streak）。
2026-08-27 她定："标记下就行了，不出题，只记录" ⇒ 转形态类、⛔ 不再出题。

**我错在哪**
她的：`didn't FOUND out` ／ `children will LOST interest` ／ `I still couldn't found it`
正确：didn't **find** out ／ children will **lose** interest ／ I still couldn't **find** it
检查触发：句子里已经有 did／will／should／can／must ⇒ 后面的动词一律原形

**题面**
不出中译英题（题型 产出验 ＋ 形态类·只记录）；挂自由产出抓：did／will／should／can／must 后面的动词又变了形。
★ 原题面（留档，⛔ 不再发题）："他昨天没看见我，也没跟我说他要走。"

- 2026-08-16 ❌ `didn't FOUND out`／`children will LOST interest`
- 2026-08-17 ❌ 第三次（教练当场讲完二十分钟后又犯）
- 2026-08-19 ✅ 复习 · `he didn't see me yesterday and didn't say he was going to leave`（两个谓语都是原形）
- 2026-08-20 ❌ 复习#18 句里 · `I still couldn't found it`——**第四次**：could 之后又用了过去式
  ⇒ 印证 §3.4：孤立测她 100% 会，只有在她自己造句时才掉，所以只能在产出里判
- 2026-08-21 ⚪ **只做记号，不记档位**（她 08-21 定：形态类在中译英复习里掉了不记 ❌）
  复习#59 句里 · `what did you **ate** yesterday`——did 已经标了过去，动词该回原形 eat
  ⇒ 状态行不动（仍是 连对0 连错1）。**第五次同型**，但按新规则中译英里的不计入 streak
  ★ 今天新题（bank:434）里她没有 did/will/can 后面接变形的句子 ⇒ 自由产出里本条本日无对象
- 2026-08-31 📝 付息日 a 段第 2 组 · 她 08-31 临时指令重测（形态类不推进连对）
  `He didn't see me yesterday, nor did he tell me he was leaving.`
  考点全中：did**n't** see（原形）· nor **did he tell**（倒装后仍是原形）。
  ★ nor ＋ 倒装属 Band 7 上限结构，与本条考点同时做对。⇒ 状态行一个字不动
- 2026-09-15 📝 产出验机制取消 ⇒ 题型格回默认「整句」；形态类标记与状态行其余各格一律不动，仍⛔不进召回队列（行为零变化）
- 2026-09-30 ⚪ 付息日 d 段重答 bank:911 [S4] · `which helps reduces conflicts` → helps reduce（同篇 makes you smile 原形对 ⇒ 形态类，只记录）
- 备注 自我分诊：单独问她"情态动词后面接什么"秒答"原形" ⇒ 不 drill，只加产出时检查触发
- 备注 与 #10 主谓一致／#54 比较级只标一次／#92 否定别丢合成一条元规则：**每个语法标记在一个谓语上只能出现一次，而且必须出现一次**

### 150 · 限定词必须跟后面名词的【数】一致（These statements／a group）
类型 语法 ｜ 旧号 B239
状态 连对0 连错2 上次2026-08-19 未毕业 ｜ **顽固** ｜ **形态类·不召回** ｜ ⚪ **只记录·不出题**（她 2026-08-27 定："标记下就行了，不出题，只记录"）｜ 题型 整句
　　★ 历史 ❌ 与"顽固"标记原样保留、不回扫；以后掉了只追加 ⚪ 一行

**问题是什么**
**限定词必须跟后面名词的【数】一致**：These statement**s** ／ many commuter**s** ／ three circle**s**（复数限定词配复数）·
**a** team（单数限定词配单数）。
同一格里的邻居（别串）：these／those／many／a lot of／two／three 这一类都是限定词，后面的名词必须跟着变复数。
判据一句话：写完限定词，立刻看后面那个名词的尾巴跟它对不对得上。
⚠️ 与 #56 的分工（09-04 写明）：本次**有**限定词、错在数不一致 ⇒ 本条；
　#56 管的是"单数可数名词裸奔、一个限定词都没有" ⇒ 不适用。
★ 本条是**形态类**（她 2026-08-27 定）：08-28 掉的那个 -s，08-29 同一道题她自己补上了 ⇒ 检查跑了就对。

**怎么发现的**
旧 B 表迁移（B239，2026-08-18），原始触发原话未存；最早记录 2026-08-17 ❌。
2026-08-19 ❌ 复习 #103 句里 · "这些东西" → `the thing`（限定词和数一起塌）⇒ 连错 2。
之后同一形状：08-28 复习第1组 #286 句里 `many commuter will happily leave their cars`；
09-04 新题第 1 道 `pointed at three circle on it`。
2026-08-27 她定："标记下就行了，不出题，只记录" ⇒ 转形态类、⛔ 不再出题。

**我错在哪**
她的：`the thing`（中文"这些东西"）／ `many commuter` ／ `pointed at three circle on it`
正确：these thing**s** ／ many commuter**s** ／ three circle**s**
检查触发：写完 a／an／this／these（**加 many／a lot of／these 这一类**），立刻看后面那个名词的尾巴

**题面**
不出中译英题（题型 产出验 ＋ 形态类·只记录）；挂自由产出抓：限定词与名词的数不一致（these／many／three ＋ 单数名词，或 a ＋ 复数）。
★ 原题面（留档，⛔ 不再发题）："这些句子" ／ "一个队"

- 2026-08-17 ❌
- 2026-08-19 ❌ 复习#103 句里 · "这些东西" → `the thing`（限定词和数一起塌）
- 2026-08-28 ⚪ **只做记号** · 复习第1组 #286 句里 · `many commuter will happily leave their cars`
  → many **commuters**。§3.4 执行自查：同一篇里 their cars／materials／corners／folks 全部复数正确
  ⇒ 一律 ⚪，不记 ❌、不动状态行
- 2026-08-29 ⚪ **正面记号** · 复习第1组 #286 句里 · `many **commuters** will happily leave their cars at home`
  ——**同一条题、隔一天，08-28 掉的那个 -s 今天自己补上了** ⇒ 印证 §3.4 的判据：
    不是不会，是产出时检查没跑；跑了就对
- 2026-08-31 📝 付息日 a 段第 2 组 · 她 08-31 临时指令重测（形态类不推进连对）
  `these sentences are really simple.` ／ `The five of us formed a team.`
  考点全中：These ＋ 复数 sentence**s** ｜ **a** team（单数限定词配单数名词）。
  ⇒ 状态行一个字不动
- 2026-09-04 ⚪ 新题第 1 道 · 同句第二处（本条只记录·不出题）
  `pointed at **three circle** on it` → three **circles**
  ⚪ 形态类（§3.4②）：不记 ❌／不动状态行／不进复习池／不计入本篇真错数。
  ★ §3.4 执行自查："同一篇里她有没有把同一个形态做对过？"
    **有，五处**：`two factors`／`their ideas`／`little ones`／`kids`／`entertainment options`
    ⇒ 一律 ⚪。
  ★ 落本条不落 #56：本次**有**限定词（three），错的是限定词与名词的数不一致 ⇒ 正对本条；
    #56 管的是"单数可数名词裸奔、一个限定词都没有" ⇒ 不适用。
- 2026-09-15 ⚪ 新题 bank:1059 · `These day` → These days —— 形态类只记录（§3.4②）
- 2026-09-15 📝 产出验机制取消 ⇒ 题型格回默认「整句」；形态类标记与状态行其余各格一律不动，仍⛔不进召回队列（行为零变化）
- 2026-09-26 ⚪ 复检第 2 组 [8]（#318 题里）· `when he was two year old` —— 数词 two 后面 year 没变复数；她 #318 历史里写对过 two years old ⇒ 检查没跑，只记录
- 2026-09-30 ⚪ 付息日 a 段在池第 1 组 [6] · `That films constantly tries …` → That film（同句 tries 单数 ⇒ 形态类，只记录）
- 2026-09-30 ⚪ 付息日 a 段在池第 1 组 [9] · `This living shopping hosts …` → These（同组 [8]／[10] 限定词全对 ⇒ 形态类，只记录）
- 2026-10-04 ⚪ 付息日 a 段在池第 1 组 [2]（#372 题里）· `pulled three all-nighter` → three all-nighters（同句 tickets 复数标对 ⇒ 形态类，只记录）

### 215 · -ing 短语省主语的硬条件（逻辑主语＝主句主语）
类型 结构 ｜ 旧号 B153
状态 连对0 连错1 上次2026-11-30 未毕业 ｜ 题型 整句 ｜ **回潮 2026-11-30**（10-22 第二次毕业 → 11-30 学习日 复检 #702 题里写成 `Riding my bike to work in the morning, my ears turned bright red from the cold.`，骑车的是我、主句主语是 my ears，撤销毕业、连对清零）｜ **回潮 2026-10-20**（08-15 毕业 → 10-20 在池第 2 组 [3] -ing 短语主语悬空：毕业的是他、主句主语是 his advisor；停出与恢复见历史行）

**问题是什么**
**-ing 短语省主语的硬条件：逻辑主语 ＝ 主句主语**。
· 成立：`kids put toys away **after playing** them.`（playing 的人就是主句主语 kids）
· **不成立**：玩的是孩子、收的是我 ⇒ 只能换成带自己主语的从句（`After kids played toys, I put them away.`）
同一格里的邻居（别串）：🎓#182 by ＋ -ing（by 后面那个动作同样得是主句主语做的）。
★ 最容易诱出悬空 -ing 的是中文话题句「X 以后，<另一个人>……」：前半句的人和后半句的主语不是同一个（10-20 就是这么掉的）。
两种改法：① 写带自己主语的从句（After he finished grad school, his advisor …）② 想保留 -ing，就让做那个动作的人当主句主语（After finishing grad school, he was asked by his advisor …）。
判据一句话：-ing 那个动作是谁做的？跟主句主语不是同一个人 ⇒ ⛔ 不许省主语。
★ 边界（2026-10-26 她提异议后补）：
　· 管的是短语里有**动词**的（after getting home · on opening · while walking）—— 动词就有"谁做的"；纯介词短语（Halfway up the mountain · At the top · In the morning）没有动词、没有做事的人 ⇒ 不受这条管。
　· 口语里能放过的一种：主句主语**根本不可能**是做那个动作的（一股臭味不会开箱子），而做的人就在主句里当宾语（hit **me**）⇒ `On opening my suitcase, a nasty stench hit me.` 母语者照样这么说，不判错。
　· 真错的是另一种：主句主语**也可能**做那个动作 ⇒ 读歪（After finishing grad school, his advisor … ＝ 读成"导师毕业了"）。

**怎么发现的**
旧 B 表迁移（B153，2026-08-18），原始触发原话未存；最早记录 2026-08-09 ✅。
2026-08-13 ✅ ／ 2026-08-15 ✅ ⇒ 连对 3，毕业。
2026-09-07 复检第 5 组 ✅ 两句分别处理 —— 句 1 用 -ing、句 2 换成带自己主语的 After 从句，正是本条要她做的判断。
2026-10-20 学习日 在池第 2 组 [3]（#490 题面"他研究生毕业以后，导师问他要不要留在实验室接着干，他就留下来了。"）第一次真掉 · 原话
`After finishing grad school, his advisor asked if he wanted to stay on in the lab, and he decided to stay on.`
⇒ §3.6 退池条目又掉 ⇒ 撤销退池、判 ❌、回潮（判重：本条就是这条规则，⛔ 不另建）。

**我错在哪**
她的：2026-10-20 `After finishing grad school, his advisor asked …`（finishing 的是他，主句主语却是 his advisor ⇒ 读成"导师毕业了"）　　正确：`After he finished grad school, his advisor asked …`
（此前判定全是 ✅；09-07 同题的 `play toys`（该 play **with** toys）已另建 #322。）
找法：要用 -ing 开头之前先问一句 —— 这个动作是主句主语做的吗？不是就老实写从句。

**题面**
"妈妈下班一回到家，孩子们已经把晚饭做好了。"（"一回到家"用 **after getting home** 说）
　　★ 陷阱在后半句：中文主语换成了孩子们，-ing 又被点名保留 ⇒ 主句主语必须改成妈妈（After getting home from work, Mom found the kids had already made dinner.）；写成 After getting home …, the kids … ⇒ ❌
　　★ 2026-10-20 改：旧题面「两句都要求用 -ing 短语开头；哪一句这么说不通，就改成说得通的形式」是形式要求（§6② 禁），换成正向点名 ＋ 主语错位的整句
　　★ 2026-10-26 补：换场景时，中文后半句的主语必须是**也可能做那个动作的人**（孩子们也会回家、导师也毕过业）；后半句主语是东西／气味（一股臭味冲出来）⇒ 测不出本条，题面出坏了

- 2026-08-09 ✅
- 2026-08-13 ✅
- 2026-08-15 ✅
- 2026-09-07 📝 题面补「两句都要求用 -ing 短语开头；哪一句这么说不通，就改成说得通的形式」：
  原题面两句都可以整句用 after 从句译出，-ing 一次不出现 ⇒ 本条考点（逻辑主语＝主句主语）
  结构上测不到。新写法⛔ 不透露是哪一句不能用。
- 2026-09-07 ✅ 复检 · 第 5 组 · `kids put toys away after playing them.` ／
  `After kids played toys, I put them away.`
  —— 句 1 playing 的逻辑主语＝主句主语 kids ⇒ -ing 合法；句 2 玩的是孩子、收的是我 ⇒
  她没有硬套 -ing、换成带自己主语的 After 从句 ⇒ 正是本条要她做的判断
  ｜ ⚠️ play toys → play **with** toys（同题两次）⇒ 新建 #322
  ｜ ⚪ After kids → After **the** kids ⇒ 归 #63（形态类只记录）
- 2026-09-19 ⚡ 自评免测 · 复检第 2 组
- 2026-09-29 📝 退池 · ④ 底子不明 ＋ 基础形式
  旧 B 表迁移、原话未存、历史零 ❌；-ing 短语的逻辑主语她每次都判对（09-07 两句分别处理正是这一判断）
- 2026-10-20 📝 撤销退池 · 学习日 在池第 2 组 [3]（#490 题里）她写 `After finishing grad school, his advisor asked …` —— 09-29 按 ④「历史零 ❌」退池，今天真掉 ⇒ §3.6 删掉状态行的退池
- 2026-10-20 ❌ 学习日 在池第 2 组 [3]（#490 题里）· `After finishing grad school, his advisor asked if he wanted to stay on in the lab, and he decided to stay on.` —— finishing 的是他，主句主语是 his advisor ⇒ 最小改 After he finished grad school, his advisor asked … ⇒ 🎓 回潮
- 2026-10-20 📝 题面整改（§6②）：旧题面「两句都要求用 -ing 短语开头；哪一句这么说不通，就改成说得通的形式」是形式要求 ⇒ 换成正向点名 after getting home ＋ 中文主语错位的整句（妈妈下班一回到家，孩子们已经把晚饭做好了）
- 2026-10-21 ✅ 学习日 在池第 1 组 [1] · `When my dad got back from his business trip, the driver was already waiting at the exit right after he got off the plane.` —— 主句主语是司机 ⇒ 她没有把 -ing 挂到司机身上，换成带自己主语的 after he got off the plane（同 09-07 先例：不硬套 -ing ＝ 本条要的判断）。连错 1 → 连对 1
  ｜ 题面点名 after getting off the plane 她改成了从句 —— 合法且贴题面 ⇒ ✅；种子不改（再加"保留 -ing"就是形式要求，§6② 禁）
- 2026-10-22 ✅ 付息日 a 段在池第 1 组 [1] · `Right after walking out of the exam room, my sister was greeted by her boyfriend with a big bouquet of flowers.` —— 走出考场的是姐姐，她用被动 my sister was greeted by … 把姐姐放到主句主语上（中文后半句主语是男朋友，-ing 没挂过去）。连对 1 → 2 ⇒ **毕业**
- 2026-10-26 ✅ 学习日 复检第 2 组 [1]（题面"我一打开行李箱，一股臭鞋味就冲了出来。"）· `On opening my suitcase, a nasty stench（这个词学下) of smelly（这个词学下)  shoes hit me right in the face.` —— 打开行李箱的是我，主句主语却是 a nasty stench（-ing 短语主语悬空）⇒ 最小改 On opening my suitcase, I got hit right in the face by a nasty stench of smelly shoes. ⇒ 🎓 回潮 ⚠️ **本条已于 2026-10-26 改判为 ✅**
- 2026-10-26 📝 改判 ❌ → ✅（她提异议「介词短语对主语悬挂的要求没那么高吧，比如 halfway up the mountain, it started pouring rain」）
  她举的 Halfway up the mountain 没有动词，确实不受本条管；On opening 有动词，本条照管 —— 但这一句主句主语是气味、根本不可能开箱子，开箱子的人就在主句里（hit me），口语里母语者照样这么说 ⇒ 教练判严了。
  复检规则：题面出坏了记 ✅（后半句主语该是"也可能做那个动作的人"）⇒ 撤销回潮、rc 照常 ＋1；问题是什么补边界、题面节补 ★
- 2026-10-26 ✅ 学习日 ③ 重答 bank:1286 S6（自由产出自发命中）· `Having been a programmer for 14 whole years, I was so touched the moment I saw it.` —— Having been … 的逻辑主语 ＝ 主句主语 I。🎓 只推 rc
- 2026-11-23 ✅ 付息日 复检第 4 组 [10] · `By the time Grandpa reached the top of the mountain, Grandma had already been up there taking photos for quite a while.` —— 没写成悬空 -ing（用 By the time 从句，合法）；点名 after reaching 没用上 ⇒ 下次提示写成「用 after ＋ -ing 开头说」
- 2026-11-30 ❌ 学习日 复检第 3 组 [3]（🎓#702 题里，考点外）· `Riding my bike to work in the morning, my ears turned bright red from the cold.` —— 骑车的是我，主句主语是 my ears ⇒ -ing 短语主语悬空 ⇒ **回潮**（最小改 `When I was riding my bike to work in the morning, my ears turned bright red from the cold.`）

### 324 · other 是限定词、others 才是代词（happier than **others**）
类型 语法 ｜ 新建 2026-09-07
状态 连对0 连错0 上次 — 未毕业 ｜ **形态类·不召回** ｜ ⚪ **只记录·不出题** ｜ 题型 整句

**问题是什么**
**other 是限定词、others 才是代词**（happier than **others**）。
判据：
```
other  ＝ **限定词**，后面必须跟名词：other kids ／ other people ／ the other one
others ＝ **代词**（＝ other people／other ones），单独站着时用它：happier than **others**
★ 同一族：one／ones —— average kids and smart **ones**
★ 检查触发：写完 other，看它后面有没有名词。没有 ⇒ 加 -s。
```
⚠️ 与 #150 的分工：#150 管"限定词与名词的**数**不齐"；本条管"限定词后面**根本没有**名词"——
　按 #150 去改只会去找 other 后面那个名词的尾巴，而这句压根没有那个名词 ⇒ 产不出 others。
★ 本条是**形态类**（新建当天定）⇒ ⛔ 永不出题，在哪儿掉都只记 ⚪。

**怎么发现的**
2026-09-07 新建 · 首次留痕 · 新题第 1 道（自由产出 · bank:975）· 她的原话
`they are definitely happier than **other**`（→ happier than **others**）。
判重结论（§3.1 判重三步，2026-09-07 当天做，逐条人读）：**保留新建**
```
① 目标英文形式 ＝ 裸代词 `others`
② 全档 grep（含已毕业）：`grep -n "others\|than other" problems.md graduated.md methods.md`
   ⇒ 命中全部落在**别的条目的正文举例**里（🎓#106 的 get to know others ／
     另一条的 messaging with others）⇒ **全档无条目**管这一条。
③ 最接近的一条排除：#150（限定词必须跟后面名词的【数】一致，These statements／a group）——
   那条管"限定词与名词的数不齐"；本条管"限定词后面**根本没有**名词"。
   **决定性证据**：按 #150 的规则去改她这句 ⇒ 只会去找 other 后面那个名词的尾巴，
   而这句**压根没有那个名词** ⇒ 产不出 others ⇒ 不同考点。
④ 是不是拼写（§2.1）？不是 —— 少的是一个表"代词化"的 -s，不是把同一个词写歪。
⑤ 是不是伞形条目（§3.2b）？不是 —— 目标形式就一个 `others`。
```

**我错在哪**
她的：`they are definitely happier than other`　　正确：`happier than **others**`
检查触发：写完 other，看它后面有没有名词。没有 ⇒ 加 -s。

**题面**
不出中译英题（题型 产出验 ＋ ⚪ 形态类，不出题）；挂自由产出抓：other 后面没有名词却没加 -s（one／ones 同族一起扫）。

- 2026-09-07 ⚪ 首次留痕 · 新题第 1 道（自由产出 · bank:975）·
  `they are definitely happier than **other**` → happier than **others**
  ★ §3.4 自我分诊（省时版）：同一段里她把 `average kids and smart **ones**` 做对了
    ⇒ 同一个形态（裸代词要带 -s）她会 ⇒ 不是缺口，是产出时检查没跑 ⇒ 只记 ⚪、⛔ 不进召回队列。
- 2026-09-15 📝 产出验机制取消 ⇒ 题型格回默认「整句」；形态类标记与状态行其余各格一律不动，仍⛔不进召回队列（行为零变化）
- ⇒ 形态类：⛔ 永不出题（§3.4①），以后在任何地方掉了只追加一行 ⚪

### 347 · "对于 X，他们…" ⇒ X 直接当主语（⛔ For office workers, they …）
类型 结构 ｜ 新建 2026-09-19
状态 连对1 连错0 上次2026-11-30 未毕业 ｜ 题型 整句 ｜ **回潮 2026-11-28**（11-27 第三次毕业 → 11-28 付息日 复检 #482 题里写成 `With just the five hundred yuan I have left for the rest of the month, it's far from enough …`，With X 摆话题后再用 it 指回那笔钱，撤销毕业、连对清零）｜ **回潮 2026-11-25**（10-14 第二次毕业 → 11-25 学习日重答 bank:1027 写成 `Even for someone like me who's …, I still can't help …`，For X 后再用 I 指回 X，撤销毕业、连对清零）｜ **回潮 2026-10-12**（09-22 毕业 → 10-12 复检 #277／#284 题里两次写成 `Planning a family trip, it's …`／`Whether a relationship can last long, it …`，话题后再用 it 回指，撤销毕业、连对清零）

**问题是什么**
中文话题句"对于上班族，他们…／对老人来说，他们…"先摆一个话题，再用代词把它重说一遍当主语。
★ 话题不止 For X：**动名词短语**（Planning a family trip, it's …）、**whether 从句**（Whether it lasts, it …）摆在句首再用 it 回指，同属本条 ——
　动名词短语／whether 从句本身就能当主语（Planning a family trip is mainly about …）；想保留"先摆话题"⇒ 用 When it comes to X, it's …（🎓#317）把话题包起来。
英语一个句子只要一个主语 ⇒ **X 直接当主语**：Office workers usually have no choice but to eat out.
同一格里的邻居（别串）：For X 后面换了**另一个**主语是对的 —— For office workers, eating out is the only option. ／
For me, reading is more relaxing.（主语不是回指 X 的代词）· 🎓#135 管的是"社会／大家"这种中文主语用 there is／被动吃掉，
本条管的是主语说了两遍 ⇒ 两条并存。
判据一句话：For X 后面的主语是不是又指回 X（they／he／it）？是 ⇒ 删掉 For，让 X 直接当主语。

**怎么发现的**
2026-09-19 付息日 d 段重答 R11（P3 · Do people today prefer eating at home or in a restaurant?）· 原话
`For office workers, they usually have no choice but to eat out or order takeout`（diff-2 ⚠️，不是 ❌；她确认按 §3.2b 建号）
判重三步：
　① 目标形式 X 直接当主语 ⇒ dedup "For office"／"对于"／"主语重复"／"双主语" ⇒ 零命中；"当主语" ⇒ 🎓#135（"社会／大家"用 there is／被动吃掉）、
　　 🎓#216（东西不会自己 leave）⇒ 都是"主语选谁"，本条是"主语说了两遍" ⇒ 否
　② 中文 "对于…他们" ⇒ 零命中
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：`For office workers, they usually have no choice but to eat out`　　更地道：`Office workers usually have no choice but to eat out`
找法：说完 For X，看下一个主语是不是又是指 X 的代词；是就把 For 删掉，X 直接当主语。

**题面**
"对老年人来说，他们还是更喜欢去实体店买东西。"
　　★ 零提示：Older people … ／ For older people, shopping in person … 都算对；她要改掉的是 For X, they … 主语说两遍

- 2026-09-19 新建 · 付息日 d 段重答 R11（P3）· 原话 `For office workers, they usually have no choice but to eat out or order takeout`（⚠️ 更地道的表达，她确认建号）
- 2026-09-20 ✅ 学习日 在池第 1 组 · `office workers have no choice but to grab a quick bite outside.` —— office workers 直接当主语，没有 For office workers, they… 那一层；首测一次中
  ⚠️ diff-2：grab a quick bite outside → eat out or grab something quick（归 🎓#180）· 补 usually
- 2026-09-22 ✅ 学习日 在池第 1 组 [3] · `Office workers have no choice but to grab a quick bite out.` —— Office workers 直接当主语，没有 For office workers, they… 那一层 ⇒ **连对 2，毕业**
  ⚠️ diff-2：漏了"一般"（→ usually，🎓#22 她会，检索滑手）· a quick bite out → a quick bite somewhere（grab a quick bite 自带"在外面"，out 多余）
- 2026-09-28 ✅ 复检第 2 组 · `Office workers usually have no choice but to grab a quick bit outside.`
- 2026-09-29 📝 题面整改（§6 换场景 ＋ 零提示）
  去掉"⛔ option／choice 当主语"，改零提示；换成老年人去实体店场景 —— For X, they … 主语说两遍这条路照旧开着
- 2026-10-05 ✅ 复检 · 学习日 复检第 4 组 [5] · `What young people lack the most is real-world experience.` —— 没有 For X, they 主语说两遍
- 2026-10-12 ❌ 付息日 a2 段复检第 6 组 [3]（#277 题里）· `Planning a family trip, it's mainly about setting a budget while giving everyone the freedom to pick their own spot.` —— 动名词短语当话题摆在句首、再用 it 重说一遍当主语 ⇒ 主语说两遍（同 For X, they … 一条规则）⇒ **回潮**
  最小改 `Planning a family trip is mainly about setting a budget while giving everyone the freedom to pick their own spot.`
  更好版 `When it comes to planning a family trip, it's mainly about …`（保留"先摆话题"就用 🎓#317 when it comes to 包起来）
  ★ 判据扩写：话题不止 For X —— 动名词短语／whether 从句摆在句首再用 it 回指，同属本条（问题是什么节补 ★ 行）
- 2026-10-12 ❌ 付息日 a2 段复检第 6 组 [8]（#284 题里）· `Whether a relationship can last long, it really boils down to whether both people are willing to talk things out.` —— whether 从句当话题摆在句首、再用 it 重说一遍当主语 ⇒ 主语说两遍（同一天第 2 行，§3.3 各记一次）
  最小改 `Whether a relationship can last long really boils down to whether both people are willing to talk things out.`
- 2026-10-13 ✅ 学习日 在池第 1 组 [3] · `For college freshmen, their biggest headache is usually figuring out how to get along with their roommates.` —— For X 后面换了另一个主语（their biggest headache），不是回指的 they。连错 2 → 连对 1
  ⚠️ diff-2：their biggest headache → the biggest headache（For X 已交代"谁的"，删回指词）
- 2026-10-14 ✅ 学习日 在池第 1 组 [3] · `For people living on their own, what scares them most is getting sick in the middle of the night with nobody around to take care of them.` —— For X 后面换了另一个主语（what scares them most），不是回指的 they。连对 1 → 2 ⇒ **🎓 毕业**（10-12 回潮后第二次毕业）
- 2026-10-19 ✅ 复检 · 学习日 复检第 4 组 [3] · `For many elementary school kids, summer break is the thing they look forward to the most` —— For X 之后换了主语 summer break，没有主语说两遍（她标 the most 要学 ⇒ 新建 #508）
- 2026-10-27 ✅ 复检 · 付息日 复检第 3 组 [9] · `For a lot of new mothers, what they lack the most is sleep.` —— 主句主语 what they lack the most（they 在主语从句里，⛔ 不是 For X, they … 主语说两遍）
- 2026-11-23 ✅ 付息日 复检第 5 组 [7] · `For a lot of international students, the hardest part is not being able to go home for Chinese New Year.` —— For X 后面没再用 they
- 2026-11-25 ❌ 学习日 重答 bank:1027（P2 · Describe an interesting building）[S10] · `Even for someone like me who's completely used to seeing it, I still can't help taking a second look whenever I walk by, simply because it's just so cute.` —— For X（someone like me）后面主语又用 I 指回 X ⇒ 主语说两遍 ⇒ **回潮**
  最小改 `Even someone like me who's completely used to seeing it still can't help taking a second look whenever I walk by, simply because it's just so cute.`
  更好版 `Even though I'm completely used to seeing it, I still can't help taking a second look whenever I walk by, simply because it's so cute.`（说自己就用 Even though I'm …，一个 I 到底）
- 2026-11-26 ✅ 学习日 在池第 1 组 [1] · `For a lot of retirees, their biggest joy is going to the park every morning for square dancing.` —— For X 后面换了另一个主语（their biggest joy），不是回指的 they。连错 1 → 连对 1
  ⚠️ diff-2：their biggest joy → the biggest joy（For X 已交代"谁的"，删回指词）
- 2026-11-27 ✅ 学习日 在池第 1 组 [1] · `For a lot of families living in the suburbs, their biggest hassle is that their kids' school is way too far away.` —— For X 后面换了另一个主语（their biggest hassle）。连对 1 → 2 ⇒ 毕业
- 2026-11-28 ❌ 付息日 复检第 5 组 [9]（🎓#482 题里，考点外）· `With just the five hundred yuan I have left for the rest of the month, it's far from enough to last me until payday.` —— With X 先摆话题，后面主语 it 又指回那笔钱 ⇒ 主语说两遍 ⇒ **回潮**（更好：`The five hundred yuan I have left for the rest of the month is far from enough to last me until payday.`）
- 2026-11-30 ✅ 学习日 在池第 1 组 [1] · `For people who just moved here from out of town, the hardest thing to get used to is the winter here.` —— For X 后面换了另一个主语（the hardest thing），不是回指的 they。连错 1 → 连对 1

### 718 · **build with blocks ／ play with building blocks**（搭积木；⛔ build blocks）
类型 搭配 ｜ 新建 2026-11-27
状态 连对1 连错0 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**积木 ＝ (building) blocks**，它是**材料**；"搭积木" ＝ **build with blocks** ／ **play with (building) blocks**：`We spent the afternoon building with blocks.` · `My son loves playing with building blocks.`
build 直接接的是**搭出来的东西**：`build a tower` · `build a house out of blocks`。
同一格里的邻居（别串）：
　· **build Lego** ＝ 成立（Lego 当材料名直接接，英式口语常说；美式也说 build with Lego）
　· 🎓#322 **play WITH sth** ＝ 玩东西要带 with（play with building blocks 的 with 就是它）
判据一句话：build 后面是积木本身 ⇒ 加 with；是搭出来的东西（tower／house／robot）⇒ 直接接。

**怎么发现的**
2026-11-27 学习日 ③ 重答 bank:1043（P2 · Describe a time you needed to use your imagination）S1 · 原话
`I want to talk about a time I built blocks with my son.`
diff-2 ⚠️：搭配挂不上（build 直接接 blocks 听着像"造积木"），更地道的说法是能学的表达 ⇒ §3.2b 建号。
判重三步：
　① 目标形式 dedup "blocks" ⇒ 🎓#322 play with sth（只在历史行出现 blocks；考点是 play 后面漏 with，不管 build 的宾语）⇒ 否；"Lego" ⇒ 🎓#164 #206 #271 #350 #372（都只在历史行出现 Lego，目标各是时态平面／书面登记／完成时／run wild／get it）⇒ 否；"build" ⇒ 🎓#457 build up、🎓#370 create、🎓#568 pitch a tent（build 的别的搭配，目标形式不同）⇒ 否
　② 中文 dedup "积木" ⇒ 零命中
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：`a time I built blocks with my son`　　更地道：`a time I was building with blocks with my son`
找法：build 后面要放积木本身 ⇒ 先补 with；或者换成 play with building blocks。

**题面**
"下雨天出不了门，我就陪我侄子在客厅搭了一下午积木。"（"搭积木"用 **build** 说）
★ 目标形式（教练看，⛔ 不进发题稿）：It was raining so we couldn't go out, so I spent the whole afternoon building with blocks with my nephew in the living room.

- 2026-11-27 新建 · 学习日 ③ 重答 bank:1043 S1 · 原话 `I want to talk about a time I built blocks with my son.`
- 2026-11-28 ❌ 付息日 在池第 2 组 [3] · 首测 · `I stayed in the living room and built blocks with my nephew all afternoon` —— 又是 build 直接接 blocks
- 2026-11-30 ✅ 学习日 在池第 1 组 [5] · `The preschool teacher spent all morning building with blocks alongside the kids.` —— 连错 1 → 连对 1

### 719 · **breaststroke**（蛙泳；泳姿一律 X-stroke 一个词）
类型 词汇 ｜ 新建 2026-11-28 ｜ ⭐ 她点名要学
状态 连对1 连错0 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**breaststroke** ＝ 蛙泳（一个词，不拆开）：`I can only do the breaststroke.` · `I've never mastered breaststroke.`（带不带 the 都行）
同一格里的邻居（别串）：backstroke（仰泳）· butterfly（蝶泳）· freestyle ／ front crawl（自由泳）· doggy paddle（狗刨）
判据一句话：说泳姿 ⇒ breaststroke／backstroke 一个词；自由泳 ⇒ freestyle。
★ 题型判整句：同 #708 numb 等"她点名要学的词"，放进句子里正向点名出题；与 🎓#620（master ＋ 技能）分工：那条考 master，本条考泳姿这个词 ⇒ 换场景时避开"练熟"。

**怎么发现的**
2026-11-28 付息日 复检第 3 组 [7]（🎓#620 题面"我学了两年游泳，到现在还没把蛙泳练熟。"）· 原话
`I've been learning how to swim for two years, and I still haven't mastered the breaststroke(背一下).`
她用对了，但自己标「背一下」⇒ §2③ 她说要学 ⇒ 建号，判 ❌（同 #707 先例）。
判重三步：
　① 目标形式 dedup "breaststroke" ⇒ 全档零命中；"swim" ⇒ 🎓#130（can／be able to）· 🎓#152（the first time ＋ 从句）· 🎓#259（完成时接过去分词），都只在历史行出现 swim，目标形式各不同 ⇒ 否
　② 中文 dedup "蛙泳" ⇒ 零命中
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：用对了 `the breaststroke`，但词不在手边（自己标背一下）　　目标：同她原句
找法：想说"蛙泳／仰泳" ⇒ 泳姿都是 X-stroke：breaststroke／backstroke。

**题面**
"我只会蛙泳，自由泳到现在都没学会。"（"蛙泳"用 **breaststroke** 说）
★ 目标形式（教练看，⛔ 不进发题稿）：I can only do the breaststroke—I still haven't learned freestyle.

- 2026-11-28 ❌ 首犯 · 付息日 复检第 3 组 [7]（🎓#620 题里）· 她标「背一下」· 原话 `I still haven't mastered the breaststroke(背一下)`
- 2026-11-30 ✅ 学习日 在池第 1 组 [6] · `I only know how to do the breaststroke—I still haven't gotten the hang of freestyle yet.` —— 连错 1 → 连对 1

### 720 · **in one go**（一下子、一次性：bought three in one go）
类型 词组 ｜ 新建 2026-11-28
状态 连对1 连错0 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**in one go** ＝ 一下子、一次就（买齐／搞定／说完），不分几回：`I bought three in one go.` · `She finished the whole report in one go.`
同一格里的邻居（别串）：at once（同时、一次：bought three at once）· 🎓#684 N times in a row（一次接一次地数次数，中间没断）· 🎓#605 in one sitting（坐下来一口气把一件事做完）。
判据一句话：中文"一下（子）买了／做了 N 个" ⇒ 一次就办完 ⇒ in one go；数的是"几次"一个接一个 ⇒ in a row。
★ 题型判整句："一下子"能落到 at once／right away 一串，词组题又不许给英文提示 ⇒ 整句 ＋ 正向点名 in one go。
★ 与 🎓#684 分工：那条考数次数用 in a row，本条考"一次就买齐"用 in one go —— 本条的触发正是 in a row 被搬到了"一次买几个"上。

**怎么发现的**
2026-11-28 付息日 复检第 4 组 [1]（🎓#624 题面"夜市上那种手工风筝卖二十块一个，我一下买了三个。"）· 原话
`Those handmade kites at the night market were going for twenty yuan a pop, so I bought three right in a row.`
考点外 ⚠️：bought three in a row 读成"一个接一个地买了三回"；中文"一下买了三个"是一次就买齐 ⇒ in one go（§3.2b：能学的表达 ⇒ 建号）。
判重三步：
　① 目标形式 dedup "in one go" ⇒ 🎓#605（正文邻居行，那条考 in one sitting）· 🎓#712（字样，考 on the first try）· 🎓#583（字样）⇒ 否；"all at once" ⇒ 零命中；"in a row" ⇒ 🎓#684（考数次数，本条正是它的边界外）· 🎓#434（consecutive）⇒ 否
　② 中文 dedup "一下"／"一次性" ⇒ 命中的都是正文字样（#558 一下子回到从前 · #491 咔一下断了 …），考点无关 ⇒ 否
　③ 保留新建（⛔ 建号当天不测）；session 与档案里找不到她自己产出过 in one go

**我错在哪**
她的：`so I bought three right in a row`　　更好：`so I bought three in one go`
找法：中文"一下（子）＋ 动作 ＋ N 个" ⇒ 先问是一次办完还是一回一回来？一次办完 ⇒ in one go。

**题面**
"超市鸡蛋打折，我妈一下子囤了五盒。"（"一下子"用 **in one go** 说）
★ 目标形式（教练看，⛔ 不进发题稿）：Eggs were on sale at the supermarket, so my mom stocked up on five cartons in one go.

- 2026-11-28 新建 · 付息日 复检第 4 组 [1]（🎓#624 题里）· 原话 `so I bought three right in a row`
- 2026-11-30 ✅ 学习日 在池第 1 组 [9] · `Eggs were on sale at the supermarket, so my mom stocked up on five cartons all in one go.` —— 首测 ⇒ 连对 1

### 721 · **on the outside／on the inside**（外表上／里面、内里：crispy on the outside, tender on the inside）
类型 词组 ｜ 新建 2026-11-28 ｜ ⭐ 她点名要学
状态 连对1 连错0 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**on the outside／on the inside** ＝ 一样东西（或一个人）的外层／里层：`crispy on the outside and tender on the inside` · `He looks tough on the outside, but he's a softie on the inside.`
⇒ 这里的 on 挂的是"外层／里层"这一面，所以说一个东西的表里，on the outside 和 on the inside 成对用。
★ 她问"on the inside 能不能改成 inside"：能 —— `crispy outside, tender inside` 也很常见（更省、像菜单写法）；但两边要一致：要么都带 on the，要么都不带。
同一格里的邻居（别串）：outside／inside 单独用 ＝ 位置（在外面／在里面：wait outside · it's warm inside）· inside the box（在箱子里，介词接名词）· on the surface（表面上，偏抽象：On the surface, everything looked fine.）。
判据一句话：说一样东西的外层 vs 里层、一个人的外表 vs 内心 ⇒ on the outside／on the inside；说人或东西在哪儿 ⇒ outside／inside。

**怎么发现的**
2026-11-28 付息日 复检第 4 组 [4]（🎓#627 题面"这牛排烤得刚刚好，外面焦里面嫩。"）· 原话
`This steak is cooked just right—crispy on the outside and tender on the inside.(这里可以把 on the inside改成 inside么，这种 on 的用法学下)`
她用对了，但自己问能不能省、标「学下」⇒ §2③ 她主动提出 ⇒ 建号，判 ❌（同 #707 #719 先例）。
判重三步：
　① 目标形式 dedup "on the outside"／"on the inside" ⇒ 全档零命中；"outside" ⇒ 🎓#180 #189 #473 #525 #436 …，全是"在外面／出去"的位置用法或字样，考点不同 ⇒ 否
　② 中文 dedup "外焦里嫩" ⇒ 零命中；"表面" ⇒ 🎓#190 #636（字样）⇒ 否
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：用对了 `crispy on the outside and tender on the inside`，但 on 的用法不在手边（自己问、标学下）　　目标：同她原句
找法：想说"外面怎样、里面怎样"（东西的表里／人的外表内心）⇒ on the outside ……, on the inside ……，两边成对。

**题面**
"我这个同事看着挺凶的，其实心特别软。"（"看着／心里"用 **on the outside／on the inside** 说）
★ 目标形式（教练看，⛔ 不进发题稿）：My coworker looks pretty tough on the outside, but he's really soft on the inside.

- 2026-11-28 ❌ 首犯 · 付息日 复检第 4 组 [4]（🎓#627 题里）· 她标「学下」· 原话 `crispy on the outside and tender on the inside.(这里可以把 on the inside改成 inside么，这种 on 的用法学下)`
- 2026-11-30 ✅ 学习日 在池第 1 组 [7] · `This coworker of mine looks pretty tough on the outside, but on the inside, he's actually a total softie.` —— 连错 1 → 连对 1

### 722 · **chime in**（插句话、加进来说一句：Feel free to chime in.）
类型 词组 ｜ 新建 2026-11-28 ｜ ⭐ 她点名要学
状态 连对1 连错0 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**chime in** ＝ 别人在聊的时候自己插进来说一句（补充、表态），中性偏友好：`Feel free to chime in if you have any ideas.` · `Everyone chimed in with suggestions.`
后面可接 with ＋ 内容：chime in with a joke／an idea。
同一格里的邻居（别串）：interrupt（打断别人，带"没礼貌"）· cut in（突然插嘴、截断别人的话）· speak up（站出来发表意见，强调敢说）。
判据一句话：插进来说一句、不算打断 ⇒ chime in；把人家的话截断 ⇒ interrupt／cut in。
★ 题型判整句："插话"能落到 interrupt／say something 一串，词组题又不许给英文提示 ⇒ 整句 ＋ 正向点名 chime in。

**怎么发现的**
2026-11-28 付息日 复检第 8 组 [4]（🎓#17 题面"我领导开会从来不让别人插话，就是一个人对着我们训。"）· 原话
`My manager never lets anyone chime in(学下这个短语) during meetings—he just talks at us the whole time.`
她用对了，但自己标「学下」⇒ §2③ 她主动提出 ⇒ 建号，判 ❌（同 #707 #719 #721 先例）。
判重三步：
　① 目标形式 dedup "chime in" ⇒ 全档零命中；"interrupt" ⇒ 零命中 ⇒ 否
　② 中文 dedup "插话"／"插嘴" ⇒ 零命中
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：用对了 `never lets anyone chime in`，但短语不在手边（自己标学下）　　目标：同她原句
找法：想说"插一句／插话（不是打断）" ⇒ chime in；带内容 ⇒ chime in with ＋ 内容。

**题面**
"家里商量暑假去哪儿玩，连我五岁的女儿都插了一句，说想去海边。"（"插了一句"用 **chime in** 说）
★ 目标形式（教练看，⛔ 不进发题稿）：When we were planning our summer trip, even my five-year-old daughter chimed in, saying she wanted to go to the beach.

- 2026-11-28 ❌ 首犯 · 付息日 复检第 8 组 [4]（🎓#17 题里）· 她标「学下」· 原话 `My manager never lets anyone chime in(学下这个短语) during meetings`
- 2026-11-30 ✅ 学习日 在池第 1 组 [8] · `While our family was talking over where to go for summer vacation, even my five-year-old daughter chimed in and said she wanted to go to the beach.` —— 连错 1 → 连对 1

### 723 · **millet**（小米：millet porridge 小米粥）
类型 词汇 ｜ 新建 2026-11-30 ｜ ⭐ 她点名要学
状态 连对0 连错1 上次2026-11-30 未毕业 ｜ 题型 词组

**问题是什么**
**millet** ＝ 小米（熬粥用的那种黄色小颗粒粮食），不可数：`millet porridge`（小米粥）· `a bowl of millet porridge`。
同一格里的邻居（别串）：🎓#696 porridge ＝ 粥本身 · rice ＝ 大米 · oats ＝ 燕麦 · corn ＝ 玉米。
判据一句话：说"小米（粮食）"⇒ millet；"小米粥"⇒ millet porridge（millet 当定语放前面）。
★ 题型判词组：中文"小米（熬粥的那种粮食）"只映射回 millet 一个词，单答一个词就能覆盖考点；与 🎓#696 分工：那条考 porridge，本条考 millet ⇒ 出题时只给"小米"，不带"粥"。

**怎么发现的**
2026-11-30 学习日 复检第 2 组 [7]（🎓#696 题面"我奶奶每天早上都要喝一碗小米粥。"）· 原话
`My grandma eats a bowl of millet(背下) porridge every single morning.`
她用对了，但自己标「背下」⇒ §2③ 她点名要学 ⇒ 建号，判 ❌（同 #707 #719 #722 先例）。
判重三步：
　① 目标形式 dedup "millet" ⇒ 全档零命中；"porridge" 只命中 🎓#696（粥这个词，差在词）⇒ 否
　② 中文 dedup "小米" ⇒ 零命中
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：用对了 `millet porridge`，但词不在手边（自己标背下）　　目标：同她原句
找法：想说"小米（不是手机那个）"⇒ millet；小米粥 ⇒ millet porridge。

**题面**
"小米"（熬粥用的那种黄色小颗粒粮食）
★ 目标形式（教练看，⛔ 不进发题稿）：millet
- 2026-11-30 ❌ 首犯 · 学习日 复检第 2 组 [7]（🎓#696 题里）· 她标「背下」· 原话 `My grandma eats a bowl of millet(背下) porridge every single morning.`

### 724 · **makes me cringe**（一想到／一看到就浑身一缩：尴尬、发怵、看不下去）
类型 词汇 ｜ 新建 2026-11-30 ｜ ⭐ 她点名要学
状态 连对0 连错1 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**cringe** ＝ 因为尴尬、害怕或看不下去，身子／心里一缩：`Just thinking about it makes me cringe.` · `I cringe every time I hear my own voice on video.`
常用框：X **makes me cringe** · I **cringe at** X · I **cringe when** …
同一格里的邻居（别串）：wince（疼得／难受得一皱眉）· shudder（怕得或恶心得打冷战）· 🎓#698 dread（事先就怕某件要来的事，是心里的怕，不是身体一缩）· cringey／cringeworthy（形容词：让人尴尬的）。
判据一句话：一想到／一看到就浑身一缩（尤其尴尬）⇒ cringe；事先一直怕 ⇒ dread。
★ 题型判整句："浑身一激灵／一缩"能落到 shudder／wince 一串，词组题又不许给英文提示 ⇒ 整句 ＋ 正向点名。

**怎么发现的**
2026-11-30 学习日 复检第 2 组 [9]（🎓#698 题面"我从小就特别怕打针，一想到就发怵。"）· 原话
`I've dreaded getting shots ever since I was a kid—just thinking about it makes me cringe(学一下).`
她用对了（cringe 可以是怕得一缩），但自己标「学一下」⇒ §2③ 她点名要学 ⇒ 建号，判 ❌（同 #707 #719 #722 先例）。
判重三步：
　① 目标形式 dedup "cringe" ⇒ 全档零命中；"wince"／"shudder"／"flinch" ⇒ 零命中 ⇒ 否
　② 中文 dedup "尴尬" ⇒ 零命中；"发怵" ⇒ 🎓#698 dread（差在词：dread 是事先怕，cringe 是当下一缩）· 🎓#600 stern（历史字样，目标形式不同）⇒ 否
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：用对了 `makes me cringe`，但词不在手边（自己标学一下）　　目标：同她原句
找法：想说"一想到就浑身一缩／尴尬得脚趾抠地"⇒ X makes me cringe。

**题面**
"一想到当年在台上忘词的样子，我就浑身一激灵。"（"浑身一激灵"用 **makes me cringe** 说）
★ 首次出题给整块（§6② 她点名要学 ⇒ 练），连对 ≥1 之后降回 cringe 点名。
★ 目标形式（教练看，⛔ 不进发题稿）：Just thinking about the time I forgot my lines on stage makes me cringe.

- 2026-11-30 ❌ 首犯 · 学习日 复检第 2 组 [9]（🎓#698 题里）· 她标「学一下」· 原话 `just thinking about it makes me cringe(学一下).`

### 725 · **swing ＋ 东西**（抡、挥、甩：swing an umbrella · swing a bat · swing your arms）
类型 词汇 ｜ 新建 2026-11-30 ｜ ⭐ 她点名要学
状态 连对0 连错1 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**swing ＋ 东西** ＝ 拿着东西大幅度地来回抡、挥、甩（不规则：swing／swung／swung）：`He swung his umbrella around.` · `swing a baseball bat` · `swing your arms when you walk`。
也能不带宾语：`The door swung open.`（荡开）· `swing on a swing`（荡秋千）。
同一格里的邻居（别串）：🎓#700 wag（狗摇尾巴，专用）· wave（挥手打招呼、挥旗示意）· shake（抖、摇）。
判据一句话：大幅度来回抡一样东西（伞、球拍、棍子、胳膊）⇒ swing；挥手示意 ⇒ wave。
★ 题型判整句："挥"能落到 wave／swing 一串，词组题又不许给英文提示 ⇒ 整句 ＋ 正向点名。

**怎么发现的**
2026-11-30 学习日 复检第 3 组 [9]（🎓#635 题面"地铁里有人挥着伞转身，我赶紧一低头才没被打到。"）· 原话
`Someone on the subway turned around swinging(这个词学下) their umbrella, and I had to duck quickly so I wouldn't get hit.`
她用对了，但自己标「学下」⇒ §2③ 她点名要学 ⇒ 建号，判 ❌（同 #707 #719 #722 先例）。
判重三步：
　① 目标形式 dedup "swing" ⇒ 全档零命中；"wave" 不在任何目标形式里 ⇒ 否
　② 中文 dedup "挥" ⇒ 🎓#278 give sb room · 🎓#350 let your imagination run wild（正文"发挥"字样）· 🎓#700 wag its tail（摇尾巴，差在词：wag 只给尾巴）⇒ 否
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：用对了 `swinging their umbrella`，但词不在手边（自己标学下）　　目标：同她原句
找法：想说"抡／挥着（伞、棍子、球拍）"⇒ swing；过去式 swung。

**题面**
"我儿子拿着一把塑料剑在客厅里乱挥。"（"乱挥"用 **swing** 说）
★ 目标形式（教练看，⛔ 不进发题稿）：My son was running around the living room swinging a plastic sword.

- 2026-11-30 ❌ 首犯 · 学习日 复检第 3 组 [9]（🎓#635 题里）· 她标「学下」· 原话 `Someone on the subway turned around swinging(这个词学下) their umbrella`

### 726 · **dressing**（沙拉酱：salad dressing · come with dressing）
类型 词汇 ｜ 新建 2026-11-30 ｜ ⭐ 她点名要学
状态 连对0 连错1 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**dressing** ＝ 拌沙拉的酱汁（不可数）：`salad dressing` · `The salad comes with dressing on the side.` · `Can I get the dressing on the side?`（酱另放）
同一格里的邻居（别串）：sauce（浇在菜上的酱汁、调味酱，泛指）· ketchup（番茄酱）· mayo／mayonnaise（蛋黄酱）· dip（蘸酱）。
判据一句话：拌沙拉的那种酱 ⇒ dressing；浇在菜上／炒菜的酱 ⇒ sauce；拿东西去蘸的 ⇒ dip。
★ 题型判整句："酱"能落到 sauce／dressing 一串，词组题又不许给英文提示 ⇒ 整句 ＋ 正向点名。

**怎么发现的**
2026-11-30 学习日 复检第 4 组 [1]（🎓#637 题面"外卖的这份沙拉没放酱，吃起来特别寡淡。"）· 原话
`This takeout salad didn't come with any dressing（背下）, so it tastes super bland.`
她用对了，但自己标「背下」⇒ §2③ 她点名要学 ⇒ 建号，判 ❌（同 #707 #719 #722 先例）。
判重三步：
　① 目标形式 dedup "dressing" ⇒ 全档零命中；"sauce" 不是任何条目的目标形式 ⇒ 否
　② 中文 dedup "沙拉" ⇒ 零命中；"酱" ⇒ 🎓#162 made of · 🎓#412 braised · 🎓#557 frost · 🎓#576 savory crepe（都只在正文／历史里出现"酱"字，目标形式各不同）⇒ 否
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：用对了 `didn't come with any dressing`，但词不在手边（自己标背下）　　目标：同她原句
找法：想说"沙拉酱"⇒ dressing；酱另放 ⇒ dressing on the side。

**题面**
"我点沙拉一般让他们把酱单独放，自己少倒一点。"（"酱"用 **dressing** 说）
★ 目标形式（教练看，⛔ 不进发题稿）：When I order a salad, I usually ask for the dressing on the side so I can use less.

- 2026-11-30 ❌ 首犯 · 学习日 复检第 4 组 [1]（🎓#637 题里）· 她标「背下」· 原话 `This takeout salad didn't come with any dressing（背下）`

### 727 · **allowance**（零花钱：get an allowance · a weekly allowance）
类型 词汇 ｜ 新建 2026-11-30 ｜ ⭐ 她点名要学
状态 连对0 连错1 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**allowance** ＝ 家长定期给孩子的零花钱（美式）：`My parents gave me a weekly allowance.` · `He spends all his allowance on snacks.`（可数也可不可数：an allowance／his allowance）
同一格里的邻居（别串）：pocket money（英式说法，意思一样）· spending money（出门花的零用钱）· lucky money／red envelope（压岁钱）。
判据一句话：家长定期给孩子的零花钱 ⇒ allowance（美音线默认用它）；过年给的 ⇒ lucky money。
★ 题型判整句："零花钱"能落到 pocket money／allowance 两个合法说法，词组题又不许给英文提示 ⇒ 整句 ＋ 正向点名。

**怎么发现的**
2026-11-30 学习日 复检第 4 组 [2]（🎓#638 题面"我侄子为了多要零花钱，一个劲儿地夸他奶奶显年轻。"）· 原话
`To get some extra allowance（背下）, my nephew kept flattering his grandma about how young she looks.`
她用对了，但自己标「背下」⇒ §2③ 她点名要学 ⇒ 建号，判 ❌（同 #707 #719 #722 先例）。
判重三步：
　① 目标形式 dedup "allowance"／"pocket money" ⇒ 全档零命中 ⇒ 否
　② 中文 dedup "零花钱" ⇒ 零命中 ⇒ 否
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：用对了 `some extra allowance`，但词不在手边（自己标背下）　　目标：同她原句
找法：想说"零花钱（爸妈定期给的）"⇒ allowance。

**题面**
"我小时候每周有二十块零花钱，基本都拿去买漫画了。"（"零花钱"用 **allowance** 说）
★ 目标形式（教练看，⛔ 不进发题稿）：When I was a kid, I got a weekly allowance of twenty yuan, and I spent most of it on comics.

- 2026-11-30 ❌ 首犯 · 学习日 复检第 4 组 [2]（🎓#638 题里）· 她标「背下」· 原话 `To get some extra allowance（背下）`

### 728 · **a big spread**（一大桌菜：a big Chinese New Year spread · put on a spread）
类型 词汇 ｜ 新建 2026-11-30 ｜ ⭐ 她点名要学
状态 连对0 连错1 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**a (big) spread** ＝ 摆满一桌的一大桌菜（名词，可数）：`a big Chinese New Year spread` · `My grandma always puts on a huge spread for the holidays.`（put on a spread ＝ 张罗一大桌）
同一格里的邻居（别串）：a feast（盛宴，更隆重）· a big meal（一顿大餐，最普通）· a banquet（正式宴会、宴席）· 🎓#485 smear／🎓#557 frost 里的 spread 是动词"抹开"，不是这一条。
判据一句话：说"一大桌（摆满的）菜" ⇒ a big spread；张罗一大桌 ⇒ put on a spread。
★ 题型判整句："一大桌菜"能落到 a big meal／a feast 一串，词组题又不许给英文提示 ⇒ 整句 ＋ 正向点名。

**怎么发现的**
2026-11-30 学习日 ③ 重答 bank:365（P3 · What are the differences between everyday food and festival food?）S3 · 原话
`like Thanksgiving turkey or a big Chinese New Year spread（学一下）, where people get together …`
她用对了，但自己标「学一下」⇒ §2③ 她点名要学 ⇒ 建号，判 ❌（同 #707 #719 #722 先例）。
判重三步：
　① 目标形式 dedup "spread" ⇒ 🎓#485 smear · 🎓#557 frost（正文里的 spread 是动词"抹"，差在词义和词性）⇒ 否；"a feast" ⇒ 零命中
　② 中文 dedup "一大桌" ⇒ 零命中
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：用对了 `a big Chinese New Year spread`，但词不在手边（自己标学一下）　　目标：同她原句
找法：想说"一大桌菜（摆满）"⇒ a big spread；"张罗一大桌"⇒ put on a spread。

**题面**
"我婆婆过生日，我们在饭店订了一大桌菜。"（"一大桌菜"用 **spread** 说）
★ 目标形式（教练看，⛔ 不进发题稿）：For my mother-in-law's birthday, we booked a big spread at a restaurant.

- 2026-11-30 ❌ 首犯 · 学习日 ③ 重答 bank:365 S3 · 她标「学一下」· 原话 `a big Chinese New Year spread（学一下）`

### 729 · **grab a quick bite**（快速吃点东西、随便吃一口）
类型 词组 ｜ 新建 2026-11-30
状态 连对0 连错1 上次2026-11-30 未毕业 ｜ 题型 整句

**问题是什么**
**grab a quick bite (to eat)** ＝ 抓紧时间随便吃点东西：`I usually just grab a quick bite at my desk.` · `Let's grab a quick bite before the movie.`
一个块里已经有"快"和"随便"，后面⛔ 不用再加 eat fast。
同一格里的邻居（别串）：grab a meal（她 08-24／08-27 自己用过，"吃顿饭"，不强调快）· 🎓#180 eat out（出去下馆子）· grab something to eat（抓点吃的）。
判据一句话：说"赶时间、随便吃一口" ⇒ grab a quick bite。
★ 题型判整句："随便吃一口"能落到 grab something／eat quickly 一串，词组题又不许给英文提示 ⇒ 整句 ＋ 正向点名。

**怎么发现的**
2026-11-30 学习日 ③ 重答 bank:365（P3 · everyday food vs festival food）S1 · 原话
`especially for office workers like me who take ten minutes at lunch to grab some everyday food and eat fast.`
everyday food 是题干里的类别词，不是能 grab 的一样东西；eat fast 又和 ten minutes 重复 ⇒ ⚠️ 更地道的说法是能学的块 grab a quick bite ⇒ §3.2b 建号，判 ❌（同 #632 #720 先例）。
判重三步：
　① 目标形式 dedup "a bite"／"quick bite" ⇒ 🎓#180 eat out（邻居行有 grab a bite out，目标形式是 eat out）· 🎓#595 choke on（历史字样）· #347（历史字样）⇒ 否；"grab a" ⇒ 🎓#180 #206 #233 #576 #694 #347（都只在正文／历史里出现，目标形式各不同）⇒ 否
　② 中文 dedup "随便吃" ⇒ 🎓#566 street vendor（题面里的"随便吃"，考点是 street vendor）⇒ 否
　③ 保留新建（⛔ 建号当天不测）

**我错在哪**
她的：grab some everyday food and eat fast　　更好：grab a quick bite
找法：说"抓紧吃一口"⇒ grab a quick bite 一个块说完；别把题干里的类别词（everyday food）当成吃的东西搬进来。

**题面**
"开会前我只有十五分钟，就在便利店随便吃了一口。"（"随便吃了一口"用 **grab a quick bite** 说）
★ 目标形式（教练看，⛔ 不进发题稿）：I only had fifteen minutes before the meeting, so I grabbed a quick bite at a convenience store.

- 2026-11-30 ❌ 首犯 · 学习日 ③ 重答 bank:365 S1 · ⚠️ 建号 · 原话 `to grab some everyday food and eat fast`

## 迁移说明（2026-08-18）

```
来源      coach/fluency_lab.md 的 B 表 288 行（287 个唯一号）＋ 9 行 📊 事件流（08-09→08-17）
本表      253 条 ＝ 未毕业 164 ＋ 🎓 已毕业 89　｜　methods.md 35 条方法类（不召回）
          ★ 08-19 二次整理：原来分出去的"已毕业"文件（83 条）证明只被读不被用，已删除；
            #173–#253 就是它写回来的 81 条（题面从旧 B 表逐条取回，事件流抄成日志行），
            #54 也从墓碑行还原；G79（同位语·旧账）与 #1 同考点，只在 #1 加了一条备注
拆条      B52（六句补录）按 Q4 拆成 #28–#33；其余一号一条
不迁移    父号 B57/B107/B109/B114/B117/B147/B152/B161/B171/B191/B207/B31（已拆，本身不出题）
          B190/B209（共享判据，不占槽位）· B171※（题面已分给各号）· B105（口语作废，只在写作有效）
          B214（已移入表达库，不出题）
旧账      2026-08-09 之前的记录不在事件流里；标「旧账」的条目连击可能偏低，遇到时按实际重测
```

