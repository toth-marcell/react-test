function ImgFig({ src, alt, figcaption }) {
    return <figure>
        <img src={src} alt={alt} />
        <figcaption>{figcaption}</figcaption>
    </figure>
}

export default ImgFig 