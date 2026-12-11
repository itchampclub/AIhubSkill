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

ดาวน์โหลดหรือ clone **ทั้ง repo** เพราะเว็บใช้โฟลเดอร์สกิลข้าง ๆ เปิด Terminal ที่โฟลเดอร์หลักของ repo แล้วรัน

```bash
cd AIhubWebUI
npm ci
npm run setup
npm start
```

เปิด [http://127.0.0.1:8787](http://127.0.0.1:8787) แล้วไปที่ **ตั้งค่า → ตรวจการติดตั้ง** หากต้องการให้ setup ใช้ Python ตัวที่ระบุเอง ให้รัน `PYTHON=/path/to/python3 npm run setup` หากพอร์ตชนกับโปรแกรมอื่น ใช้ `PORT=8788 npm start`

## เลือกสกิลและเริ่มงาน

| งาน | สิ่งที่ต้องใช้ |
| --- | --- |
| เกมสายตา เกมจำคำ ภาพอธิบายสำเร็จรูป และจังหวะเสียง | เรนเดอร์ในเครื่อง เริ่มด้วย **นกตัวไหนไม่ขยับ** ได้โดยไม่ต้องมีบัญชี AI |
| ฮาร์ดดิสก์กับเอสเอสดี หรือหม้อโมก้าพร้อมเสียงพากย์ | ตั้ง Gemini API Key หรือเลือกปิดเสียงพากย์ใน Advanced เพื่อทำฉบับไม่มีเสียงพากย์ |
| ละอองดาว | แนบ PNG, JPG หรือ WebP |
| วงโคจรทำนองเปียโน | เลือกทำนองตัวอย่างหรือแนบ MIDI และตั้งค่า SoundFont |
| เปียโนแป้นนีออน เปียโนทางช้างเผือก หรือเปียโนพร้อมโน้ตเพลง | แนบ MIDI ตั้งค่า SoundFont และติดตั้ง HyperFrames |
| สกิลที่มีป้าย **ใช้ผู้ช่วย AI** | พิมพ์โจทย์ ตั้ง Codex หรือ Claude Code และเข้าสู่ระบบผ่าน Terminal ติดตั้งเครื่องมือที่สกิลเลือกใช้ เช่น HyperFrames |

- **Quick** เลือกสกิล กรอกเฉพาะโจทย์หรือแนบไฟล์ตามที่ขึ้น แล้วกด **สร้างคลิป**
- **Advanced** แสดงตัวเลือกที่สกิลใช้จริง เช่น Seed สำหรับสุ่มซ้ำ ชุดสีของละอองดาว ช่วงเวลาใน MIDI, AI และโมเดล หรือปิดลายน้ำเฉพาะคลิป
- **คิวงาน** เรนเดอร์ทีละงาน เปิดดูหรือดาวน์โหลด MP4 เมื่อเสร็จ งานที่ยังไม่เริ่มหรือกำลังรันกดยกเลิกได้

## ตั้งค่า

- **เสียง Gemini** สร้างคีย์ใน [Google AI Studio](https://aistudio.google.com/apikey) แล้วกรอกในหน้าตั้งค่า หรือส่ง `GEMINI_API_KEY` ผ่านสภาพแวดล้อมตอนเปิดเว็บ ระบบใช้ `gemini-2.5-flash-preview-tts` และจัดเวลาฉากตามเสียงพากย์จริง
- **Codex และ Claude Code** ติดตั้ง CLI รุ่นปัจจุบันแล้วใช้ `codex login` หรือ `claude auth login` ตามตัวที่เลือก เว็บใช้การเข้าสู่ระบบของ CLI และเปิดให้เลือกโมเดลเฉพาะงานได้ งาน AI จะใช้โควตาบัญชี และโจทย์กับไฟล์ที่ผู้ช่วยอ่านอาจถูกส่งไปยังบริการที่เลือก เช็กการล็อกอินก่อนเริ่มงานยาว [คู่มือ Codex CLI](https://learn.chatgpt.com/docs/cli) · [คู่มือ Claude Code](https://code.claude.com/docs/en/overview)
- **Claude Code บน Linux/WSL2** ต้องให้ sandbox ของ Claude ทำงานได้ ติดตั้ง `bubblewrap` และ `socat` ตามคู่มือของ Claude ส่วนงานที่ต้องเข้าถึงเว็บไซต์ภายนอกให้ตรวจตัวเลือกเครือข่ายและสิทธิ์ของ CLI ด้วย [คู่มือ Sandbox ของ Claude Code](https://code.claude.com/docs/en/sandboxing)
- **เปียโน** ติดตั้ง FluidSynth (`brew install fluid-synth` หรือ `sudo apt install fluidsynth`) แล้วตั้งพาธเต็มของ [Salamander Grand Piano SoundFont](https://freepats.zenvoid.org/Piano/acoustic-grand-piano.html) ที่แตกเป็นไฟล์ `.sf2` ในหน้าตั้งค่า หรือส่ง `PIANO_SOUNDFONT` ผ่านสภาพแวดล้อม ตัวไฟล์เสียงเปียโนแจกแยกจาก repo
- **HyperFrames** สำหรับสกิลเปียโนสามตัวและสกิล AI ที่ใช้เทมเพลต HTML ให้ติดตั้งด้วย `npm install -g hyperframes` แล้วรัน `hyperframes doctor` หากยังไม่มีเบราว์เซอร์สำหรับเรนเดอร์ให้รัน `hyperframes browser ensure` [HyperFrames](https://github.com/heygen-com/hyperframes)
- **ลายน้ำ** ช่องลายน้ำเริ่มต้นว่างเมื่อเริ่มใช้ ใส่ชื่อช่องของคุณเอง หรือเลือกข้อความอื่นใน Advanced ของคลิปนั้น

เว็บเปิดรับเฉพาะการเชื่อมต่อ localhost และใช้สำหรับคนที่รันโปรแกรมบนเครื่องเดียวกัน ค่า settings, คีย์ที่กดบันทึก และงานของคุณเก็บในโฟลเดอร์ `.local/` ใต้ `AIhubWebUI` ซึ่ง Git ข้ามไว้ ถ้าต้องการให้คีย์อยู่นอกไฟล์ settings ให้ใช้ตัวแปรสภาพแวดล้อมแทน ตั้ง `AIHUB_DATA_DIR` เป็นพาธเต็มเพื่อย้ายที่เก็บข้อมูลของเว็บได้ เมื่อปิดเว็บระหว่างเรนเดอร์ ให้เปิดใหม่และส่งงานใหม่จากหน้า **สร้างคลิป**

## ตรวจการติดตั้งสำหรับผู้พัฒนา

```bash
npm ci
npm test
```

ชุดทดสอบใช้ข้อมูลตัวอย่างเพื่อตรวจแค็ตตาล็อก การตั้งค่า การตรวจคำขอ คิวงาน และการส่ง MP4 บางช่วง โดยไม่ใช้บัญชี AI
