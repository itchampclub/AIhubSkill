# AIhubWebUI

เว็บภาษาไทยสำหรับเรียกสกิลทั้งชุดใน AIhubSkill มีโหมด **Quick** สำหรับใช้ค่าเริ่มต้น และ **Advanced** สำหรับเลือก AI, โมเดล, สัดส่วน, ระยะเวลา, ค่า Seed, ลายน้ำ หรือเสียงพากย์ตามชนิดของสกิล

## ติดตั้ง

ใช้ macOS, Linux หรือ Windows ผ่าน WSL2 ต้องมี Node.js 22 ขึ้นไป, Python 3.10 ขึ้นไป, FFmpeg, Pango และ Fontconfig

macOS

```bash
brew install ffmpeg pango fontconfig
brew install --cask font-noto-sans-thai
```

Ubuntu / Debian / WSL2

```bash
sudo apt install ffmpeg pango1.0-tools fontconfig fonts-thai-tlwg python3-venv
```

ติดตั้ง [Noto Sans Thai](https://fonts.google.com/noto/specimen/Noto+Sans+Thai) เพิ่มหากต้องการใช้ฟอนต์นี้ บน macOS ใช้ Thonburi ที่มากับเครื่องได้

ดาวน์โหลดหรือ clone **ทั้ง repo** เพราะเว็บใช้โฟลเดอร์สกิลข้าง ๆ เปิด [เมนูติดตั้ง](../docs/install.md#installer) แล้วเลือก **ติดตั้ง WebUI** และ **เปิด WebUI ที่ติดตั้งแล้ว** หรือเปิด Terminal ที่โฟลเดอร์หลักของ repo แล้วรัน

```bash
python3 install.py webui
python3 install.py start
```

เปิด [http://127.0.0.1:8787](http://127.0.0.1:8787) แล้วไปที่ **ตั้งค่า → ตรวจการติดตั้ง** หากต้องการใช้ Python ตัวอื่น ให้รัน `/path/to/python3 install.py webui` หากพอร์ตชนกับโปรแกรมอื่น ใช้ `PORT=8788 python3 install.py start`

## เลือกสกิลและเริ่มงาน

| งาน | สิ่งที่ต้องใช้ |
| --- | --- |
| เกมสายตา เกมจำคำ ภาพอธิบายสำเร็จรูป และจังหวะเสียง | เรนเดอร์ในเครื่อง เริ่มด้วย **นกตัวไหนไม่ขยับ** ได้โดยไม่ต้องมีบัญชี AI |
| ฮาร์ดดิสก์กับเอสเอสดี หรือหม้อโมก้าพร้อมเสียงพากย์ | ตั้ง Gemini API Key หรือเลือกปิดเสียงพากย์ใน Advanced เพื่อทำฉบับไม่มีเสียงพากย์ |
| ละอองดาว | แนบ PNG, JPG หรือ WebP |
| วงโคจรทำนองเปียโน | เลือกทำนองตัวอย่างหรือแนบ MIDI และตั้งค่า SoundFont |
| เปียโนแป้นนีออน เปียโนทางช้างเผือก หรือเปียโนพร้อมโน้ตเพลง | แนบ MIDI ตั้งค่า SoundFont และติดตั้ง HyperFrames |
| สกิลที่มีป้าย **ใช้ผู้ช่วย AI** | พิมพ์โจทย์ เลือก ChatGPT (Codex), Claude Code หรือ Gemini และติดตั้งเครื่องมือที่สกิลใช้ เช่น HyperFrames |

- **Quick** เลือกสกิล กรอกเฉพาะโจทย์หรือแนบไฟล์ตามที่ขึ้น แล้วกด **สร้างคลิป**
- **Advanced** แสดงตัวเลือกที่สกิลใช้จริง เช่น Seed สำหรับสุ่มซ้ำ ชุดสีของละอองดาว ช่วงเวลาใน MIDI, AI และโมเดล หรือปิดลายน้ำเฉพาะคลิป
- **คิวงาน** เรนเดอร์ทีละงาน เปิดดูหรือดาวน์โหลด MP4 เมื่อเสร็จ งานที่ยังไม่เริ่มหรือกำลังรันกดยกเลิกได้

### คลิปอธิบายพร้อมภาพถ่ายจริง

ฮาร์ดดิสก์/เอสเอสดี หม้อโมก้า สว่านไร้สาย และเครื่องบดพริกไทย มีภาพถ่ายพร้อมเครดิตในคลิปโดยใช้ไฟล์ที่มากับสกิล สำหรับสกิลเล่าเทคโนโลยี/สถานที่ ให้เปิดการเข้าถึงแหล่งข้อมูลใน Advanced หรือแนบภาพที่มีสิทธิ์ใช้เมื่อเลือกโหมดผู้ช่วย AI ถ้ามีภาพที่ต้องการ ระบุลิงก์หน้าภาพ Wikimedia Commons ในโจทย์ได้ โหมดสตอรีบอร์ดจะแทรกภาพเมื่อยืนยันไฟล์และสัญญาอนุญาตจาก Commons ได้ วิดีโอจะใช้แผนภาพเมื่อหาไฟล์ที่ใช้ได้ไม่สำเร็จ

สกิล **เล่าเทคโนโลยี 3D และภาพถ่ายจริง** ใช้ผู้ช่วย AI เพื่อดัดแปลงโมเดลและฉากตามหัวข้อ เลือก Gemini CLI หากใช้ Gemini และติดตั้ง HyperFrames สำหรับเรนเดอร์

## ตั้งค่า

### เชื่อมผู้ช่วย AI ครั้งแรก

ติดตั้งเฉพาะผู้ช่วยที่ต้องการบนเครื่องที่รันเว็บ จากนั้นไปที่ **ตั้งค่า → เชื่อมผู้ช่วย AI** แล้วกด **ทดสอบการเชื่อมต่อ** เพื่อส่งข้อความทดสอบสั้น ๆ เมื่อเชื่อมได้แล้ว เลือกผู้ช่วยใน Quick หรือเลือกโมเดลเพิ่มเติมใน Advanced

| ผู้ช่วย | ตั้งค่าบนเครื่องที่รันเว็บ |
| --- | --- |
| ChatGPT (Codex) | รัน `npm install -g @openai/codex` และ `codex login` แล้วเข้าสู่ระบบด้วยบัญชี ChatGPT [คู่มือ Codex CLI](https://learn.chatgpt.com/docs/cli) |
| Claude Code | ติดตั้งตามคู่มือแล้วรัน `claude auth login` [คู่มือ Claude Code](https://code.claude.com/docs/en/overview) |
| Gemini | บันทึก Gemini API Key เพื่อสร้างสตอรีบอร์ดและเรนเดอร์ด้วยแอนิเมชันในตัว หากต้องการแนบไฟล์หรือให้ผู้ช่วยสร้างฉากตามเทมเพลต ให้ติดตั้ง `npm install -g @google/gemini-cli` แล้วใช้คีย์เดิมหรือเปิด `gemini` เพื่อเข้าสู่ระบบด้วย Google [คู่มือ Gemini API Key](https://ai.google.dev/gemini-api/docs/api-key) · [คู่มือ Gemini CLI](https://geminicli.com/docs/get-started/authentication/) |

งาน AI ใช้โควตาของบัญชีหรือคีย์ที่เลือก โจทย์และไฟล์ที่ผู้ช่วยอ่านอาจถูกส่งไปยังบริการนั้น สำหรับ Gemini บน Linux/WSL2 ให้ตั้งค่า sandbox ของ CLI พร้อมเครื่องมือเรนเดอร์ที่สกิลต้องใช้ [คู่มือ Sandbox ของ Gemini CLI](https://geminicli.com/docs/cli/sandbox/)

บน Mac ชิป Apple Silicon ให้เปิดเวอร์ชัน Node.js แบบ arm64 เพื่อให้ Gemini CLI เริ่ม sandbox ได้ ตรวจด้วย `node -p process.arch` ก่อนเปิดเว็บ

**โหมดสตอรีบอร์ด Gemini** ใช้แอนิเมชันและตัวอักษรที่ตัวเรนเดอร์ในเครื่องรองรับ เลือกได้ใน Advanced เหมาะกับโจทย์ที่ส่งเป็นข้อความ หากเปิดเสียงพากย์ ความยาวคลิปจะยึดเสียงที่สร้างได้จริง ส่วน Gemini CLI เหมาะกับงานที่ต้องใช้เทมเพลตเฉพาะหรือไฟล์แนบ และการรันคำสั่งขึ้นกับสิทธิ์ของ CLI

- **เสียง Gemini** สร้างคีย์ใน [Google AI Studio](https://aistudio.google.com/apikey) แล้วกรอกในหน้าตั้งค่า หรือส่ง `GEMINI_API_KEY` ผ่านสภาพแวดล้อมตอนเปิดเว็บ ระบบใช้ `gemini-2.5-flash-preview-tts` และจัดเวลาฉากตามเสียงพากย์จริง
- **Claude Code บน Linux/WSL2** ต้องให้ sandbox ของ Claude ทำงานได้ ติดตั้ง `bubblewrap` และ `socat` ตามคู่มือของ Claude ส่วนงานที่ต้องเข้าถึงเว็บไซต์ภายนอกให้ตรวจตัวเลือกเครือข่ายและสิทธิ์ของ CLI ด้วย [คู่มือ Sandbox ของ Claude Code](https://code.claude.com/docs/en/sandboxing)
- **เปียโน** ติดตั้ง FluidSynth (`brew install fluid-synth` หรือ `sudo apt install fluidsynth`) แล้วตั้งพาธเต็มของ [Salamander Grand Piano SoundFont](https://freepats.zenvoid.org/Piano/acoustic-grand-piano.html) ที่แตกเป็นไฟล์ `.sf2` ในหน้าตั้งค่า หรือส่ง `PIANO_SOUNDFONT` ผ่านสภาพแวดล้อม ตัวไฟล์เสียงเปียโนแจกแยกจาก repo
- **HyperFrames** สำหรับสกิลเปียโนสามตัวและสกิล AI ที่ใช้เทมเพลต HTML ให้ติดตั้งด้วย `npm install -g hyperframes` แล้วรัน `hyperframes doctor` หากยังไม่มีเบราว์เซอร์สำหรับเรนเดอร์ให้รัน `hyperframes browser ensure` [HyperFrames](https://github.com/heygen-com/hyperframes)
- **ลายน้ำ** ช่องลายน้ำเริ่มต้นว่างเมื่อเริ่มใช้ ใส่ชื่อช่องของคุณเอง หรือเลือกข้อความอื่นใน Advanced ของคลิปนั้น

เว็บเปิดรับเฉพาะการเชื่อมต่อ localhost และใช้สำหรับคนที่รันโปรแกรมบนเครื่องเดียวกัน ค่า settings, คีย์ที่กดบันทึก และงานของคุณเก็บในโฟลเดอร์ `.local/` ใต้ `AIhubWebUI` ซึ่ง Git ข้ามไว้ ถ้าต้องการให้คีย์อยู่นอกไฟล์ settings ให้ใช้ตัวแปรสภาพแวดล้อมแทน ตั้ง `AIHUB_DATA_DIR` เป็นพาธเต็มเพื่อย้ายที่เก็บข้อมูลของเว็บได้ เมื่อปิดเว็บระหว่างเรนเดอร์ ให้เปิดใหม่และส่งงานใหม่จากหน้า **สร้างคลิป**

หากเข้าผ่านชื่อเครื่องบนเครือข่ายส่วนตัว Tailscale แล้วพบ `NXDOMAIN` ให้ตรวจว่าอุปกรณ์ที่เปิดเบราว์เซอร์เชื่อมอยู่ในเครือข่ายเดียวกันและใช้ DNS ของ Tailscale [วิธีตรวจ DNS ของ Tailscale](https://tailscale.com/docs/reference/troubleshooting/resolve-domain-names-failure)

## ตรวจการติดตั้งสำหรับผู้พัฒนา

```bash
npm ci
npm test
```

ชุดทดสอบใช้ข้อมูลตัวอย่างเพื่อตรวจแค็ตตาล็อก การตั้งค่า การตรวจคำขอ คิวงาน และการส่ง MP4 บางช่วง โดยไม่ใช้บัญชี AI
