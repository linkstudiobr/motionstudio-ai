"""
Geração de narração para o vídeo acadêmico LearnAdapt IA (Microsoft Learn - Caso 3)
Voz feminina: pt-BR-FranciscaNeural (voz estável e consagrada)
"""
import asyncio
import os
import time
import edge_tts

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "assets", "audio")
os.makedirs(OUTPUT_DIR, exist_ok=True)

VOICE = "pt-BR-FranciscaNeural"

NARRACOES = {
    "cena01": "Olá. Este vídeo apresenta o LearnAdapt IA, uma proposta de educação personalizada para a Microsoft Learn. A solução foi criada para adaptar o aprendizado às necessidades de cada estudante, sem abrir mão da inclusão, da privacidade e da supervisão humana.",
    "cena02": "Muitas plataformas de aprendizagem oferecem trilhas iguais para pessoas muito diferentes. Cada estudante possui um nível de conhecimento, um ritmo e um objetivo. Para quem está começando, o conteúdo pode ser difícil e causar sobrecarga. Para quem já tem experiência, pode parecer repetitivo. Essa diferença pode gerar frustração, desmotivação e abandono dos cursos.",
    "cena03": "Esse problema afeta estudantes universitários, profissionais que estão mudando de carreira, pessoas em busca de requalificação e usuários com deficiência ou acesso limitado à internet. São pessoas que precisam de flexibilidade para estudar, mas nem sempre encontram uma experiência adequada à sua realidade.",
    "cena04": "Nossa solução é o LearnAdapt IA, um assistente de aprendizagem personalizado. Ele começa entendendo o objetivo e o nível do estudante. Depois, apresenta diferentes caminhos para alcançar o mesmo resultado. A ferramenta explica suas recomendações e permite que o estudante aceite, recuse ou edite a trilha. A inteligência artificial apoia o processo, mas não substitui professores, tutores ou a autonomia do usuário.",
    "cena05": "O funcionamento é simples. Primeiro, o estudante informa seu objetivo, seu nível e suas preferências. Em seguida, a inteligência artificial analisa somente dados necessários, como exercícios realizados, conteúdos concluídos e dificuldades declaradas. O sistema identifica lacunas e recomenda revisões, conteúdos complementares e exercícios adaptados. Se o estudante não concordar, pode escolher outra opção ou solicitar ajuda humana.",
    "cena06": "A inclusão e a ética estão no centro do projeto. O protótipo oferece legendas, transcrição, ajuste de fonte, leitura simplificada e possibilidade de baixar conteúdos para estudar com conexão limitada. A solução segue os princípios da LGPD, com finalidade clara, coleta mínima, segurança e transparência. Não utiliza reconhecimento facial nem dados biométricos. Além disso, todas as recomendações podem ser questionadas e revisadas por um tutor.",
    "cena07": "Esperamos reduzir o abandono, melhorar o desempenho e aumentar a autonomia dos estudantes. A proposta se relaciona ao ODS 4, porque promove uma educação mais inclusiva, equitativa e contínua. Também se relaciona ao ODS 8, pois ajuda a desenvolver competências técnicas para o trabalho e para o crescimento profissional.",
    "cena08": "Para concluir, o LearnAdapt IA mostra que a inteligência artificial pode ampliar oportunidades quando é usada com responsabilidade. Ela pode adaptar caminhos, mas não deve criar rótulos ou limitar o futuro de ninguém. Por isso, os limites da solução são transparência, equidade, proteção de dados, acessibilidade e supervisão humana. O nosso princípio é simples: a IA deve apoiar cada estudante a aprender melhor, sem deixar ninguém para trás. Obrigado."
}

async def gerar():
    for nome, texto in NARRACOES.items():
        output_file = os.path.join(OUTPUT_DIR, f"{nome}.mp3")
        sucesso = False
        tentativas = 0
        while not sucesso and tentativas < 4:
            try:
                print(f"Gerando áudio {nome} (tentativa {tentativas + 1})...")
                comm = edge_tts.Communicate(texto, VOICE, rate="+0%", volume="+5%")
                await comm.save(output_file)
                size = os.path.getsize(output_file)
                if size > 1000:
                    print(f"  OK: {output_file} ({size} bytes)")
                    sucesso = True
                else:
                    print("  Arquivo pequeno demais, tentando novamente...")
            except Exception as e:
                print(f"  Erro ao gerar {nome}: {e}")
                tentativas += 1
                await asyncio.sleep(1.5)
        await asyncio.sleep(0.8)
    print("\nTodos os áudios foram processados com sucesso!")

if __name__ == "__main__":
    asyncio.run(gerar())
