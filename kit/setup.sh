#!/bin/bash
# One-time setup in a fresh workspace
cd "$(dirname "$0")"; pip install --break-system-packages -q kokoro-onnx soundfile pocketsphinx scipy playwright 2>&1 | grep -i "^error"
npm i --no-save --silent three@0.188.0
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s k.onnx ] || curl -sL -o k.onnx $B/kokoro-v1.0.onnx; [ -s voices.bin ] || curl -sL -o voices.bin $B/voices-v1.0.bin
ls -la k.onnx voices.bin node_modules/three/package.json
