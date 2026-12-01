#!/usr/bin/env python3
"""Run the authenticated collector without putting credentials in argv or files."""
import getpass
import json
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parent.parent
username = input("Tên tài khoản test: ").strip().lower()
password = getpass.getpass("Mật khẩu (ẩn): ")
try:
    payload = json.dumps({"username": username, "password": password}) + "\n"
    result = subprocess.run(
        ["node", str(root / "tools/account-assets.mjs"), *sys.argv[1:]],
        input=payload,
        text=True,
        cwd=root,
    )
finally:
    password = payload = ""
sys.exit(result.returncode)
