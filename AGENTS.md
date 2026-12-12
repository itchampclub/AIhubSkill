# AIhubSkill onboarding for AI assistants

When a user shares [this repository URL](https://github.com/itchampclub/AIhubSkill) to explore or use AIhubSkill, ask in their language before installing anything:

> ต้องการแบบไหนครับ — (1) ให้ช่วยเลือกและลองใช้สกิลในแชต (2) ติดตั้งเฉพาะสกิล หรือ (3) ติดตั้งสกิลพร้อม AIhubWebUI?

Use phrasing appropriate to the user's language. If they already picked a mode, continue with it. If they want just the WebUI, it can use the included skills directly. When they have a topic, recommend relevant skills from the [README](README.md) and the [full catalog](.agents/skills/). Use the confirmed target environment and only ask for choices you cannot infer.

## Use a skill in this conversation

Read `.agents/skills/<skill-id>/SKILL.md` and the referenced files needed for the task. Follow that workflow for this conversation. Report which skill you used. This mode does not change any files merely to load a skill. If rendering requires tools you lack, help with the parts you can produce, such as a script or storyboard.

## Install in the user's workspace

Use this path only if you can run commands and write to the user's intended workspace or machine. Confirm the agent, scope and selected skill IDs. Prefer the project scope unless the user wants global installation. Read [the installer](install.py), [platform instructions](docs/install.md) and the selected skill files before executing anything from the repository.

Use the GitHub checkout or source ZIP and keep the repository folder separate from the target project. Run the following from the source folder. Replace the project path and skill ID with the confirmed values.

```sh
python3 install.py list
python3 install.py install codex --project "/path/to/project" --skill stardust-particle-image
```

Agent IDs are `codex`, `claude` (Claude Code), `gemini` (Gemini CLI), `antigravity`, `cursor` and `copilot`. Repeat `--skill` for multiple skills. Omit it only when the user explicitly wants all skills. Use `--user` only for global scope. On native Windows use `py -3` if available. Verify the installed `SKILL.md` at each path reported by the installer. Report the covered scope and any existing copies or missing prerequisites. Reload the agent's skill list or start a new session where required by that app.

## Add AIhubWebUI

Read [WebUI setup](AIhubWebUI/README.md) first. Keep the whole source folder together because the WebUI reads its adjacent skill catalog. Install in the intended environment using `python3 install.py webui`. This runs the project's locked npm setup and creates a local Python virtual environment. Check the documented rendering tools and handle missing dependencies with the permissions and package manager available on that machine. Ask for any required system permission through the host's normal approval flow.

If the user wants the web app running, use `python3 install.py start` and verify that `http://127.0.0.1:8787/api/catalog` responds (adjust for `PORT`). Report the browser URL only after checking where the web server is running. Provider sign-in and keys use the app's normal secure flow.

## Browser-only or remote AI

If the user wants installation but your environment cannot reach their machine, explain that boundary. Offer to use the skill in the conversation, or prepare the selected skill ZIPs using `python3 install.py zip --output dist --skill <skill-id>` when tools are available. Follow the host's documented import flow and report whether you prepared or actually imported the ZIP. For self-service, link to the [installer menu](docs/install.md#installer) and the [web app import instructions](docs/install.md#ใช้บนเว็บ).
