# Al Amwaj Carpentry

Next.js 16 site for Al Amwaj Carpentry. The home page presents custom carpentry, interior fit-outs, event décor, florals and display work. The moving work carousel includes all 37 supplied service images. Screenshots and third-party examples are labelled as inspiration. Generated visuals are concepts and are not presented as completed projects. The hero cycles through three generated images automatically. The Why Choose Us section sits on the home page above Contact. The interface uses the supplied Amwaj logo's violet, pink, teal, cyan and gold palette.

## Run locally

```bash
npm ci
npm run dev
```

Run `npm run build` and `npm run lint` before publishing.

## Contact links and map

The floating WhatsApp icon and contact card open `https://wa.me/971507408766` for +971 50 740 8766. The Contact section embeds a Google Maps search for Al Amwaj Carpentry in Dubai and links to the supplied [Google Maps location](https://maps.app.goo.gl/dezXsNfH3xBf7ASF6?g_st=iw) for the exact pin. The short Maps link could not be resolved here into embeddable coordinates.

## Image assets

- `public/images/amwaj-logo.png`: recreated transparent circular Amwaj logo used in the navbar and footer.
- `public/images/amwaj-mark.png`: transparent calligraphic mark without the wordmark.
- `app/icon.png` and `app/apple-icon.png`: browser and home-screen icons made from the mark.
- `public/images/al-amwaj-logo.png`: earlier logo retained as an unused source asset.
- `public/images/hero-*.webp`: three generated hero concept photos.
- `public/images/about-*.webp`: two generated About concept photos.
- `public/images/service-*.webp`: six generated service concept photos.
- `public/images/work-*.jpeg`: supplied work photos.
- `public/images/reference-*.jpeg`: supplied reference images; duplicate references reuse the same file in the carousel.

The generated assets were made with the built-in image generation tool using these prompts:

1. **Carpentry:** a craftsperson finishing a custom curved wood display plinth in a refined workshop, warm oak and walnut, editorial architectural photography, no text or logo.
2. **Events:** an elegant wedding backdrop with cream arched carpentry panels, ivory and red florals, warm indoor lighting, no people or text.
3. **Florals:** a hand-tied ivory and red rose bouquet in a refined floral studio, dark stone worktable, soft light, no text or logo.
4. **Interiors:** a contemporary boutique interior with a curved walnut reception counter, timber panelling, natural stone and warm lighting, no people or text.
5. **Signage:** illuminated decorative acrylic and timber display in a refined workshop, warm white light and red accent, no text or logo.
6. **Event furniture:** sculptural plinths, curved serving cart and tables in a styled venue, no text or people.

The three hero prompts cover an elegant wedding stage, bespoke walnut interior, and floral event installation. The two About prompts cover hands crafting a curved display counter and hands styling ivory and red flowers.

The updated logo and icon were recreated with the built-in image generation tool from the supplied low-resolution circular logo. The prompt preserved the thin grey ring, colourful calligraphic mark, and exact Arabic "أمواج" and English "Amwaj" wordmark while making the background transparent. The favicon prompt isolated the same colourful mark without the ring or text.
