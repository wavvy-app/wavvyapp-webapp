interface ILogoIcon {
    src?: string;
    alt?: string;
    width?: number | string;
    height?: number | string;
    className?: string;
}

const LogoIcon = (props: ILogoIcon) => {
    const { alt = 'Wavvy', width = 40, height = 40, className } = props;
    const size =
        typeof width === 'number'
            ? `${width}px`
            : width === 'auto'
              ? '2.5rem'
              : width;

    return (
        <span
            className={`inline-flex items-center justify-center font-medium tracking-tight text-foreground ${className ?? ''}`}
            style={{
                width: size,
                height: typeof height === 'number' ? `${height}px` : height,
                fontSize:
                    typeof width === 'number' ? `${Math.max(width * 0.45, 14)}px` : '1.25rem',
            }}
            aria-label={alt}
        >
            W
        </span>
    );
};

export default LogoIcon;
