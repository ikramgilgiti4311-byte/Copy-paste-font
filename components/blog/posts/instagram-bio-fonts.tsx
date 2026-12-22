import Link from "next/link";
import { CaptionFontPicker, CaptionFontProvider, CaptionList } from "@/components/blog/caption-list";
import { instagramBioCount, instagramBioGroups } from "@/data/blog";
import { assignMixedStyles } from "@/lib/caption-styles";

/** "Mixed" fonts are assigned across the whole post, then split back into groups. */
const allMixed = assignMixedStyles(instagramBioGroups.flatMap((g) => g.captions));
const groupMixed = instagramBioGroups.map((_, gi) => {
  const start = instagramBioGroups.slice(0, gi).reduce((n, g) => n + g.captions.length, 0);
  return allMixed.slice(start, start + instagramBioGroups[gi].captions.length);
});

/** Body of /blog/instagram-bio-fonts (everything between the hero image and the FAQ). */
export function InstagramBioFontsPost() {
  return (
    <>
      <p>
        Your Instagram bio is the first thing people read when they land on your profile. In about two seconds it tells
        them who you are and whether they should hit Follow. That&apos;s a lot of work for 150 characters.
      </p>
      <p>
        Instagram doesn&apos;t let you pick a font for your bio, but you can still make it stand out. Fancy fonts are
        made of special Unicode letters, so you can copy them from anywhere and paste them straight into Edit Profile.
      </p>
      <p>
        Below you&apos;ll find {instagramBioCount} Instagram bio ideas, each already written in a fancy font. They&apos;re
        sorted by mood, from short and aesthetic to funny, attitude and business bios. Tap Copy, paste, and your
        profile has a fresh new look.
      </p>

      <nav aria-label="In this post" className="mt-6 rounded-xl border border-line bg-mist/60 px-5 py-4">
        <p className="mt-0 text-sm font-semibold text-ink">In this post</p>
        <ul className="mt-2 grid list-none gap-x-6 pl-0 text-sm sm:grid-cols-2">
          <li className="mt-1">
            <a href="#good-bio">What makes a good Instagram bio?</a>
          </li>
          {instagramBioGroups.map((g) => (
            <li key={g.id} className="mt-1">
              <a href={`#${g.id}`}>{g.heading}</a>
            </li>
          ))}
          <li className="mt-1">
            <a href="#change-bio-font">How to change the font in your Instagram bio</a>
          </li>
          <li className="mt-1">
            <a href="#best-fonts">The best fonts for an Instagram bio</a>
          </li>
          <li className="mt-1">
            <a href="#tips">Bio tips and mistakes to avoid</a>
          </li>
        </ul>
      </nav>

      <h2 id="good-bio">What makes a good Instagram bio?</h2>
      <p>The best bios are short, clear and sound like a real person. Most of them answer one or two of these:</p>
      <ul>
        <li>
          <strong>Who are you?</strong> A name, a nickname or a role, like &ldquo;photographer&rdquo; or
          &ldquo;home baker&rdquo;.
        </li>
        <li>
          <strong>What&apos;s your vibe?</strong> One line of personality, whether that&apos;s funny, calm, bold or cute.
        </li>
        <li>
          <strong>Why follow you?</strong> What people will see on your page, like daily outfits, travel photos or recipes.
        </li>
        <li>
          <strong>What next?</strong> For creators and shops, a call to action like &ldquo;DM to order&rdquo; or
          &ldquo;new drops every Friday&rdquo;.
        </li>
      </ul>
      <p>
        You don&apos;t need all four. A personal account can get away with one great line; a business usually needs a
        line about what it sells and how to buy.
      </p>

      <CaptionFontProvider>
        <div>
          <p className="!mt-8">
            Every bio below is shown in a different font, ready to copy and paste. Want them all in one style? Pick a
            font and every bio switches to it. Choose <strong>Plain</strong> for normal text.
          </p>
          <CaptionFontPicker />
          {instagramBioGroups.map((g, gi) => (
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

      <h2 id="change-bio-font" className="scroll-mt-20">
        How to change the font in your Instagram bio
      </h2>
      <p>It takes less than a minute, and it works the same way on iPhone, Android and a computer.</p>
      <ol>
        <li>
          Copy a bio from this page, or type your own into the <Link href="/">CopyFontStyle generator</Link> and copy
          the style you like.
        </li>
        <li>Open Instagram and go to your profile.</li>
        <li>
          Tap <strong>Edit profile</strong>, then tap the <strong>Bio</strong> field.
        </li>
        <li>Paste your bio, check that it fits the 150-character limit, and tap Done (or the checkmark).</li>
      </ol>
      <p>
        You can do the same with the <strong>Name</strong> field at the top of your profile. A cursive or bold name is
        one of the easiest ways to make your profile look unique. Need help pasting on your phone? Our guide on{" "}
        <Link href="/blog/copy-and-paste-fonts-iphone-android-pc">copying and pasting fonts on iPhone, Android and PC</Link>{" "}
        walks through every device.
      </p>

      <h2 id="best-fonts" className="scroll-mt-20">
        The best fonts for an Instagram bio
      </h2>
      <p>Instagram shows bios in small text, so some styles work better than others.</p>
      <ul>
        <li>
          <strong>Bold:</strong> easy to read and great for headings like &ldquo;Contact&rdquo; or &ldquo;Shop&rdquo;. Try
          our <Link href="/bold-font">bold font generator</Link>.
        </li>
        <li>
          <strong>Small caps:</strong> neat, minimal and very popular for aesthetic bios. See{" "}
          <Link href="/small-caps-font">small caps fonts</Link>.
        </li>
        <li>
          <strong>Cursive:</strong> elegant for your name or a single line, but too thin for a whole bio. Find more
          on our <Link href="/cursive-fonts">cursive fonts</Link> page.
        </li>
        <li>
          <strong>Aesthetic styles:</strong> soft decorations like ✧ and ♡ add personality without hurting readability.
          Browse <Link href="/aesthetic-fonts">aesthetic fonts</Link>.
        </li>
      </ul>
      <p>
        For styles picked specially for profiles, captions and comments, visit our{" "}
        <Link href="/instagram-fonts">Instagram fonts</Link> page.
      </p>

      <h2 id="tips" className="scroll-mt-20">
        Bio tips and mistakes to avoid
      </h2>
      <ul>
        <li>
          <strong>Keep searchable words plain.</strong> Instagram search reads normal letters. If people search for your
          name, city or what you do, keep those words in plain text.
        </li>
        <li>
          <strong>Watch the character count.</strong> Fancy letters and symbols can count as two characters each, so a
          bio that looks short can still go over 150. Paste it and check the counter.
        </li>
        <li>
          <strong>Use line breaks.</strong> Put each idea on its own line so your bio is easy to scan. Line breaks stay
          when you paste.
        </li>
        <li>
          <strong>Don&apos;t style everything.</strong> One fancy line or a styled name looks great. A whole bio in
          gothic or bubble letters is hard to read.
        </li>
        <li>
          <strong>Think about screen readers.</strong> Some followers use VoiceOver or TalkBack, which may not read
          fancy letters correctly. Keep your main message in plain text.
        </li>
        <li>
          <strong>Make it yours.</strong> Change a word, add your city or a hobby. A bio that sounds like you beats one
          that sounds copied.
        </li>
      </ul>
    </>
  );
}

/** Closing section, shown after the FAQ. */
export function InstagramBioFontsClosing() {
  return (
    <>
      <p>
        A good bio is short, a little bit you, and easy to read. Pick an idea from this list, change a word to make it
        fit, and paste it into Edit Profile. You can always update it next week.
      </p>
      <p>
        Want to write your own? Type it into the <Link href="/">CopyFontStyle font generator</Link> and try it in bold,
        cursive or small caps. Then add a matching first line to your next post with our{" "}
        <Link href="/blog/instagram-captions">Instagram captions</Link> list.
      </p>
    </>
  );
}
