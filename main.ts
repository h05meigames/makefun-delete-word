// The Word You'd Delete From the Dictionary
// make.fun competition: u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2
//
// The entry is a single word: the one word I would erase from the
// dictionary forever. My pick: the longest, showiest word in the
// dictionary itself — the 34-letter Mary Poppins showpiece. Delete it
// and the dictionary loses its favourite party trick, while nobody
// loses a word they ever actually needed.
//
// The program prints the word to stdout and writes the identical word
// to /output/entry.txt, the path the grader reads. Both outputs are
// byte-identical: the word alone, with no trailing newline, so stdout,
// entry.txt and /output/entry.txt all hold exactly the same 34 bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "supercalifragilisticexpialidocious";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
process.stdout.write(WORD);
