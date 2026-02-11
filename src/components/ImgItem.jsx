function ImgItem({ src, alt, title, text }) {
    return <>
        <img src={src} alt={alt} />
        <h2>{title}</h2>
        <p>{text}</p>
    </>
}

export default ImgItem