import Link from "next/link";
import { CaptionFontPicker, CaptionFontProvider, CaptionList } from "@/components/blog/caption-list";
import { pubgNameCount, pubgNameGroups } from "@/data/blog";
import { assignMixedStyles } from "@/lib/caption-styles";

/** "Mixed" fonts are assigned across the whole post, then split back into groups. */
const allMixed = assignMixedStyles(pubgNameGroups.flatMap((g) => g.captions));
const groupMixed = pubgNameGroups.map((_, gi) => {
  const start = pubgNameGroups.slice(0, gi).reduce((n, g) => n + g.captions.length, 0);
  return allMixed.slice(start, start + pubgNameGroups[gi].captions.length);
});

/** Body of /blog/pubg-names (everything between the hero image and the FAQ). */
export function PubgNamesPost() {
  return (
    <>
      <p>
        Your name is the first thing other players see. It pops up in the kill feed, on the results screen and over
        your head when a teammate spots you. A plain name blends in; a stylish one gets remembered.
      </p>
      <p>
        PUBG Mobile doesn&apos;t have a font menu, but you can still give your name a new look. Fancy fonts and symbols
        are special Unicode characters, so you can copy them from a web page and paste them straight into the rename
        box.
      </p>
      <p>
        Below are {pubgNameCount} stylish PUBG names, each already written in a fancy font and ready to copy. They&apos;re
        sorted by type, from cool and pro names to funny, girls, boys and clan names. Pick one you like, or use it as a
        starting point for your own.
      </p>

      <nav aria-label="In this post" className="mt-6 rounded-xl border border-line bg-mist/60 px-5 py-4">
        <p className="mt-0 text-sm font-semibold text-ink">In this post</p>
        <ul className="mt-2 grid list-none gap-x-6 pl-0 text-sm sm:grid-cols-2">
          <li className="mt-1">
            <a href="#good-name">What makes a good PUBG name?</a>
          </li>
          {pubgNameGroups.map((g) => (
            <li key={g.id} className="mt-1">
              <a href={`#${g.id}`}>{g.heading}</a>
            </li>
          ))}
          <li className="mt-1">
            <a href="#change-name">How to change your PUBG name</a>
          </li>
          <li className="mt-1">
            <a href="#make-your-own">Make your own stylish name</a>
          </li>
          <li className="mt-1">
            <a href="#tips">Tips and mistakes to avoid</a>
          </li>
        </ul>
      </nav>

      <h2 id="good-name">What makes a good PUBG name?</h2>
      <p>The best gaming names are easy to read in a hurry and say something about how you play.</p>
      <ul>
        <li>
          <strong>Keep it short.</strong> PUBG Mobile names are limited to about 14 characters, and short names are
          easier for teammates to call out.
        </li>
        <li>
          <strong>Make it readable.</strong> One fancy style or a pair of symbols looks cool. Five different symbols
          look like a mistake.
        </li>
        <li>
          <strong>Match your play style.</strong> Snipers, rushers and campers all have names that fit. A good name
          is half a warning to your enemies.
        </li>
        <li>
          <strong>Keep it clean.</strong> Rude or offensive names can be reported and blocked by the game.
        </li>
      </ul>

      <CaptionFontProvider>
        <div>
          <p className="!mt-8">
            Every name below is shown in a different font, ready to copy and paste. Want them all in one style? Pick a
            font and every name switches to it. Choose <strong>Plain</strong> for normal text.
          </p>
          <CaptionFontPicker />
          {pubgNameGroups.map((g, gi) => (
            <section key={g.id} aria-labelledby={g.id}>
              <h2 id={g.id} className="scroll-mt-32">
                {g.heading}
              </h2>
              {g.intro && <p>{g.intro}</p>}
              <CaptionList captions={g.captions} mixedIds={groupMixed[gi]} />
            </section>
          ))}
        </div>
      </CaptionFontProvider>

      <h2 id="change-name" className="scroll-mt-20">
        How to change your name in PUBG Mobile
      </h2>
      <p>Changing your name takes a Rename Card. You can get one from events, the shop and some rewards.</p>
      <ol>
        <li>Copy a name from this page.</li>
        <li>
          Open PUBG Mobile and go to your <strong>Inventory</strong>.
        </li>
        <li>
          Find the <strong>Rename Card</strong> and tap <strong>Use</strong>.
        </li>
        <li>Paste your new name into the box and confirm.</li>
      </ol>
      <p>
        If the game says the name is invalid, it contains a character PUBG doesn&apos;t accept or it&apos;s too long.
        Try a different style or remove a symbol before you confirm. Not sure how to paste on your phone? Our guide on{" "}
        <Link href="/blog/copy-and-paste-fonts-iphone-android-pc">copying and pasting fonts on iPhone, Android and PC</Link>{" "}
        covers every device.
      </p>

      <h2 id="make-your-own" className="scroll-mt-20">
        Make your own stylish PUBG name
      </h2>
      <p>Already have a name you love? Give it a new look in a few seconds.</p>
      <ol>
        <li>
          Type your name into the <Link href="/">CopyFontStyle generator</Link>.
        </li>
        <li>
          Browse the styles. <Link href="/gothic-font">Gothic</Link> and <Link href="/bold-font">bold</Link> look
          powerful, <Link href="/small-caps-font">small caps</Link> look clean, and{" "}
          <Link href="/glitch-text">glitch text</Link> looks wild (but often isn&apos;t accepted in names).
        </li>
        <li>Copy the one you like and paste it into the rename box.</li>
      </ol>
      <p>
        Want to add symbols too? Put one on each side of your name, like ★Name★ or 亗Name亗. Matching symbols on both
        sides always look neater than a single one.
      </p>

      <h2 id="tips" className="scroll-mt-20">
        Tips and mistakes to avoid
      </h2>
      <ul>
        <li>
          <strong>Check before you confirm.</strong> A Rename Card is used up when you save, so paste the name and make
          sure it looks right first.
        </li>
        <li>
          <strong>Count the characters.</strong> Some symbols and fancy letters count as two, so a name that looks short
          can still be too long.
        </li>
        <li>
          <strong>Think about your friends.</strong> Very fancy names are hard to type when someone wants to search for
          you or invite you. Tell your squad your ID too.
        </li>
        <li>
          <strong>Older phones may show boxes.</strong> If a symbol shows up as an empty square, other players&apos;
          phones can&apos;t display it. Bold, small caps and common symbols like ★ work almost everywhere.
        </li>
        <li>
          <strong>Make it yours.</strong> Add your initials or a lucky number to a name from this list so nobody else
          has it.
        </li>
      </ul>
    </>
  );
}

/** Closing section, shown after the FAQ. */
export function PubgNamesClosing() {
  return (
    <>
      <p>
        A great PUBG name is short, readable and a little bit scary to see in the kill feed. Pick one from this list,
        add your own twist, and paste it into the rename box.
      </p>
      <p>
        Want to style your own name? Type it into the <Link href="/">CopyFontStyle font generator</Link> and try it in
        gothic, bold or small caps. Playing with friends on Discord too? Our <Link href="/discord-fonts">Discord fonts</Link>{" "}
        page has styles for nicknames and chat.
      </p>
    </>
  );
}
