import asyncio
import edge_tts

async def main():
    voices = await edge_tts.list_voices()
    pt_voices = [v for v in voices if "pt-" in v.get("Locale", "").lower()]
    print("=== VOZES EM PORTUGUÊS DISPONÍVEIS NO GERADOR DE TEXT-TO-SPEECH ===")
    for v in pt_voices:
        short = v.get("ShortName", "")
        gender = v.get("Gender", "")
        locale = v.get("Locale", "")
        friendly = v.get("FriendlyName", "")
        print(f"ID: {short} | Gênero: {gender} | Região: {locale} | Nome: {friendly}")

if __name__ == "__main__":
    asyncio.run(main())

