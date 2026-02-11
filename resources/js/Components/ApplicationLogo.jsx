export default function ApplicationLogo(props) {
    return (
        <div {...props}>
            {/* Logo for Light Mode (Color) */}
            <img
                src="/img/logo-color.png"
                alt="Logo"
                className="block dark:hidden w-full h-full object-contain"
            />
            {/* Logo for Dark Mode (White) */}
            <img
                src="/img/logo-white.png"
                alt="Logo"
                className="hidden dark:block w-full h-full object-contain"
            />
        </div>
    );
}
