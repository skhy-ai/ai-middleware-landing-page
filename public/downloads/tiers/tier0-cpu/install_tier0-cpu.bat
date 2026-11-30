@echo off
REM Tier 0A/0B/0C: CPU-Only Laptops & Workstations (llama.cpp / OpenVINO / ONNX)
python "%~dp0..\..\setup_installer.py" --bundle tier0-cpu
