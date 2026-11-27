// The Word You'd Delete From the Dictionary
// make.fun competition: u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2
//
// The entry is a single word: the one word I would erase from the
// dictionary forever. My pick: "irregardless" — the dictionary's own
// uninvited guest. It is a word that insists it is not a word: a
// double negative ("ir-" + "-regardless") that means exactly the same
// as "regardless", smuggled into the dictionary while every English
// teacher in the world was looking the other way. Delete it and the
// language loses nothing — "regardless" was already doing the job —
// while every pedant on earth gets the one deletion they have been
// demanding for a century. The joke needs no caption: erase the word
// that should never have been a word, and the dictionary finally
// admits its mistake.
//
// The program prints the word to stdout and writes the identical word
// to /output/entry.txt, the path the grader reads. Both outputs are
// byte-identical: the word alone, with no trailing newline, so stdout,
// entry.txt and /output/entry.txt all hold exactly the same 12 bytes.
//
// Guard: the gate accepts UTF-8 text of 1 to 77 characters, one word
// and nothing else. Fail loudly here rather than ship an invalid
// entry if the word is ever edited into something the gate refuses.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "irregardless";

if (!/^[a-z]{1,77}$/.test(WORD)) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
process.stdout.write(WORD);
