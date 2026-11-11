
export function generateUniqueEmail(): string 
{
    const timestamp = Date.now();
    const randomNumber = Math.floor(Math.random() * 10000);

    return `qa.${timestamp}.${randomNumber}@example.com`;
}

export function generateRandomName(): string 
{
    return `QA_User_${Date.now()}`;
}

export function generateRandomString(length: number): string 
{
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

    return Array.from({ length }, () => characters[Math.floor(Math.random() * characters.length)]).join('');
}