#!/usr/bin/env python3
"""
Generate studio-grade HD Neural Voice MP3 clips for every turn in
components/ai-voice-demo-player.tsx (replaces robotic browser speechSynthesis).

Usage:
    python scripts/generate_voice_demos.py
"""
import asyncio
import os
import re
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
COMPONENT_PATH = ROOT / "components" / "ai-voice-demo-player.tsx"
OUT_ROOT = ROOT / "public" / "audio" / "demos"

# Flagship ultra-natural neural voice cast (distinct human timbre per caller)
AI_VOICE_EN = ("en-US-AvaMultilingualNeural", "+2%", "+0Hz")
AI_VOICE_ES = ("en-US-AvaMultilingualNeural", "+0%", "+0Hz")

CALLER_VOICES = {
    "flood-nj": ("en-US-AndrewMultilingualNeural", "+4%", "+0Hz"),
    "roof-fl": ("en-US-EmmaMultilingualNeural", "+1%", "+0Hz"),
    "hvac-es": ("es-US-AlonsoNeural", "+2%", "+0Hz"),
    "dental-nj": ("en-US-JennyNeural", "+0%", "+0Hz"),
    "legal-fl": ("en-US-BrianMultilingualNeural", "-2%", "-2Hz"),
    "senior-care": ("en-US-AriaNeural", "-2%", "+0Hz"),
}


def parse_scenarios(source: str):
    """Extract scenario IDs, languages, and dialogue turns directly from TSX."""
    scenarios = []
    # Split on scenario blocks by `id: '...'`
    id_matches = list(re.finditer(r"id:\s*'([^']+)'", source))
    for i, m in enumerate(id_matches):
        scen_id = m.group(1)
        start = m.start()
        end = id_matches[i + 1].start() if i + 1 < len(id_matches) else source.find("export function AiVoiceDemoPlayer")
        block = source[start:end]
        lang_m = re.search(r"language:\s*'([^']+)'", block)
        lang = lang_m.group(1) if lang_m else "en-US"

        turns_start = block.find("turns:")
        if turns_start == -1:
            continue
        turns_block = block[turns_start:]
        turn_matches = re.finditer(
            r"speaker:\s*'(ai|caller)'[\s\S]*?text:\s*'((?:\\'|[^'])*)'",
            turns_block,
        )
        turns = []
        for tm in turn_matches:
            speaker = tm.group(1)
            raw_text = tm.group(2).replace("\\'", "'")
            turns.append((speaker, raw_text))
        if turns:
            scenarios.append((scen_id, lang, turns))
    return scenarios


async def synth_turn(text: str, voice: str, rate: str, pitch: str, out_path: Path):
    out_path.parent.mkdir(parents=True, exist_ok=True)
    comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
    await comm.save(str(out_path))


async def main():
    source = COMPONENT_PATH.read_text(encoding="utf-8")
    scenarios = parse_scenarios(source)
    if not scenarios:
        raise RuntimeError("No scenarios parsed from components/ai-voice-demo-player.tsx")

    total = 0
    for scen_id, lang, turns in scenarios:
        print(f"\n[{scen_id}] ({lang}) — {len(turns)} turns")
        for idx, (speaker, text) in enumerate(turns):
            if speaker == "ai":
                voice, rate, pitch = AI_VOICE_ES if lang.startswith("es") else AI_VOICE_EN
            else:
                voice, rate, pitch = CALLER_VOICES.get(scen_id, ("en-US-AndrewMultilingualNeural", "+0%", "+0Hz"))
            out_path = OUT_ROOT / scen_id / f"turn-{idx}.mp3"
            await synth_turn(text, voice, rate, pitch, out_path)
            size_kb = out_path.stat().st_size / 1024
            print(f"  turn-{idx}.mp3 ({speaker:6s} | {voice:30s}) -> {size_kb:5.1f} KB")
            total += 1

    total_kb = sum(p.stat().st_size for p in OUT_ROOT.rglob("*.mp3")) / 1024
    print(f"\nGenerated {total} studio neural MP3 clips ({total_kb:.1f} KB total) under {OUT_ROOT}")


if __name__ == "__main__":
    asyncio.run(main())
