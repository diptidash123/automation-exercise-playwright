
export function getCurrentDate(): string 
{
    return new Date().toISOString().split('T')[0];
}

export function getCurrentTimestamp(): number 
{
    return Date.now();
}

export function wait(ms: number): Promise<void> 
{
    return new Promise(resolve => setTimeout(resolve, ms));
}

export function logStep(message: string): void 
{
    console.log(`[TEST STEP] ${message}`);
}