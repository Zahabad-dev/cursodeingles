verbs = [
    'ser/estar - be',
    'tener - have',
    'ir - go',
    'hacer - do',
    'decir - say',
    'ver - see',
    'dar - give',
    'saber - know',
    'venir - come',
    'pensar - think',
    'tomar - take',
    'querer - want',
    'usar - use',
    'encontrar - find',
    'trabajar - work',
    'jugar - play',
    'estudiar - study',
    'comer - eat',
    'vivir - live',
    'caminar - walk',
]

lines = ['• ' + v for v in verbs]

content = b'BT\n/F1 12 Tf\n72 720 Td\n'
for line in lines:
    safe = line.replace('(', '\(').replace(')', '\)')
    content += f'({safe}) Tj T*\n'.encode('utf-8')
content += b'ET\n'

objs = []
objs.append(b'1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
objs.append(b'2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n')
objs.append(b'3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n')
objs.append(b'4 0 obj\n<< /Length ' + str(len(content)).encode('utf-8') + b' >>\nstream\n' + content + b'endstream\nendobj\n')
objs.append(b'5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n')

pdf = b'%PDF-1.4\n'
offsets = []
for obj in objs:
    offsets.append(len(pdf))
    pdf += obj

xref = b'xref\n0 ' + str(len(objs)+1).encode('utf-8') + b'\n0000000000 65535 f \n'
for off in offsets:
    xref += f'{off:010d} 00000 n \n'.encode('utf-8')

trailer = b'trailer\n<< /Size ' + str(len(objs)+1).encode('utf-8') + b' /Root 1 0 R >>\nstartxref\n' + str(len(pdf)).encode('utf-8') + b'\n%%EOF\n'

pdf += xref + trailer

path = 'd:/PxY/laboratorio2/codigos/Clasesdeingles/lista-verbos.pdf'
with open(path,'wb') as f:
    f.write(pdf)

print('PDF generado:', path, 'tamaño', len(pdf))
