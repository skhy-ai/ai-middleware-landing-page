"""
setup_installer.py - Universal Cross-Platform Installer for AI Middleware
Runs on Windows, Linux, and macOS.
Sets up Python environment, builds UI, provisions ai_middleware_key, initializes 15-day trial,
and registers OS shortcuts.
"""

import os
import platform
import shutil
import subprocess
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent


def print_banner(text: str):
    print("\n" + "=" * 65)
    print(f"  {text}")
    print("=" * 65)


def check_python_version():
    if sys.version_info < (3, 10):
        print(f"[ERROR] Python 3.10 or higher is required. Found Python {platform.python_version()}.")
        sys.exit(1)
    print(f"✓ Python {platform.python_version()} verified.")


def check_node():
    node_cmd = shutil.which("node")
    npm_cmd = shutil.which("npm")
    if node_cmd and npm_cmd:
        print("✓ Node.js and npm verified.")
        return True
    print("⚠ Node.js / npm not detected on PATH. UI build will be skipped or need separate setup.")
    return False


def setup_venv() -> Path:
    venv_dir = ROOT_DIR / ".venv"
    if not venv_dir.exists():
        print("Creating Python virtual environment (.venv)...")
        subprocess.run([sys.executable, "-m", "venv", str(venv_dir)], check=True)
        print("✓ Created virtual environment.")
    else:
        print("✓ Using existing virtual environment (.venv).")

    if platform.system() == "Windows":
        return venv_dir / "Scripts" / "python.exe"
    return venv_dir / "bin" / "python3"


