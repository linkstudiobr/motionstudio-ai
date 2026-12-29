"""
scripts/generate-film-sfx.py

Gera a trilha sonora e efeitos sonoros sincronizados de 60 segundos
em 44.1kHz Estereo PCM para o filme publicitario da LinkStudio:
- Cena 1 (0-9s): Ambiente de rua com carros distantes, passos na calcada, tic-tac sutil de relogio.
- Cena 2 (9-17s): Passos desacelerando, toque de desbloqueio de celular, deslize e swoosh de tela.
- Cena 3 (17-28s): Toque de selecao na tela (ding de confirmacao), passos firmes na calcada, som metalico de macaneta abrindo porta, sino de bronze da entrada da barbearia, portas fechando suavemente.
- Cena 4 (28-40s): Transicoes swoosh suaves, barulhos suaves de talheres/restaurante, bipe discreto de clinica, som sutil de sacolas de roupas.
- Cena 5 (40-50s): Tesoura de barbeiro cortando cabelo, borrifador de agua, risos e murmurios de clientes felizes na barbearia movimentada.
- Cena 6 (50-60s): Whoosh cinematografico grave e elegante, crescendo dourado com sino cristalino de marca.
"""

import numpy as np
import wave
import struct

sample_rate = 44100
duration = 60.0 # 60 segundos
total_samples = int(sample_rate * duration)

# Canais estéreo
left = np.zeros(total_samples, dtype=np.float32)
right = np.zeros(total_samples, dtype=np.float32)

t_axis = np.linspace(0, duration, total_samples, endpoint=False)

def add_tone(start_s, dur_s, freq, vol=0.1, pan=0.0):
    start_idx = int(start_s * sample_rate)
    end_idx = min(total_samples, start_idx + int(dur_s * sample_rate))
    if start_idx >= total_samples:
        return
    n = end_idx - start_idx
    t = np.linspace(0, dur_s, n, endpoint=False)
    envelope = np.sin(np.pi * np.linspace(0, 1, n)) ** 0.5
    wave_signal = np.sin(2 * np.pi * freq * t) * envelope * vol
    
    pan_l = np.sqrt(0.5 * (1.0 - pan))
    pan_r = np.sqrt(0.5 * (1.0 + pan))
    left[start_idx:end_idx] += wave_signal * pan_l
    right[start_idx:end_idx] += wave_signal * pan_r

def add_chime(start_s, freqs, dur_s=1.2, vol=0.15):
    start_idx = int(start_s * sample_rate)
    end_idx = min(total_samples, start_idx + int(dur_s * sample_rate))
    n = end_idx - start_idx
    t = np.linspace(0, dur_s, n, endpoint=False)
    decay = np.exp(-t * 3.5)
    signal = np.zeros(n, dtype=np.float32)
    for f in freqs:
        signal += np.sin(2 * np.pi * f * t) * decay * (vol / len(freqs))
    left[start_idx:end_idx] += signal * 0.7
    right[start_idx:end_idx] += signal * 0.7

def add_footstep(start_s, vol=0.08, pan=0.0):
    dur_s = 0.08
    start_idx = int(start_s * sample_rate)
    end_idx = min(total_samples, start_idx + int(dur_s * sample_rate))
    n = end_idx - start_idx
    t = np.linspace(0, dur_s, n, endpoint=False)
    noise = np.random.uniform(-1, 1, n)
    filt = np.sin(2 * np.pi * 90 * t) * np.exp(-t * 40.0)
    step = (noise * 0.3 + filt * 0.7) * vol
    pan_l = np.sqrt(0.5 * (1.0 - pan))
    pan_r = np.sqrt(0.5 * (1.0 + pan))
    left[start_idx:end_idx] += step * pan_l
    right[start_idx:end_idx] += step * pan_r

def add_door_bell(start_s, vol=0.2):
    # Sino de loja de bronze ("tlim-tlim")
    add_chime(start_s, [1568, 2093, 3136], dur_s=0.9, vol=vol)
    add_chime(start_s + 0.12, [1760, 2349, 3520], dur_s=1.0, vol=vol * 0.9)

def add_scissors_snip(start_s, vol=0.12):
    dur_s = 0.06
    start_idx = int(start_s * sample_rate)
    end_idx = min(total_samples, start_idx + int(dur_s * sample_rate))
    n = end_idx - start_idx
    t = np.linspace(0, dur_s, n, endpoint=False)
    noise = np.random.uniform(-1, 1, n) * np.exp(-t * 60.0)
    click = np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 80.0)
    snip = (noise * 0.6 + click * 0.4) * vol
    left[start_idx:end_idx] += snip * 0.5
    right[start_idx:end_idx] += snip * 0.8

print("Gerando efeitos sonoros sincronizados...")

# 1. Ruído de fundo ambiente urbano discreto (0 a 45s)
street_noise = np.random.uniform(-0.015, 0.015, total_samples)
# Filtragem suave para rumble de tráfego distante
b, a = 0.02, [1.0, -0.98]
traffic_rumble = np.zeros(total_samples, dtype=np.float32)
for i in range(1, total_samples):
    traffic_rumble[i] = traffic_rumble[i-1] * 0.99 + street_noise[i] * 0.03

