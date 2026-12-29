"""ZIP64 completo + manifesto SHA-256 + reabertura de todos os arquivos.

Não exclui assets, versões, node_modules ou histórico. A saída deve ficar fora
do projeto para impedir auto-inclusão. Não apaga nem modifica as fontes.
"""
from pathlib import Path
from datetime import datetime, timezone
import argparse
import hashlib
import json
import os
import shutil
import time
import zipfile


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    source, output = args.source.resolve(), args.output.resolve()
    if not source.is_dir() or output.is_relative_to(source):
        raise SystemExit('A origem deve existir e o ZIP deve ficar fora dela.')
    if output.exists():
        raise SystemExit('A saída já existe; escolha outro nome para preservar a entrega anterior.')
    files = sorted((p for p in source.rglob('*') if p.is_file()), key=lambda p: p.relative_to(source).as_posix())
    empty_dirs = [p for p in source.rglob('*') if p.is_dir() and not any(p.iterdir())]
    for item in files + empty_dirs:
        if item.is_symlink() or not item.resolve().is_relative_to(source):
            raise SystemExit('Link externo encontrado; revise antes de distribuir: ' + str(item.relative_to(source)))
    stats = {p: p.stat() for p in files}
    total_bytes = sum(s.st_size for s in stats.values())
    output.parent.mkdir(parents=True, exist_ok=True)
    if shutil.disk_usage(output.parent).free < total_bytes * 1.1 + 128 * 1024 * 1024:
        raise SystemExit('Espaço livre insuficiente para criar e verificar a entrega.')
    archive_root = 'Pack_Animacao_Cartoon'
    stored = {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.mp4', '.webm', '.mp3', '.zip', '.7z'}
    manifest = {'format': 1, 'createdUTC': datetime.now(timezone.utc).isoformat(),
                'archiveRoot': archive_root, 'policy': 'Projeto inteiro; nenhuma exclusão de arquivos da origem.',
                'sourceFileCount': len(files), 'sourceBytes': total_bytes, 'files': []}
    started = last = time.monotonic()
    print(json.dumps({'phase': 'start', 'files': len(files), 'sourceBytes': total_bytes}, ensure_ascii=True), flush=True)
    with zipfile.ZipFile(output, 'x', compression=zipfile.ZIP_DEFLATED, compresslevel=3, allowZip64=True) as archive:
        for i, p in enumerate(files):
            relative = p.relative_to(source).as_posix()
            info = zipfile.ZipInfo.from_file(p, archive_root + '/' + relative)
            info.compress_type = zipfile.ZIP_STORED if p.suffix.lower() in stored else zipfile.ZIP_DEFLATED
            info._compresslevel = 3
            digest = hashlib.sha256()
            with p.open('rb') as incoming, archive.open(info, 'w', force_zip64=True) as outgoing:
                while chunk := incoming.read(1024 * 1024):
                    digest.update(chunk)
                    outgoing.write(chunk)
            after = p.stat()
            if after.st_size != stats[p].st_size or after.st_mtime_ns != stats[p].st_mtime_ns:
                raise RuntimeError('Arquivo mudou durante o ZIP: ' + relative)
            manifest['files'].append({'path': relative, 'bytes': after.st_size, 'sha256': digest.hexdigest()})
            if time.monotonic() - last > 5:
                print(json.dumps({'phase': 'compress', 'done': i + 1, 'files': len(files)}), flush=True)
                last = time.monotonic()
        for directory in empty_dirs:
            archive.write(directory, archive_root + '/' + directory.relative_to(source).as_posix() + '/')
        archive.writestr(archive_root + '/MANIFESTO_DO_ZIP.json', json.dumps(manifest, indent=2, ensure_ascii=False).encode('utf8'))
    # Reabre e lê integralmente. zipfile verifica CRC; SHA-256 confere conteúdo.
    print(json.dumps({'phase': 'verify', 'files': len(files)}), flush=True)
    with zipfile.ZipFile(output) as archive:
        names = archive.namelist()
        if len(names) != len(set(names)):
            raise RuntimeError('Nomes duplicados no arquivo ZIP')
        packed = json.loads(archive.read(archive_root + '/MANIFESTO_DO_ZIP.json'))
        expected = {archive_root + '/' + row['path'] for row in packed['files']} | {archive_root + '/MANIFESTO_DO_ZIP.json'}
        actual = {entry.filename for entry in archive.infolist() if not entry.is_dir()}
        if expected != actual:
            raise RuntimeError('Inventário do ZIP diverge do manifesto')
        for i, row in enumerate(packed['files']):
            digest = hashlib.sha256()
            size = 0
            with archive.open(archive_root + '/' + row['path']) as incoming:
                while chunk := incoming.read(1024 * 1024):
                    size += len(chunk)
                    digest.update(chunk)
            if size != row['bytes'] or digest.hexdigest() != row['sha256']:
                raise RuntimeError('Conteúdo corrompido no ZIP: ' + row['path'])
            if time.monotonic() - last > 5:
                print(json.dumps({'phase': 'verify', 'done': i + 1, 'files': len(files)}), flush=True)
                last = time.monotonic()
    current = {p.relative_to(source).as_posix(): p.stat() for p in source.rglob('*') if p.is_file()}
    if set(current) != {p.relative_to(source).as_posix() for p in files}:
        raise RuntimeError('A lista de arquivos do projeto mudou durante o empacotamento')
    for p in files:
        stat = current[p.relative_to(source).as_posix()]
        if stat.st_size != stats[p].st_size or stat.st_mtime_ns != stats[p].st_mtime_ns:
            raise RuntimeError('O projeto mudou após a leitura: ' + p.relative_to(source).as_posix())
    zip_hash = hashlib.sha256()
    with output.open('rb') as incoming:
        while chunk := incoming.read(4 * 1024 * 1024):
            zip_hash.update(chunk)
    report = {'pass': True, 'archive': str(output), 'archiveBytes': output.stat().st_size,
              'sha256': zip_hash.hexdigest(), 'sourceFiles': len(files), 'sourceBytes': total_bytes,
              'verifiedFiles': len(files), 'emptyDirectories': len(empty_dirs),
              'checks': ['inventário completo', 'sem duplicatas', 'CRC de todos os arquivos',
                         'SHA-256 de todos os arquivos', 'fontes estáveis durante o empacotamento'],
              'elapsedSeconds': round(time.monotonic() - started, 2)}
    output.with_suffix('.manifesto.json').write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding='utf8')
    output.with_suffix('.verificacao.json').write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf8')
    output.with_suffix('.sha256').write_text(zip_hash.hexdigest() + '  ' + output.name + '\n', encoding='utf8')
    print(json.dumps(report, ensure_ascii=True), flush=True)


if __name__ == '__main__':
    main()
