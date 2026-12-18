# Al Amwaj Carpentry

Next.js 16 site for Al Amwaj Carpentry. The home page presents custom carpentry, interior fit-outs, event décor, florals and display work. The moving carousel includes all 37 supplied service images. Screenshots and third-party examples are labelled as inspiration; the supplied logo is used separately in the site branding. The four generated service visuals are concepts and are not presented as completed projects.

## Run locally

```bash
npm ci
npm run dev
```

Run `npm run build` and `npm run lint` before publishing.

## Contact link

The floating WhatsApp icon and contact card temporarily open the supplied [Google Maps listing](https://maps.app.goo.gl/dezXsNfH3xBf7ASF6?g_st=iw). Replace their URLs with the verified business `wa.me` link when the WhatsApp number is available.

## Image assets

- `public/images/al-amwaj-logo.png`: transparent version of the supplied logo.
- `public/images/service-*.webp`: generated service concept photos.
- `public/images/work-*.jpeg`: supplied work photos.
- `public/images/reference-*.jpeg`: supplied reference images; duplicate references reuse the same file in the carousel.

The generated assets were made with the built-in image generation tool using these prompts:

1. **Carpentry:** a craftsperson finishing a custom curved wood display plinth in a refined workshop, warm oak and walnut, editorial architectural photography, no text or logo.
2. **Events:** an elegant wedding backdrop with cream arched carpentry panels, ivory and red florals, warm indoor lighting, no people or text.
3. **Florals:** a hand-tied ivory and red rose bouquet in a refined floral studio, dark stone worktable, soft light, no text or logo.
4. **Interiors:** a contemporary boutique interior with a curved walnut reception counter, timber panelling, natural stone and warm lighting, no people or text.

The transparent logo prompt asked to remove only the white background while preserving the supplied red and black artwork and lettering.
