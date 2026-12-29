import asyncio
import edge_tts

async def main():
    voices = await edge_tts.list_voices()
    multi_voices = [v for v in voices if "multilingual" in v.get("ShortName", "").lower() or "multilingual" in v.get("FriendlyName", "").lower()]
    print("=== VOZES MULTILINGUAIS DISPONÍVEIS ===")
    for v in multi_voices:
        print(f"ID: {v['ShortName']} | {v['Gender']} | {v['Locale']} | {v['FriendlyName']}")

if __name__ == "__main__":
    asyncio.run(main())

