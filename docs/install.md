# ติดตั้ง AIhubSkill / Install AIhubSkill (TH · EN)

> 🌐 รองรับการสร้างวิดีโอทั้ง **ภาษาไทย (TH)** และ **ภาษาอังกฤษ (EN)** • Supports **Thai (TH)** & **English (EN)** video generation across all 67 skills and AIhubWebUI.

**ไทย:** ส่ง [ลิงก์ repo](https://github.com/itchampclub/AIhubSkill) ให้ผู้ช่วย AI ที่อ่าน GitHub ได้ แล้วให้เปิด [คู่มือสำหรับผู้ช่วย AI](../AGENTS.md) ตัวช่วยที่เข้าถึงเครื่องหรือโปรเจกต์ของคุณสามารถรันตัวติดตั้งให้ได้ ส่วนแชตบนเว็บที่เข้าถึงเครื่องไม่ได้ใช้สกิลในแชตหรือเตรียม ZIP สำหรับอัปโหลดได้ตามที่แอปรองรับ

**English:** Share [this repository link](https://github.com/itchampclub/AIhubSkill) with your AI assistant and point it to [AGENTS.md](../AGENTS.md), or run `python3 install.py` locally (`Install.command` on macOS, `Install.cmd` on Windows) to install skills or launch the bilingual **AIhubWebUI** (`python3 install.py webui && python3 install.py start`).

<a id="installer"></a>

## ตัวติดตั้งแบบเมนู

[ดาวน์โหลดชุดติดตั้ง ZIP](https://github.com/itchampclub/AIhubSkill/archive/refs/heads/main.zip) แล้วแตกทั้งโฟลเดอร์ หรือ clone จากเมนู **Code** ต้องมี [Python](https://www.python.org/downloads/) 3.9 ขึ้นไปสำหรับสกิล

- **macOS** ดับเบิลคลิก `Install.command` หรือเปิด Terminal ในโฟลเดอร์ที่แตกแล้วรัน `python3 install.py`
- **Windows** ดับเบิลคลิก `Install.cmd` หรือรัน `py -3 install.py` สำหรับติดตั้งและสร้าง ZIP สกิล หากต้องการ WebUI ให้ใช้ Linux ผ่าน WSL2
- **Linux หรือ WSL2** เปิด Terminal ในโฟลเดอร์ที่มี `install.py` แล้วรัน `python3 install.py`

เมนูให้เลือกติดตั้งสกิลตาม AI ที่ใช้ ติดตั้ง WebUI ติดตั้งทั้งสองอย่าง สร้าง ZIP ในโฟลเดอร์ `dist` หรือเปิด WebUI ที่ติดตั้งแล้ว การตั้งค่า WebUI ต้องมี Python 3.10 ขึ้นไปและ Node.js 22 ขึ้นไป ส่วน FFmpeg และเครื่องมือเรนเดอร์อื่นดูจาก [คู่มือ AIhubWebUI](../AIhubWebUI/README.md) การติดตั้งสกิลอย่างเดียวไม่ต้องมี Node.js

## ติดตั้งบนเครื่อง

```bash
python3 install.py list
python3 install.py install codex --project "/path/to/project" --skill stardust-particle-image
```

เปลี่ยน `codex` เป็นคำสั่งในตาราง หากต้องการติดตั้งทั้งชุดให้เอา `--skill stardust-particle-image` ออก หากต้องการติดตั้งสำหรับบัญชีบนเครื่องให้ใช้ `--user` แทน `--project /path/to/project` โปรแกรมจะหยุดเมื่อพบสกิลชื่อเดียวกันที่ปลายทาง

| แอป | คำสั่งในตัวติดตั้ง | โฟลเดอร์ในโปรเจกต์ | วิธีเรียก |
| --- | --- | --- | --- |
| OpenAI Codex | `codex` | `.agents/skills/` | พิมพ์ `$stardust-particle-image` หรือระบุชื่อในโจทย์ |
| Claude Code | `claude` | `.claude/skills/` | พิมพ์ `/stardust-particle-image` หรือระบุชื่อในโจทย์ |
| Google Gemini CLI | `gemini` | `.gemini/skills/` | ตรวจด้วย `/skills list` แล้วระบุชื่อในโจทย์ |
| Google Antigravity | `antigravity` | `.agents/skills/` | พิมพ์ `/stardust-particle-image` หรือระบุชื่อในโจทย์ |
| Cursor | `cursor` | `.cursor/skills/` | ระบุชื่อสกิลใน Agent |
| GitHub Copilot | `copilot` | `.github/skills/` | ระบุชื่อสกิลใน Agent ที่รองรับ Agent Skills |

หากเปิด repo นี้เป็นโปรเจกต์โดยตรง Codex, Gemini CLI และ Antigravity สามารถค้นหาสกิลใน `.agents/skills/` ได้ สำหรับติดตั้งเอง ให้คัดลอกทั้งโฟลเดอร์ของสกิลตามตาราง แล้วเปิดเซสชันใหม่ บน Windows ใช้ `py -3` แทน `python3` ได้หากติดตั้ง Python Launcher

คู่มือทางการ [Codex](https://learn.chatgpt.com/docs/build-skills) · [Claude Code](https://code.claude.com/docs/en/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/) · [Antigravity](https://antigravity.google/docs/skills/) · [Cursor](https://cursor.com/blog/agent-best-practices) · [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)

## ใช้บนเว็บ

**Claude.ai** สร้าง ZIP แยกต่อสกิลด้วยคำสั่งด้านล่าง เปิดความสามารถสร้างและแก้ไขไฟล์ตามที่บัญชีรองรับ จากนั้นเข้า **Customize → Skills** และใช้เมนูอัปโหลดสกิล ZIP มีโฟลเดอร์ของสกิลอยู่ที่ชั้นบนสุด ดู [คู่มือ Claude.ai](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)

```bash
python3 install.py zip --output dist --skill stardust-particle-image
```

**ChatGPT** หากบัญชีมีหน้า **Plugins → Skills** ให้เลือก **Add → Upload from your computer** และเลือกแพ็กเกจของสกิลตามชนิดไฟล์ที่หน้าจอรองรับ หรือสร้างผ่านตัวแก้ไขแล้วนำเนื้อหาจาก `SKILL.md` ไปใส่ ฟีเจอร์นี้ขึ้นอยู่กับแพ็กเกจและการตั้งค่าของเวิร์กสเปซ ดู [คู่มือ ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

**แชตทั่วไป** แนบหรือวางเนื้อหา `SKILL.md` พร้อมไฟล์ใน `references/` หรือ `assets/` ที่โจทย์ต้องใช้ แล้วบอกให้ AI ทำตามขั้นตอน วิธีนี้เหมาะกับการทำสคริปต์ สตอรีบอร์ด และโค้ด การสร้าง MP4 ต้องใช้สภาพแวดล้อมที่รันเครื่องมือด้านล่างได้

## เครื่องมือสำหรับเรนเดอร์

- ติดตั้ง [FFmpeg](https://ffmpeg.org/download.html) เพื่อเข้ารหัส MP4 และตรวจไฟล์ด้วย `ffprobe` บน macOS ใช้ `brew install ffmpeg` ได้
- สำหรับสกิลที่ใช้ [HyperFrames](https://github.com/heygen-com/hyperframes) ให้ติดตั้ง Node.js ตามที่ HyperFrames ระบุ แล้วรัน `npx hyperframes doctor` หากขาดเบราว์เซอร์สำหรับเรนเดอร์ให้ใช้ `npx hyperframes browser ensure`
- สำหรับ Stardust และ Orbit ใช้ `python3 -m pip install opencv-python-headless numpy pillow` ใน virtual environment สกิลเปียโนหรือ MIDI ต้องเพิ่ม `mido` ส่วนสกิล ASCII และสคริปต์เสียงบางตัวต้องใช้ `scipy`
- ข้อความภาษาไทยบน Stardust และ Orbit ใช้ Pango, Fontconfig และฟอนต์ไทยเช่นเดียวกับเกมสายตา
- สำหรับเปียโน ติดตั้ง [FluidSynth](https://www.fluidsynth.org/) แล้วดาวน์โหลด [Salamander Grand Piano .sf2](https://freepats.zenvoid.org/Piano/acoustic-grand-piano.html) ตั้งค่า `PIANO_SOUNDFONT` ให้ชี้ไปที่ไฟล์ที่แตกแล้ว
- สำหรับเกมสายตาและคลิปภาษาไทยชุดใหม่ ให้ติดตั้ง Pango (`pango-view`), Fontconfig, Pillow, NumPy และฟอนต์ Noto Sans Thai หรือ Thonburi เกมหาจุดสีต่างใช้ scikit-image เพิ่ม ตั้ง `REEL_THAI_FONT` เป็นชื่อฟอนต์ได้
- สำหรับสกิลเล่าเรื่องที่ใช้เสียงพากย์ ตั้ง `GEMINI_API_KEY` ของคุณในสภาพแวดล้อมที่ทำงาน แล้วใช้ Gemini TTS ตามรุ่นที่สกิลระบุ การเลือก Claude หรือ Codex เพื่อทำวิดีโอแยกจากการเลือกบริการสร้างเสียง

ลองเรนเดอร์ Stardust จากรูปของคุณในโฟลเดอร์ repo

```bash
python3 .agents/skills/stardust-particle-image/scripts/render_particle_image.py \
  --image "photo.jpg" --output "stardust.mp4" --aspect 16:9
```

<a id="watermark"></a>

## ตั้งลายน้ำของคุณ

**สั่งผ่าน AI** ใส่ `ใส่ลายน้ำ @ชื่อช่องของคุณ` ในข้อความสั่งงาน หรือระบุ `ไม่ใส่ลายน้ำ` สำหรับคลิปที่ต้องการปิดลายน้ำ

**เรนเดอร์ผ่านสคริปต์** ใส่ `--handle` ต่อท้ายคำสั่งเพื่อกำหนดลายน้ำเฉพาะคลิป เช่น

```bash
python3 .agents/skills/stardust-particle-image/scripts/render_particle_image.py \
  --image "photo.jpg" --output "stardust.mp4" --handle "@mychannel"
```

ถ้าต้องการใช้ชื่อเดียวกันกับหลายคลิป ให้ตั้ง `VIDEO_HANDLE` ใน Terminal ก่อนรันสคริปต์

- macOS/Linux ใช้ `export VIDEO_HANDLE="@mychannel"`
- Windows PowerShell ใช้ `$env:VIDEO_HANDLE = "@mychannel"`

`--handle` มีผลเหนือ `VIDEO_HANDLE` ใช้ `--handle ""` ใน Bash หรือ Zsh หรือใช้ `--handle=` เพื่อปิดลายน้ำเฉพาะคลิป เมื่อไม่ได้ตั้งทั้งสองอย่าง สคริปต์จะเรนเดอร์โดยไม่มีลายน้ำ สำหรับสกิลที่ใช้เทมเพลต HTML โดยตรง ให้ใส่ชื่อใน `CONFIG.handle` ในไฟล์ที่คัดลอกมาทำงาน หรือปล่อยเป็นข้อความว่าง

## ถ้าสกิลไม่ขึ้นหรือเรนเดอร์ไม่ได้

- ตรวจว่า `SKILL.md` อยู่ใต้โฟลเดอร์ชื่อสกิลหนึ่งชั้น และเปิดเซสชันใหม่
- ถ้า Python หา `cv2` ไม่เจอ ให้ติดตั้งแพ็กเกจด้วย Python ตัวเดียวกับที่ใช้รัน
- สำหรับเว็บที่เรียกเครื่องมือไม่ได้ ให้สร้างไฟล์โปรเจกต์บนเว็บแล้วดาวน์โหลดมารันบนเครื่องที่ติดตั้งเครื่องมือไว้
