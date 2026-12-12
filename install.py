#!/usr/bin/env python3
"""Interactive and non-interactive setup for AIhubSkill."""

import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys

from scripts import manage_skills


ROOT = Path(__file__).resolve().parent
WEBUI = ROOT / "AIhubWebUI"
SKILL_COMMANDS = ("list", "install", "zip")


def webui_requirements(action):
    if sys.platform not in ("darwin", "linux"):
        raise RuntimeError("AIhubWebUI requires macOS, Linux or Windows with WSL2. Run the installer inside WSL2.")
    if action == "webui" and sys.version_info < (3, 10):
        raise RuntimeError("AIhubWebUI requires Python 3.10 or newer.")
    node, npm = (shutil.which(command) for command in ("node", "npm"))
    if not node or not npm:
        raise RuntimeError("Install Node.js 22 or newer with npm from https://nodejs.org/.")
    version = subprocess.check_output([node, "-p", "process.versions.node"], text=True).strip()
    if int(version.split(".")[0]) < 22:
        raise RuntimeError(f"AIhubWebUI requires Node.js 22 or newer (found {version}).")
    return npm


def webui(action, npm):
    if action == "start":
        if not (WEBUI / ".venv/bin/python").is_file():
            raise RuntimeError("Run the webui setup first (menu option 2).")
        return subprocess.call([npm, "start"], cwd=WEBUI)

    environment = {**os.environ, "PYTHON": sys.executable}
    subprocess.run([npm, "ci"], cwd=WEBUI, check=True)
    subprocess.run([npm, "run", "setup"], cwd=WEBUI, env=environment, check=True)
    missing = [tool for tool in ("ffmpeg", "ffprobe", "pango-view", "fc-match") if not shutil.which(tool)]
    if missing:
        print(f"Missing rendering tools: {', '.join(missing)}. See AIhubWebUI/README.md.")
    print("WebUI setup complete. Run the start command (menu option 5), then open http://127.0.0.1:8787.")
    return 0


def ask_choice(prompt, options):
    choices = {str(number): label for number, label in enumerate(options, start=1)}
    while True:
        for number, label in choices.items():
            print(f"  {number}. {label}")
        answer = input(f"{prompt} [1-{len(choices)} / 0 ยกเลิก]: ").strip()
        if answer == "0":
            raise KeyboardInterrupt
        if answer in choices:
            return choices[answer]
        print("กรุณาเลือกหมายเลขจากเมนู")


def skill_selection():
    print("เลือกจากชื่อสกิลต่อไปนี้")
    manage_skills.main(["list"])
    while True:
        choice = input("ชื่อสกิล (คั่นด้วยจุลภาค) หรือ all สำหรับทั้งชุด [0 ยกเลิก]: ").strip()
        if choice == "0":
            raise KeyboardInterrupt
        if choice == "all":
            return []
        names = [name.strip() for name in choice.split(",")]
        if all(names):
            return [argument for name in names for argument in ("--skill", name)]
        print("กรุณาระบุชื่อสกิลหรือพิมพ์ all")


def interactive():
    skills, web, both, package, start = modes = (
        "ติดตั้งสกิล", "ติดตั้ง WebUI", "ติดตั้งสกิลและ WebUI",
        "สร้าง ZIP สำหรับอัปโหลดสกิล", "เปิด WebUI ที่ติดตั้งแล้ว",
    )
    mode = ask_choice("เลือกงาน", modes)
    action = "start" if mode == start else "webui"
    npm = webui_requirements(action) if mode in (web, both, start) else None
    if mode in (skills, both):
        agent = ask_choice("เลือก AI ที่ใช้", manage_skills.PROJECT_FOLDERS)
        scope = ask_choice("เลือกปลายทาง", ("เฉพาะโปรเจกต์", "ทุกโปรเจกต์ของบัญชีนี้"))
        if scope == "เฉพาะโปรเจกต์":
            project = input(f"โฟลเดอร์โปรเจกต์ [{Path.cwd()}]: ").strip() or str(Path.cwd())
            destination = ["--project", project]
        else:
            destination = ["--user"]
        manage_skills.main(["install", agent, *destination, *skill_selection()])
    elif mode == package:
        manage_skills.main(["zip", "--output", str(ROOT / "dist"), *skill_selection()])
    if npm:
        return webui(action, npm)
    return 0


def main():
    if sys.version_info < (3, 9):
        raise RuntimeError("AIhubSkill requires Python 3.9 or newer.")
    arguments = sys.argv[1:]
    if arguments and arguments[0] in SKILL_COMMANDS:
        manage_skills.main(arguments)
        return 0
    parser = argparse.ArgumentParser(description=__doc__, epilog=(
        "Commands for skills: list, install, zip. Use a command followed by --help for details. "
        "Run without arguments to open the menu."
    ))
    parser.add_argument("action", nargs="?", choices=("webui", "start"))
    action = parser.parse_args(arguments).action
    return webui(action, webui_requirements(action)) if action else interactive()


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (EOFError, KeyboardInterrupt):
        sys.exit(130)
    except (OSError, RuntimeError, subprocess.SubprocessError) as error:
        print(f"AIhubSkill: {error}", file=sys.stderr)
        sys.exit(1)
