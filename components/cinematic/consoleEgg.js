const ART = `
╭ ◜◝ ͡ ◜◝ ͡ ◜◝ ͡ ◜◝ ͡ ◜◝ ͡ ◜◝ ͡ ◜◝╮
         ♡  Happy ♡
        ♡  Hacking ♡
╰ ◟◞ ͜ ◟ ͜ ◟◞ ͜ ◟ ͜ ◟ ͜ ◟◞ ͜ ◟ ͜ ◟ ╯
                 O °
         〃∩　∧＿∧
        ⊂ ⌒（ ´・ω・）
            ヽ_っ＿/￣￣￣/
          　 　  ＼/＿＿＿/`;

let shown = false;

export default function consoleEgg() {
  if (shown || typeof window === 'undefined') return;
  shown = true;
  console.log(
    `%c${ART}`,
    'font:14px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;',
  );
}
