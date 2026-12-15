# AIhubWebUI (สตูดิโอวิดีโอ 2 ภาษา • Bilingual Video Studio TH / EN)

**ไทย:** หน้าเว็บสตูดิโอในเครื่องสำหรับเรียกใช้สกิลทั้ง 67 ตัวใน AIhubSkill มีปุ่มสลับภาษา UI (**ไทย | EN**), ตัวเลือกภาษาคลิป (**TH / EN**), แกลเลอรีภาพตัวอย่างทุกสกิล, โหมด **Quick** และ **Advanced**, คิวงาน และดาวน์โหลด MP4

**English:** Modern local browser studio for all 67 AIhubSkill video skills. Features an instant **TH | EN** interface toggle, a **Video Output Language (`TH` / `EN`)** selector, live 9:16 preview thumbnails on every skill card, **Quick** & **Advanced** modes, render queue, and one-click MP4 downloads.

## ภาพตัวอย่างหน้าจอ / Interface Previews (TH & EN)

### ภาษาไทย (Thai UI)

![AIhubWebUI ภาษาไทย (TH)](../docs/webui/webui-th.png)

### English UI

![AIhubWebUI English Interface (EN)](../docs/webui/webui-en.png)

## ติดตั้งและเริ่มใช้งาน / Install & Run

Requires **Node.js 22+**, **Python 3.10+**, **FFmpeg**, **Pango**, and **Fontconfig** (macOS, Linux, or Windows WSL2).

```bash
# macOS
brew install ffmpeg pango fontconfig
brew install --cask font-noto-sans-thai

# Ubuntu / Debian / WSL2
sudo apt install ffmpeg pango1.0-tools fontconfig fonts-thai-tlwg python3-venv
```

Clone or unzip the full `AIhubSkill` repository (so `AIhubWebUI` can read `.agents/skills/` and `docs/previews/`), then run:

```bash
python3 install.py webui
python3 install.py start
```

Open [http://127.0.0.1:8787](http://127.0.0.1:8787) and click **Settings / ตั้งค่า → Check Installation / ตรวจการติดตั้ง**. Use `PORT=8788 python3 install.py start` if port 8787 is already in use.

## ฟีเจอร์หลัก / Key Features

- **Instant Bilingual UI (`ไทย | EN`):** Switch the entire interface between Thai and English at any time in the top bar.
- **Video Output Language (`TH` / `EN`):** Pick Thai or English right inside the Quick composer panel for AI & narrated skills — passed directly to the AI agent, Gemini storyboard generator, and Gemini 2.5 Flash TTS voiceover.
- **Visual Skill Gallery:** Every card displays a uniform `360×640` preview thumbnail, category counts, and live search across both Thai and English titles/descriptions.
- **AI Providers:** Supports **Gemini** (API Key built-in storyboard or Gemini CLI), **ChatGPT (Codex)** (`npm install -g @openai/codex` + `codex login`), and **Claude Code** (`claude auth login`).
- **Privacy First:** Listens only on `127.0.0.1`. Settings, saved keys, and rendered jobs stay locally under `AIhubWebUI/.local/` (gitignored).

## Developer Tests / ตรวจระบบสำหรับผู้พัฒนา

```bash
npm ci
npm test
```
