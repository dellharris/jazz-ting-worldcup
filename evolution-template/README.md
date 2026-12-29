# Make Your Own Evolution

Nine eras. One you. This is the template behind **The Evolution of Dell**
([radio.dellharris.com/eras](https://radio.dellharris.com/eras/)) — fork it,
swap in your eras, post your carousel.

## Two ways to use it

### 1. No code: the maker page
Open `index.html` in this folder (or the live page once merged:
`radio.dellharris.com/evolution-template/`).

- It loads pre-filled with Dell's nine eras as the sample.
- For each era: type your era name + year, upload your figure/photo.
- Hit **Download poster** (slide 1), **Download Darwin strip**, or
  **Download all carousel slides**. Everything renders in your browser —
  your photos never leave your device. No backend, no account.

### 2. Fork the repo
Fork [dellharris/jazz-ting-worldcup](https://github.com/dellharris/jazz-ting-worldcup),
check out the `evolution-template` branch, edit the `ERAS` list at the top of
`evolution-template/index.html`, drop your images next to it, and publish with
GitHub Pages (Settings → Pages → deploy from branch). Your maker lives at
`yourname.github.io/jazz-ting-worldcup/evolution-template/`.

## The recipe (how Dell's was made)

1. **Pick nine eras.** Real chapters, not outfits — each one a version of you
   people actually met. Dell's: ThunderKatz → White Light → AC & Dell →
   Dell in Asia → DellGod → Club DJ → Dad Rap → The Chop → Modern Dell.
2. **One real photo per era.** Verify it's actually you (Dell's first Club DJ
   pick turned out to be Young Lyxx). Real photos are the receipts; the
   illustration is the poster.
3. **Turn each photo into a standing figure, same art style.** Prompt recipe
   for your image model of choice, one era at a time, same wording every time:

   > Full-body standing figure of this person, anime/manga illustration,
   > same character design and line style in every image, wearing
   > [era outfit: e.g. red letterman jacket, Japanese denim, sneakers],
   > [era hair], plain cream background, no text, no other people,
   > March-of-Progress walking pose, facing right.

   Keep the style sentence identical across all nine — that's what makes it
   read as one evolution instead of nine drawings. Fix likeness per era
   before moving on; the two that are off will be the two everyone notices.
4. **Lay it out.**
   - **Slide 1 (poster):** the Darwin strip split into two stacked rows
     (5 + 4) at **1080×1350 (4:5)** — all nine readable in the feed.
   - **Slides 2–10:** one era per slide, figure large, era name + year below.
   - **Strip:** all nine in one row for banners/headers.
5. **Caption that travels:** name the eras in order, then give people a job —
   Dell's was *"Send this to somebody who only knows one version of me.
   Which era did you meet me in?"* Shares are the win; likes are the receipt.

## Specs

| Asset | Size | Notes |
|---|---|---|
| Carousel slides | 1080×1350 | 4:5 poster dimension, Instagram-safe |
| Poster (slide 1) | 1080×1350 | Two rows, 5 + 4 |
| Darwin strip | 2700×900 | One row, headers/banners |

Colors in the template are Jazz Ting black/brass/cream
(`#120d04 / #c8a820 / #f4ecd8`) — change the three CSS variables at the top
of `index.html` to make it yours.

## Credit
Template by Dell Harris / Jazz Ting Radio. Make yours, tag
[@dellharris](https://www.instagram.com/dellharris/) so he can see your eras.
