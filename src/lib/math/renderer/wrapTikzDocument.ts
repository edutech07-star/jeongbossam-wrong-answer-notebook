export function wrapTikzDocument(tikz: string): string {
  return `\\documentclass[border=2pt]{standalone}
\\usepackage{tikz}
\\usetikzlibrary{calc}
\\begin{document}
${tikz}
\\end{document}`;
}
