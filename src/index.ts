import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';

(pdfMake as any).vfs = pdfFonts;

function head(text: string): any {
  return {
    text,
    style: { bold: true },
    alignment: 'center',
  };
}

function right(text: string): any {
  return {
    text,
    alignment: 'right',
  };
}

async function genPdf() {
  const blob = await pdfMake.createPdf({
    content: [
      {
        text: 'Test PDF Header',
        style: 'header',
      },
      "Hello World!",
      '',
      {
        table: {
          headerRows: 1,
          body: [
            [ head('Test'), head('Foo'), head('Bar') ],
            [ right('a'), right('$23.20'), right('$88.77') ],
            [ right('a'), right('$2.29'), right('$3.67') ],
          ]
        }
      },
      '',
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    ],
    styles: {
      header: {
        fontSize: 22,
        bold: true,
        lineHeight: 2,
      }
    }
  }).getBlob();
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank');
  URL.revokeObjectURL(url);

  console.log("spike-pdf-gen");
}

const b = document.createElement('button');
b.innerHTML = "Generate PDF";
b.onclick = genPdf;

document.body.appendChild(b);
