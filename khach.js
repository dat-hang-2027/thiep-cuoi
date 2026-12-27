// Tên khách lấy từ link: ?k=Chị Hằng và Người thương
// Cách xưng hô đoán theo chữ đầu; ghi đè bằng &x=chị&m=chúng em
window.docKhach = function (search) {
  const q = new URLSearchParams(search), k = (q.get('k') || '').trim().slice(0, 80);
  const s = k.toLowerCase().normalize('NFC') + ' ';
  const bang = [
    [['anh chị', 'anh', 'chị'], 'chúng em'],
    [['cô chú', 'chú thím', 'cậu mợ', 'dì chú', 'hai bác', 'ông bà', 'cô', 'chú', 'bác', 'dì', 'cậu', 'mợ', 'thím', 'ông', 'bà'], 'chúng cháu'],
    [['các em', 'em'], 'anh chị'],
    [['các bạn', 'bạn'], 'chúng mình'],
  ];
  let x = 'bạn', m = 'chúng mình';
  for (const [ds, minh] of bang) for (const d of ds) if (s.startsWith(d + ' ')) {
    return { ten: k, x: q.get('x') || d, m: q.get('m') || minh };
  }
  return { ten: k || 'Bạn và Người thương', x: q.get('x') || x, m: q.get('m') || m };
};
