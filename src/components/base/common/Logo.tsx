interface ILogo {
    src?: string;
    alt?: string;
    width?: number | string;
    height?: number | string;
    className?: string;
}

const Logo = (props: ILogo) => {
    const { alt = 'Wavvy', className } = props;

    return (
        <span
            className={`inline-flex items-center text-xl font-medium tracking-tight text-foreground ${className ?? ''}`}
            aria-label={alt}
        >
            Wavvy
        </span>
    );
};

export default Logo;
