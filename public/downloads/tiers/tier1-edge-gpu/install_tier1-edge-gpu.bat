@echo off
REM Tier 1A/1B: 8GB Entry/Legacy GPU (FreeToken MoE + Faster-Whisper)
python "%~dp0..\..\setup_installer.py" --bundle tier1-edge-gpu