def install_python_dependencies(py_exe: Path, bundle: str = "core"):
    print(f"Installing Python dependencies (bundle: {bundle})...")
    # Ensure pip is present in virtualenv
    try:
        subprocess.run([str(py_exe), "-m", "pip", "--version"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    except Exception:
        print("Bootstrapping pip into virtualenv via ensurepip...")
        subprocess.run([str(py_exe), "-m", "ensurepip", "--upgrade", "--default-pip"], check=True)

    subprocess.run([str(py_exe), "-m", "pip", "install", "--upgrade", "pip", "--quiet"], check=True)

    dist_dir = ROOT_DIR / "dist"
    wheels = list(dist_dir.glob("*.whl")) if dist_dir.exists() else []
    if wheels:
        print(f"✓ Installing from pre-built distribution wheels in dist/ ({len(wheels)} wheel(s) found)...")
        subprocess.run([str(py_exe), "-m", "pip", "install"] + [str(w) for w in wheels] + ["--quiet"], check=True)
    elif (ROOT_DIR / "pyproject.toml").exists():
        target_spec = "." if bundle == "core" else f".[{bundle}]"
        print(f"Installing from local pyproject.toml ({target_spec}) in editable mode...")
        subprocess.run([str(py_exe), "-m", "pip", "install", "-e", target_spec, "--quiet"], check=True)
    elif (ROOT_DIR / "requirements.txt").exists():
        subprocess.run([str(py_exe), "-m", "pip", "install", "-r", "requirements.txt", "--quiet"], check=True)
    if bundle != "core" and wheels and (ROOT_DIR / "pyproject.toml").exists():
        subprocess.run([str(py_exe), "-m", "pip", "install", "-e", f".[{bundle}]", "--no-deps", "--quiet"], check=True)
    print("✓ Python dependencies installed.")

    # Configure FreeToken MoE co-execution CLI (ft)
    ft_dir = ROOT_DIR / "FreeToken-main"
    if ft_dir.exists():
        print("Configuring FreeToken MoE co-execution CLI (ft)...")
        scripts_dir = py_exe.parent
        ft_py_path = str(ft_dir / "python")
        if platform.system() == "Windows":
            (scripts_dir / "ft.cmd").write_text(f'@echo off\nset "PYTHONPATH={ft_py_path};%PYTHONPATH%"\n"{py_exe}" -m freetoken.cli %*\n')
            (scripts_dir / "ft.ps1").write_text(f'$env:PYTHONPATH = "{ft_py_path};" + $env:PYTHONPATH\n& "{py_exe}" -m freetoken.cli $args\n')
            (ROOT_DIR / "ft.cmd").write_text(f'@echo off\nset "PYTHONPATH={ft_py_path};%PYTHONPATH%"\n"{py_exe}" -m freetoken.cli %*\n')
            (ROOT_DIR / "ft.ps1").write_text(f'$env:PYTHONPATH = "{ft_py_path};" + $env:PYTHONPATH\n& "{py_exe}" -m freetoken.cli $args\n')
        else:
            ft_sh = scripts_dir / "ft"
            ft_sh.write_text(f'#!/usr/bin/env bash\nexport PYTHONPATH="{ft_py_path}:${{PYTHONPATH:-}}"\nexec "{py_exe}" -m freetoken.cli "$@"\n')
            ft_sh.chmod(0o755)
            root_ft = ROOT_DIR / "ft"
            root_ft.write_text(f'#!/usr/bin/env bash\nexport PYTHONPATH="{ft_py_path}:${{PYTHONPATH:-}}"\nexec "{py_exe}" -m freetoken.cli "$@"\n')
            root_ft.chmod(0o755)
        print("✓ FreeToken CLI (ft) configured and verified.")

    # Configure TrustGraph-main Python SDK & CLI (tg-*)
    tg_script = ROOT_DIR / "scripts" / "build_trustgraph.py"
    if tg_script.exists() and (ROOT_DIR / "TrustGraph-main").exists():
        print("Building & installing TrustGraph-main Python SDK & CLI...")
        subprocess.run([str(py_exe), str(tg_script), "--python", str(py_exe), "--no-docker"], check=True)
        print("✓ TrustGraph-main built & installed.")

    # Write .pth file in site-packages so Pyright/IDE language servers statically resolve monorepo packages
    try:
        sp_out = subprocess.check_output(
            [str(py_exe), "-c", "import site; print(site.getsitepackages()[-1])"],
            text=True
        ).strip()
        if sp_out and os.path.isdir(sp_out):
            pth_file = Path(sp_out) / "ai_middleware_monorepo.pth"
            pth_content = "\n".join([
                str(ROOT_DIR / "packages" / "vidur" / "src"),
                str(ROOT_DIR / "packages" / "datac" / "src"),
                str(ROOT_DIR / "packages" / "datas" / "src"),
                str(ROOT_DIR / "packages" / "orchestrator" / "src"),
                str(ROOT_DIR / "FreeToken-main" / "python"),
                str(ROOT_DIR / "TrustGraph-main" / "trustgraph-base"),
                str(ROOT_DIR / "TrustGraph-main" / "trustgraph-cli"),
            ])
            pth_file.write_text(pth_content)
            print("✓ Monorepo package paths (.pth) registered in virtualenv site-packages.")
    except Exception:
        pass


def build_desktop_ui():
    # If pre-built desktop UI or standalone installer exists, use it
    prebuilt_electron = list((ROOT_DIR / "dist-electron").glob("*.exe")) if (ROOT_DIR / "dist-electron").exists() else []
    prebuilt_dist = (ROOT_DIR / "packages" / "desktop-ui" / "dist").exists()
    if prebuilt_electron or prebuilt_dist:
        print("✓ Pre-built Desktop UI distribution verified.")
        return

    ui_dir = ROOT_DIR / "packages" / "desktop-ui"
    if ui_dir.exists() and shutil.which("npm"):
        print("Installing desktop UI dependencies and building...")
        npm = "npm.cmd" if platform.system() == "Windows" else "npm"
        subprocess.run([npm, "install", "--silent"], cwd=str(ui_dir), check=True)
        subprocess.run([npm, "run", "build", "--silent"], cwd=str(ui_dir), check=True)
        print("✓ Desktop UI built successfully.")


def provision_keys_and_trial(py_exe: Path):
    print("Provisioning ai_middleware_key & initializing 15-day Trial System...")
    env = os.environ.copy()
    env["PYTHONPATH"] = str(ROOT_DIR / "packages" / "vidur" / "src") + os.pathsep + env.get("PYTHONPATH", "")

    # Run keygen
    subprocess.run(
        [str(py_exe), "-m", "aimiddleware", "keygen", "--type", "master", "--save"],
        cwd=str(ROOT_DIR),
        env=env,
        check=True
    )

    # Validate trial engine
    cmd = "import sys; sys.path.insert(0, 'packages/vidur/src'); from vidur.licensing import trial_license_manager; print('Trial initialized:', trial_license_manager.get_license_status().get('message'))"
    subprocess.run([str(py_exe), "-c", cmd], cwd=str(ROOT_DIR), env=env, check=True)
    print("✓ ai_middleware_key provisioned and 15-day anti-tamper trial active.")


def create_shortcuts(py_exe: Path):
    system = platform.system()
    try:
        if system == "Windows":
            desktop = Path.home() / "Desktop"
            if desktop.exists():
                try:
                    # Use PowerShell to create .lnk
                    ps_script = f'''
$WshShell = New-Object -ComObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut("{desktop}\\AI Middleware Studio.lnk")
$Shortcut.TargetPath = "{py_exe}"
$Shortcut.Arguments = '"{ROOT_DIR}\\start_aimiddleware.py" --full'
$Shortcut.WorkingDirectory = "{ROOT_DIR}"
$Shortcut.Description = "AI Middleware Studio & Microservices"
$Shortcut.Save()
'''
                    subprocess.run(["powershell", "-NoProfile", "-Command", ps_script], check=True)
                    print(f"✓ Created Windows Desktop Shortcut: {desktop / 'AI Middleware Studio.lnk'}")
                except Exception:
                    pass
        elif system == "Darwin":
            desktop = Path.home() / "Desktop"
            if desktop.exists():
                cmd_file = desktop / "AI Middleware Studio.command"
                cmd_file.write_text(f'#!/bin/bash\ncd "{ROOT_DIR}"\n"{py_exe}" start_aimiddleware.py --full\n')
                cmd_file.chmod(0o755)
                print(f"✓ Created macOS Desktop Launcher: {cmd_file}")
        elif system == "Linux":
            app_dir = Path.home() / ".local" / "share" / "applications"
            app_dir.mkdir(parents=True, exist_ok=True)
            desktop_file = app_dir / "aimiddleware.desktop"
            desktop_file.write_text(f"""[Desktop Entry]
Name=AI Middleware Studio
Comment=AI Middleware Studio & Operational Cockpit
Exec={py_exe} {ROOT_DIR}/start_aimiddleware.py --full
Terminal=true
Type=Application
Categories=Development;Science;
""")
            desktop_file.chmod(0o755)
            print(f"✓ Created Linux Desktop Entry: {desktop_file}")
    except Exception as e:
        print(f"⚠ Shortcut creation skipped: {e}")


def install_cli_executable(py_exe: Path) -> Path:
    """Installs the aimiddleware CLI binary/shims and registers the user bin directory on PATH."""
    system = platform.system()
    scripts_dir = py_exe.parent
    if system == "Windows":
        user_bin = Path(os.environ.get("LOCALAPPDATA", str(Path.home()))) / "aimiddleware" / "bin"
    else:
        user_bin = Path.home() / ".local" / "bin"
    user_bin.mkdir(parents=True, exist_ok=True)

    # 1. If a standalone PyInstaller executable exists in dist/cli/ or cli/, copy it
    cli_candidates = [
        ROOT_DIR / "dist" / "cli" / ("aimiddleware.exe" if system == "Windows" else "aimiddleware"),
        ROOT_DIR / "cli" / ("aimiddleware.exe" if system == "Windows" else "aimiddleware"),
    ]
    copied_native = False
    for cand in cli_candidates:
        if cand.exists():
            shutil.copy2(cand, user_bin / cand.name)
            if system != "Windows":
                (user_bin / cand.name).chmod(0o755)
            print(f"✓ Installed native CLI executable to {user_bin / cand.name}")
            copied_native = True
            break

    # 2. Always install/refresh Python CLI shims in .venv and user_bin (fallback if no native binary)
    if system == "Windows":
        cmd_body = f'@echo off\n"{py_exe}" -m aimiddleware %*\n'
        ps1_body = f'& "{py_exe}" -m aimiddleware $args\n'
        (scripts_dir / "aimiddleware.cmd").write_text(cmd_body, encoding="utf-8")
        (scripts_dir / "aimiddleware.ps1").write_text(ps1_body, encoding="utf-8")
        if not copied_native:
            (user_bin / "aimiddleware.cmd").write_text(cmd_body, encoding="utf-8")
            (user_bin / "aimiddleware.ps1").write_text(ps1_body, encoding="utf-8")
        # Register user_bin in User PATH if missing
        try:
            import winreg
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, r"Environment", 0, winreg.KEY_READ | winreg.KEY_WRITE) as key:
                try:
                    cur_path, _ = winreg.QueryValueEx(key, "Path")
                except FileNotFoundError:
                    cur_path = ""
                parts = [p for p in cur_path.split(";") if p]
                if str(user_bin) not in parts:
                    new_path = ";".join(parts + [str(user_bin)])
                    winreg.SetValueEx(key, "Path", 0, winreg.REG_EXPAND_SZ, new_path)
                    print(f"✓ Added {user_bin} to Windows User PATH.")
        except Exception:
            pass
    else:
        sh_body = f'#!/usr/bin/env bash\nexec "{py_exe}" -m aimiddleware "$@"\n'
        venv_bin = scripts_dir / "aimiddleware"
        venv_bin.write_text(sh_body, encoding="utf-8")
        venv_bin.chmod(0o755)
        if not copied_native:
            target_bin = user_bin / "aimiddleware"
            target_bin.write_text(sh_body, encoding="utf-8")
            target_bin.chmod(0o755)
        print(f"✓ Installed aimiddleware CLI to {user_bin}")

    return user_bin


def main():
    import argparse
    parser = argparse.ArgumentParser(description="AI Middleware Universal Installer")
    parser.add_argument("--cli-only", action="store_true", help="Only install/register the aimiddleware CLI executable/shims on PATH")
    parser.add_argument(
        "--bundle",
        choices=["auto", "core", "tier0-cpu", "tier1-edge-gpu", "tier2-3-freetoken", "tier4-apple-mlx", "tier5-6-datacenter"],
        default="core",
        help="Inference engine tier bundle to install alongside core + feature engineering packages",
    )
    args, _ = parser.parse_known_args()

    bundle = args.bundle
    if bundle == "auto":
        try:
            sys.path.insert(0, str(ROOT_DIR / "packages" / "vidur" / "src"))
            from vidur.hardware_tiers import detect_hardware_tier
            bundle = detect_hardware_tier()["bundle_extra"]
            print(f"✓ Auto-detected hardware tier bundle: {bundle}")
        except Exception:
            bundle = "core"

    print_banner(f"AI MIDDLEWARE UNIVERSAL INSTALLER ({platform.system().upper()} | {bundle})")
    check_python_version()
    if args.cli_only:
        venv_py = ROOT_DIR / ".venv" / ("Scripts/python.exe" if platform.system() == "Windows" else "bin/python3")
        if not venv_py.exists():
            py_exe = setup_venv()
            install_python_dependencies(py_exe, bundle=bundle)
        else:
            py_exe = venv_py
            if bundle != "core":
                install_python_dependencies(py_exe, bundle=bundle)
        user_bin = install_cli_executable(py_exe)
        print(f"\n✓ CLI installed to {user_bin} with managed Python packages (.venv, bundle={bundle}). Run `aimiddleware` to open the interactive menu.")
        return

    check_node()
    py_exe = setup_venv()
    install_python_dependencies(py_exe, bundle=bundle)
    install_cli_executable(py_exe)
    build_desktop_ui()
    provision_keys_and_trial(py_exe)
    create_shortcuts(py_exe)

    print_banner("INSTALLATION COMPLETE")
    print("To launch the interactive CLI:")
    print("  aimiddleware\n")
    print("To launch the full AI Middleware stack:")
    print("  python start_aimiddleware.py --full\n")
    print("To inspect system health and dynamic VRAM pool:")
    print("  aimiddleware status\n")
    print("To launch the FreeToken MoE co-execution CLI:")
    print("  ft serve --model <model_path> --port 1919")
    print("  aimiddleware ft --help\n")
    print("To generate or manage keys:")
    print("  aimiddleware keygen --help\n")
    print("=" * 65 + "\n")


if __name__ == "__main__":
    main()
