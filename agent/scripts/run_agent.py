#!/usr/bin/env python3
"""
Main entry point for running the drive-thru agent
"""
import sys
import os
import asyncio
from pathlib import Path

# Add the parent directory to the path so we can import drive_thru
sys.path.insert(0, str(Path(__file__).parent.parent))

from drive_thru.agent import entrypoint

if __name__ == "__main__":
    asyncio.run(entrypoint())
