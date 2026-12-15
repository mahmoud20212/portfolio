export const validateContact = ({ name, email, project }) => {
    if (!name || !email || !project) return "Please complete all fields before sending.";
    if (name.length < 2 || name.length > 100) return "Please enter a name between 2 and 100 characters.";

    const parts = email.split("@");
    const local = parts[0];
    const domain = parts[1];
    const validEmail = parts.length === 2 && email.length <= 254 && local.length <= 64
        && /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)
        && !local.startsWith(".") && !local.endsWith(".") && !local.includes("..")
        && domain.length <= 253 && domain.includes(".")
        && domain.split(".").every((label) => /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/.test(label));
    if (!validEmail) return "Please enter a valid email address, such as name@example.com.";
    if (project.length < 10 || project.length > 5000) return "Please describe your project in 10 to 5,000 characters.";
    return "";
};
