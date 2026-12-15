const profiles = [
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/mahmoud_.dev/" },
    { name: "LinkedIn", icon: "linkedin-alt", url: "https://www.linkedin.com/in/mahmoud-ouda-it/" },
    { name: "GitHub", icon: "github-alt", url: "https://github.com/mahmoud20212" },
];

const Social = () => (
    <>
        {profiles.map(({ name, icon, url }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                aria-label={name}>
                <i className={"uil uil-" + icon} aria-hidden="true" />
            </a>
        ))}
    </>
);

export default Social;
