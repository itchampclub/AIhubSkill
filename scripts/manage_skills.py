"""Install selected AIhubSkill folders or build one upload ZIP per skill."""

import argparse
from pathlib import Path
import shutil
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / ".agents" / "skills"
NOTICES = {"LICENSE": "AIhubSkill-LICENSE.txt", "THIRD_PARTY_NOTICES.md": "AIhubSkill-NOTICES.md"}
PROJECT_FOLDERS = {
    "codex": ".agents/skills",
    "claude": ".claude/skills",
    "gemini": ".gemini/skills",
    "antigravity": ".agents/skills",
    "cursor": ".cursor/skills",
    "copilot": ".github/skills",
}
USER_FOLDERS = {
    **PROJECT_FOLDERS,
    "copilot": ".copilot/skills",
    "antigravity": ".gemini/config/skills",
}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("list")
    install = commands.add_parser("install")
    install.add_argument("agent", choices=PROJECT_FOLDERS)
    scope = install.add_mutually_exclusive_group(required=True)
    scope.add_argument("--project", type=Path, help="Path to an existing project folder")
    scope.add_argument("--user", action="store_true", help="Install in your home directory")
    package = commands.add_parser("zip")
    package.add_argument("--output", type=Path, required=True)
    for command in (install, package):
        command.add_argument("--skill", action="append", help="Repeat to select several skills. Defaults to all.")
    args = parser.parse_args(argv)
    available = sorted(path.name for path in SOURCE.iterdir() if (path / "SKILL.md").is_file())
    if args.command == "list":
        print("\n".join(available))
        return
    selected = list(dict.fromkeys(args.skill or available))
    unknown = sorted(set(selected) - set(available))
    if unknown:
        parser.error(f"Unknown skill: {', '.join(unknown)}")

    if args.command == "install":
        if args.user:
            destination = Path.home() / USER_FOLDERS[args.agent]
        else:
            project = args.project.expanduser().resolve()
            if not project.is_dir():
                parser.error("--project must be an existing directory")
            destination = project / PROJECT_FOLDERS[args.agent]
        targets = [destination / name for name in selected]
    else:
        destination = args.output.expanduser()
        targets = [destination / f"{name}.zip" for name in selected]

    conflicts = [str(path) for path in targets if path.exists() or path.is_symlink()]
    if conflicts:
        parser.error("Already exists. Choose another location or move the existing copy first: " + ", ".join(conflicts))
    destination.mkdir(parents=True, exist_ok=True)
    for name, target in zip(selected, targets):
        skill = SOURCE / name
        if args.command == "install":
            shutil.copytree(skill, target, ignore=shutil.ignore_patterns("__pycache__", ".DS_Store", "*.pyc"))
            for source, name_in_skill in NOTICES.items():
                shutil.copyfile(ROOT / source, target / name_in_skill)
        else:
            with ZipFile(target, mode="x", compression=ZIP_DEFLATED) as archive:
                for path in sorted(skill.rglob("*")):
                    if path.is_file() and not path.name.startswith(".") and "__pycache__" not in path.parts and path.suffix != ".pyc":
                        archive.write(path, path.relative_to(SOURCE))
                for source, name_in_skill in NOTICES.items():
                    archive.write(ROOT / source, Path(name) / name_in_skill)
        print(target)


if __name__ == "__main__":
    main()
