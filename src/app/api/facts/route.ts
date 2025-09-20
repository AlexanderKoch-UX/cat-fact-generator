import { NextResponse } from 'next/server'

// Interface für catfact.ninja API Response
export interface CatFactNinjaResponse {
  fact: string
  length: number
}

// Interface für unsere interne API Response
export interface CatFact {
  id: string
  text: string
  type: string
  upvotes: number
}

export async function GET() {
  try {
    // Verwende die zuverlässige catfact.ninja API
    const response = await fetch('https://catfact.ninja/fact', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Cat-Fact-Generator/1.0',
        'Accept': 'application/json'
      },
      // Timeout nach 8 Sekunden
      signal: AbortSignal.timeout(8000)
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data: CatFactNinjaResponse = await response.json()
    
    // Validierung der catfact.ninja API Antwort
    if (!data.fact) {
      throw new Error('Invalid cat fact format received from API')
    }

    // Erfolgreiche Antwort mit catfact.ninja Format
    const catFactData = {
      id: `catfact-${Date.now()}`,
      text: data.fact,
      type: 'cat',
      upvotes: 0
    }

    return NextResponse.json({
      success: true,
      data: catFactData,
      source: 'https://catfact.ninja/fact'
    }, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      }
    })

  } catch (error) {
    console.error('Error fetching cat fact from catfact.ninja:', error)
    
    // Erweiterte Fallback cat facts für Abwechslung
    const fallbackFacts = [
      'Cats have been domesticated for over 4,000 years and are one of the most popular pets worldwide.',
      'A group of cats is called a "clowder" and a group of kittens is called a "kindle".',
      'Cats can rotate their ears 180 degrees and have 32 muscles controlling each ear.',
      'A cat\'s purr vibrates at a frequency that can help heal bones and reduce pain.',
      'Cats spend 70% of their lives sleeping, which is 13-16 hours a day.',
      'A cat\'s nose print is unique, just like a human\'s fingerprint.',
      'Cats have a third eyelid called a "nictitating membrane" that helps protect their eyes.',
      'The oldest known pet cat existed 9,500 years ago in Cyprus.',
      'Cats can make over 100 different vocal sounds, while dogs can only make about 10.',
      'A cat\'s whiskers are roughly as wide as their body, helping them determine if they can fit through spaces.'
    ]

    const randomFact = fallbackFacts[Math.floor(Math.random() * fallbackFacts.length)]
    
    const fallbackData = {
      id: `fallback-${Date.now()}`,
      text: randomFact,
      type: 'cat',
      upvotes: 0
    }

    return NextResponse.json({
      success: true,
      data: fallbackData,
      fallback: true,
      message: 'External APIs unavailable, showing curated cat fact'
    }, {
      status: 200,
      headers: {
        'Cache-Control': 'no-cache',
      }
    })
  }
}

// Optionale POST-Methode für zukünftige Erweiterungen
export async function POST() {
  return NextResponse.json({
    success: false,
    error: 'POST method not supported for this endpoint'
  }, { status: 405 })
}