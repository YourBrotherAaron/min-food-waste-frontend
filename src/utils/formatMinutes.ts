export function formatMinutes(minutes: number) {
    if (minutes < 60) return `${minutes} min`

    const rest = minutes % 60
    return `${Math.floor(minutes / 60)} h${rest ? ` ${rest} min` : ''}`
}
