// Bonus · Record<Kategori, string>: ett objekt med EN nyckel för varje kategori.
// UPPGIFT: Fyll i en kort beskrivning för varje kategori. TypeScript klagar om du glömmer en.
import type { Kategori } from '../types.ts'

export const kategoriBeskrivning: Record<Kategori, string> = {
    Verktyg: 'Verktyg för hem och bygge',
    Sport: 'Utrustning för träning',
    Fest: 'Allt för fest och kalas',
    Trädgård: 'Redskap för blommor och trädgård',
    Teknik: 'Elektronik och liknade'
}

// UPPGIFT: returnera beskrivningen för kategorin
export function beskrivKategori(kategori: Kategori): string {
    return kategoriBeskrivning[kategori]
}
