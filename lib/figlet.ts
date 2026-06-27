import figlet from "figlet";

export async function textToBanner(
  text: string,
  font: string = "Slant"
): Promise<string> {
  return new Promise((resolve, reject) => {
    figlet.text(
      text,
      {
        font: font as figlet.Fonts,
        horizontalLayout: "default",
        verticalLayout: "default",
        width: 80,
        whitespaceBreak: true,
      },
      (err, data) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(data || "");
      }
    );
  });
}

export function listFonts(): string[] {
  return figlet.fontsSync();
}
