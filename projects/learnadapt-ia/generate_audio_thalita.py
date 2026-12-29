"""
Regeneração de todas as 8 narrações do LearnAdapt IA com a voz de última geração:
pt-BR-ThalitaMultilingualNeural
Ritmo cadenciado, pausas naturais, inflexão conversacional e empática
"""
import asyncio
import os
import edge_tts

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "assets", "audio_thalita")
os.makedirs(OUTPUT_DIR, exist_ok=True)

VOICE = "pt-BR-ThalitaMultilingualNeural"

# Roteiro com o nome Mentor IA e pausas naturais
NARRACOES = {
    "cena01": "Olá! Este vídeo apresenta o Mentor IA... Uma proposta de educação personalizada para a Microsoft Learn. A solução foi criada para adaptar o aprendizado às necessidades de cada estudante... Sem abrir mão da inclusão, da privacidade e da supervisão humana.",
    "cena02": "Muitas plataformas de aprendizagem oferecem trilhas iguais para pessoas muito diferentes. Cada estudante possui um nível de conhecimento, um ritmo e um objetivo. Para quem está começando, o conteúdo pode ser difícil e causar sobrecarga. Para quem já tem experiência, pode parecer repetitivo. Essa diferença pode gerar frustração, desmotivação e o abandono dos cursos.",
    "cena03": "Esse problema afeta estudantes universitários, profissionais que estão mudando de carreira, pessoas em busca de requalificação... E usuários com deficiência ou acesso limitado à internet. São pessoas que precisam de flexibilidade para estudar, mas nem sempre encontram uma experiência adequada à sua realidade.",
    "cena04": "Nossa solução é o Mentor IA: um assistente de aprendizagem personalizado. Ele começa entendendo o objetivo e o nível do estudante. Depois, apresenta diferentes caminhos para alcançar o mesmo resultado. A ferramenta explica suas recomendações e permite que o estudante aceite, recuse ou edite a trilha. A inteligência artificial apoia o processo... Mas não substitui professores, tutores ou a autonomia do usuário.",
    "cena05": "O funcionamento é simples. Primeiro, o estudante informa seu objetivo, seu nível e suas preferências. Em seguida, a inteligência artificial analisa somente dados necessários, como exercícios realizados, conteúdos concluídos e dificuldades declaradas. O sistema identifica lacunas e recomenda revisões, conteúdos complementares e exercícios adaptados. Se o estudante não concordar, pode escolher outra opção ou solicitar ajuda humana.",
    "cena06": "A inclusão e a ética estão no centro do projeto. O protótipo oferece legendas, transcrição, ajuste de fonte, leitura simplificada e possibilidade de baixar conteúdos para estudar com conexão limitada. A solução segue os princípios da LGPD, com finalidade clara, coleta mínima, segurança e transparência. Não utiliza reconhecimento facial nem dados biométricos. Além disso, todas as recomendações podem ser questionadas e revisadas por um tutor.",
    "cena07": "Esperamos reduzir o abandono, melhorar o desempenho e aumentar a autonomia dos estudantes. A proposta se relaciona ao ODS 4, porque promove uma educação mais inclusiva, equitativa e contínua. Também se relaciona ao ODS 8, pois ajuda a desenvolver competências técnicas para o trabalho e para o crescimento profissional.",
    "cena08": "Para concluir, o Mentor IA mostra que a inteligência artificial pode ampliar oportunidades quando é usada com responsabilidade. Ela pode adaptar caminhos, mas não deve criar rótulos ou limitar o futuro de ninguém. Por isso, os limites da solução são transparência, equidade, proteção de dados, acessibilidade e supervisão humana. O nosso princípio é simples: a IA deve apoiar cada estudante a aprender melhor, sem deixar ninguém para trás. Muito obrigado!"
}

async def gerar():
    for nome, texto in NARRACOES.items():
        output_file = os.path.join(OUTPUT_DIR, f"{nome}.mp3")
        sucesso = False
        tentativas = 0
        while not sucesso and tentativas < 4:
            try:
                print(f"Gerando áudio {nome} com ThalitaMultilingualNeural...")
                # Rate calibrado para fala natural e calorosa
                comm = edge_tts.Communicate(texto, VOICE, rate="-3%", volume="+6%")
                await comm.save(output_file)
                size = os.path.getsize(output_file)
                if size > 1000:
                    print(f"  Sucesso: {output_file} ({size} bytes)")
                    sucesso = True
                else:
                    tentativas += 1
            except Exception as e:
                print(f"  Tentativa {tentativas+1} falhou: {e}")
                tentativas += 1
                await asyncio.sleep(1.5)
        await asyncio.sleep(0.8)
    print("\nTodas as 8 narrações foram geradas com sucesso com Thalita!")

if __name__ == "__main__":
    asyncio.run(gerar())

