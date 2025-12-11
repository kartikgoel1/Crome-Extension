// options.ts
export interface UserSettings {
    theme: string;
    notificationsEnabled: boolean;
}

const settingsKey = 'userSettings';

export function saveSettings(settings: UserSettings): void {
    localStorage.setItem(settingsKey, JSON.stringify(settings));
}

export function loadSettings(): UserSettings | null {
    const settings = localStorage.getItem(settingsKey);
    return settings ? JSON.parse(settings) : null;
}

export function resetSettings(): void {
    localStorage.removeItem(settingsKey);
}