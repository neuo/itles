# 自然拼读（phonics）— suzy

> 美音。重音规则 → 拼读全部规则。
> **怎么练，唯一真源是 `.claude/skills/phonics-drill/SKILL.md`**（流程、规则池、出题、复核、禁令）。本文件只是目录的地图。
> 进场说「自然拼读」或「开始第 N 次」。现在到哪了：`node phonics/app/cli.js status`。

## 文件

| 文件 | 角色 |
|---|---|
| `rules.md` | 课表 + 规则正文。教练手写 |
| `data/sessions/NNN.json` | 每次练习一份：题目 + 教练复核。教练手写 |
| `data/answers/NNN.json` | 她的作答。网页提交时写；对话里作答时教练写 |
| `data/bank.json` | 加练题库。教练手写，每个错选项带一句错因 |
| `data/answers/drill.json` | 加练的作答。网页一题一条往后追加 |
| `data/pool.json` | 规则池。`cli.js settle` 算出来的，不手改 |
| `app/` | 网页（练习 · 加练 · 规则 · 错题 · 发音 · 记录）+ 工具（`cli.js` 状态/校验/结算 · `test.js` 回归测试）。本地 node，无依赖，需 espeak-ng。后台常驻：`phonics/app/service.sh install`（另有 status · restart · log · uninstall）→ http://localhost:4310 |
| `02_method.md` | 为什么这么学：原则的理由、规则覆盖率的背景数据 |
| `01_my_situation.md` | 建线时的事实底稿：她的自述 + 旧测试的原始作答 |
| `baseline_2026-11-14.md` | 美音基线测试：假词 42 + 重音 24 的逐题批改和按规则族统计。她的弱项在这里 |
| `_source/chat-export_2026-11-14.md` | 旧聊天记录原件。⛔ 结论作废，只当事实出处查 |

## 建线时定下的事（2026-11-14）

- 美音；旧聊天记录只取事实，里面的诊断、4 周方案、英音默认值不采纳。
- 音标用 Oxford Learner's Dictionaries 的美音写法；她会认不会打。押韵词、锚词表两种作答方式她都嫌别扭。
- 顺序：重音 → 拼读全部规则（包括基线答对的，因为她没学过规则）。两个方向都练。
- 节奏按练习次数计，不按日期。
- 网页只是工具和界面：在网页或对话里作答都一样，判定以教练复核为准。

## 本机美音对比试听

打开 [发音 → 对比试听](http://localhost:4310/#/audio/compare)。对比页保留固定样本。音标表单音沿用 eSpeak NG。单词优先美音真人录音，其次本机 Kokoro（af_heart），模型不可用时退回 eSpeak NG。假词、指定读音的多音词及错音对比按题目音标合成。

在项目根目录运行以下命令即可重建样本。模型、音色、运行环境和音频均保存在用户目录，网页运行时无需联网。

```sh
D="$HOME/Library/Application Support/phonics/kokoro"
mkdir -p "$D"
uv venv --python 3.11 "$D/venv"
uv pip install --python "$D/venv/bin/python" onnxruntime==1.32.0 numpy==2.4.6
base=https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main
curl -fL "$base/onnx/model_quantized.onnx" -o "$D/model_quantized.onnx"
curl -fL "$base/voices/af_heart.bin" -o "$D/af_heart.bin"
curl -fL https://huggingface.co/hexgrad/Kokoro-82M/resolve/main/config.json -o "$D/kokoro.json"
"$D/venv/bin/python" phonics/app/kokoro.py
```
