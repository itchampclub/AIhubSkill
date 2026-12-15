# AIhubSkill Onboarding for AI Assistants (คู่มือสำหรับผู้ช่วย AI • TH / EN)

AIhubSkill supports **Bilingual Video Creation (`TH` / `EN`)** across all **67 skills** and **AIhubWebUI**.

When a user shares [this repository URL](https://github.com/itchampclub/AIhubSkill) to explore or use AIhubSkill, reply in the user's language (`TH` or `EN`) and ask before installing anything:

- **Thai:**
  > ต้องการแบบไหน — (1) ให้ช่วยเลือกและลองใช้สกิลในแชต (2) ติดตั้งเฉพาะสกิล หรือ (3) ติดตั้งสกิลพร้อม AIhubWebUI? และต้องการทำคลิปเป็น **ภาษาไทย (TH)** หรือ **ภาษาอังกฤษ (EN)**?
- **English:**
  > How would you like to get started — (1) pick and run a skill directly in chat, (2) install specific skills, or (3) install skills together with AIhubWebUI? Also let me know whether you want the video in **Thai (TH)** or **English (EN)**.

If they already picked a mode or language, continue directly. When they share a topic, recommend matching skills from [README.md](README.md) (Thai), [README.en.md](README.en.md) (English), and the [full catalog](.agents/skills/).

## Language Policy (นโยบาย 2 ภาษา TH / EN)

- Every skill supports generating videos in **Thai (`TH`)** or **English (`EN`)** based on the user's request or the `language` selector in `AIhubWebUI`.
- **Voiceover:** Always use **Gemini 2.5 Flash TTS** (`gemini-2.5-flash-preview-tts`, default temperature, natural `1.0x` speed, one continuous pass) in the chosen language. In Thai (`TH`), keep neutral phrasing (avoid `ครับ`, `คะ`, `ค่ะ` unless explicitly requested).
- **Typography & Watermark:** Use **Noto Sans Thai** for Thai text and clean sans-serif for English. Leave the watermark blank by default unless the user specifies one, and never display raw `00:00` timestamps.

## Use a Skill in This Conversation (ลองใช้ในแชต)

Read `.agents/skills/<skill-id>/SKILL.md` and the referenced files needed for the task. Follow that workflow for the requested language (`TH` or `EN`). Report which skill you used. This mode does not change any repository files merely to load a skill.

## Install in the User's Workspace (ติดตั้งในเครื่อง)

Use this path only if you can run commands and write to the user's intended workspace. Confirm the agent, scope, and selected skill IDs. Prefer project scope unless the user asks for global scope. Read [install.py](install.py) and [docs/install.md](docs/install.md) first.

```sh
python3 install.py list
python3 install.py install codex --project "/path/to/project" --skill photo-compare-guide-reel
```

Agent IDs: `codex`, `claude` (Claude Code), `gemini` (Gemini CLI), `antigravity`, `cursor`, and `copilot`. Repeat `--skill` for multiple skills; omit it only when installing all skills. Use `--user` only for global scope.

## Add AIhubWebUI (ติดตั้งเว็บสตูดิโอ 2 ภาษา)

Read [AIhubWebUI/README.md](AIhubWebUI/README.md) first. Keep the whole repository folder together so the WebUI reads its adjacent `.agents/skills/` catalog and `docs/previews/` thumbnails.

```sh
python3 install.py webui
python3 install.py start
```

Verify `http://127.0.0.1:8787/api/catalog` responds (adjust for `PORT`). The WebUI provides an instant **TH | EN** interface toggle and a **Video Output Language (`TH` / `EN`)** selector.

## Browser-Only or Remote AI

If your environment cannot access the user's machine, explain that boundary and offer to run the workflow directly in chat or export portable skill ZIPs via `python3 install.py zip --output dist --skill <skill-id>`. Link to [docs/install.md](docs/install.md).