# Aplicar fade no ruído ambiente conforme a cena
env_vol = np.zeros(total_samples, dtype=np.float32)
# Cena 1 e 2: rua externa (0 a 18s)
env_vol[0:int(18*sample_rate)] = 0.4
# Cena 3: entra na loja (18s a 28s) - ambiente mais calmo interno
env_vol[int(18*sample_rate):int(28*sample_rate)] = 0.15
# Cena 4: negócios da rua (28s a 40s)
env_vol[int(28*sample_rate):int(40*sample_rate)] = 0.3
# Cena 5: barbearia cheia (40s a 50s)
env_vol[int(40*sample_rate):int(50*sample_rate)] = 0.2
# Cena 6: estúdio escuro silencioso (50s a 60s)
env_vol[int(50*sample_rate):] = 0.0

left += traffic_rumble * env_vol
right += traffic_rumble * env_vol

# 2. Passos de pedestres passando na Cena 1 (0 a 7s)
for s in [1.2, 1.8, 2.4, 3.0, 3.8, 4.4, 5.0, 5.6]:
    add_footstep(s, vol=0.06, pan=-0.4)
for s in [2.0, 2.6, 3.2, 4.0, 4.6, 5.2]:
    add_footstep(s, vol=0.05, pan=0.5)

# 3. Tic-tac de relógio na barbearia vazia (Cena 1: 5s a 9s)
for s in np.arange(5.0, 9.0, 1.0):
    add_tone(s, 0.03, 1200, vol=0.04, pan=-0.2)
    add_tone(s + 0.5, 0.03, 900, vol=0.03, pan=-0.2)

# 4. Passos desacelerando na Cena 2 (9.5s a 12.5s)
for s in [9.5, 10.2, 11.0, 12.0]:
    add_footstep(s, vol=0.09, pan=0.1)

# Toque de desbloqueio do celular (12.2s)
add_tone(12.2, 0.06, 880, vol=0.15, pan=0.1)
add_tone(12.26, 0.08, 1320, vol=0.18, pan=0.1)

# Swoosh de scroll no celular (14.0s e 15.5s)
add_tone(14.0, 0.15, 400, vol=0.06)
add_tone(15.5, 0.15, 520, vol=0.06)

# 5. Toque no anúncio (Cena 3: 17.2s)
add_chime(17.2, [1046, 1318, 1568], dur_s=0.6, vol=0.25) # Acorde C Maior feliz

# Passos caminhando até a barbearia (18.5s a 21.0s)
for s in [18.2, 18.8, 19.4, 20.0, 20.6, 21.2]:
    add_footstep(s, vol=0.1, pan=0.0)

# Som de maçaneta abrindo (21.5s)
add_tone(21.45, 0.08, 320, vol=0.12)
add_tone(21.52, 0.12, 180, vol=0.15)

# Sino da porta da barbearia tocando (21.7s)
add_door_bell(21.7, vol=0.28)

# 6. Cena 4: Sons específicos dos estabelecimentos (28s a 40s)
# Passos e restaurante (29s a 32s)
add_footstep(29.0, vol=0.07)
add_footstep(29.6, vol=0.07)
add_tone(30.5, 0.08, 1800, vol=0.04) # Taça/talher sutil
# Clínica (33s a 36s) - bipe de atendimento amigável
add_tone(33.5, 0.12, 1046, vol=0.08)
add_tone(33.65, 0.15, 1318, vol=0.08)
# Loja de roupas (37s a 40s) - sininho suave
add_chime(37.5, [1396, 1760], dur_s=0.5, vol=0.1)

# 7. Cena 5: Barbearia cheia de movimento (40s a 50s)
# Tesoura cortando cabelo em ritmo profissional
for t_base in [41.2, 43.0, 44.8, 46.5, 48.0]:
    add_scissors_snip(t_base, vol=0.12)
    add_scissors_snip(t_base + 0.15, vol=0.14)
    add_scissors_snip(t_base + 0.30, vol=0.11)

# Murmúrio amigável sutil de fundo
add_tone(42.5, 0.4, 220, vol=0.03)
add_tone(45.0, 0.5, 260, vol=0.03)

# 8. Cena 6: Apresentação da Marca LinkStudio (50s a 60s)
# Whoosh de transição de alto impacto suave e elegante (50.0s a 51.5s)
w_idx = int(50.0 * sample_rate)
w_end = int(52.0 * sample_rate)
wn = w_end - w_idx
wt = np.linspace(0, 2.0, wn, endpoint=False)
whoosh = np.sin(2 * np.pi * (60 + 120 * (1 - np.abs(wt - 1.0))) * wt) * np.sin(np.pi * wt / 2.0) ** 2 * 0.22
left[w_idx:w_end] += whoosh
right[w_idx:w_end] += whoosh

# Sino cristalino de fechamento dourado LinkStudio (52.5s)
add_chime(52.5, [1046, 1318, 1568, 2093, 2637], dur_s=3.5, vol=0.25)
add_chime(55.0, [1568, 2093, 3136], dur_s=2.5, vol=0.18)

# Normalização sem clipping (pico a -1.5 dB)
max_val = max(np.max(np.abs(left)), np.max(np.abs(right)))
if max_val > 0.001:
    gain = 0.85 / max_val
    left *= gain
    right *= gain

# Gravar WAV
out_wav = "public/audio/linkstudio_film/sfx_master_60s.wav"
wav_file = wave.open(out_wav, 'w')
wav_file.setnchannels(2)
wav_file.setsampwidth(2)
wav_file.setframerate(sample_rate)

interleaved = np.empty((total_samples * 2,), dtype=np.int16)
interleaved[0::2] = np.clip(left * 32767, -32768, 32767).astype(np.int16)
interleaved[1::2] = np.clip(right * 32767, -32768, 32767).astype(np.int16)

wav_file.writeframes(interleaved.tobytes())
wav_file.close()

print(f"Trilha de SFX gerada com sucesso: {out_wav} (Duração: {duration}s)")
