// Update both candidates when the visitor changes industry or a project slide.
export function setArtwork(img, src) {
  if (img.hasAttribute('sizes')) {
    const cover = src.match(/\/(veloc|nora|apex|lardo)cover\.webp$/)
    const width = cover
      ? { veloc: 1961, nora: 1086, apex: 1122, lardo: 1122 }[cover[1]]
      : /desktop(en|nl)\.webp$/.test(src)
        ? 1440
        : 0
    if (width) img.srcset = src.replace('.webp', '-compact.webp') + ' 896w, ' + src + ' ' + width + 'w'
    else img.removeAttribute('srcset')
  }
  img.src = src
}
